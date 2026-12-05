
// 1. 全局变量：改用window挂载，确保所有页面能访问
window.globalTraceData = {
    uuid: localStorage.getItem('trace_uuid') || generateUUID(),
    user_id: 0,
    username: '',
    current_maidian: '',
    entry_referrer: ''
};
localStorage.setItem('trace_uuid', window.globalTraceData.uuid);

// 2. 初始化用户信息（非必需，但不影响上报）
// $.get('/api/user/get_info', function(res) {
//     if (res.code === 0) {
//         window.globalTraceData.user_id = res.data.id;
//         window.globalTraceData.username = res.data.username;
//     }
// });

// 3. 捕获埋点code（优化查找逻辑，兼容动态元素）
$(document).on('click', '.data_maidian', function(e) {
    // 修复：优先从当前元素获取，再找子元素，避免parents查找失败
    var data_maidian = $(e.target).attr('data_maidian') || $(e.target).find('.data_maidianson').attr('data_maidian');
    if (data_maidian) {
        window.globalTraceData.current_maidian = data_maidian;
        console.log('触发埋点：', data_maidian);
        reportTraceData('maidian_click', data_maidian);
    }
});

// 4. 核心修复：改用DOMContentLoaded（DOM加载完成就触发，不等待资源）
// 替代原来的window.load，解决资源加载慢导致不上报的问题
document.addEventListener('DOMContentLoaded', function() {
    captureEntryReferrer();

    // 强制触发页面浏览上报
    reportTraceData('page_view', '');
    console.log('页面DOM加载完成，触发上报：', window.location.href);
});

// 5. 兜底：页面关闭/跳转前再上报一次（防止漏报）
window.addEventListener('beforeunload', function() {
    // 用同步请求，避免异步请求被浏览器中断
    reportTraceDataSync('page_leave', window.globalTraceData.current_maidian);
});

// 6. 通用上报函数（增加错误捕获 + 携带登录态）
function reportTraceData(trace_type, maidian_code) {
    const referrerInfo = getReferrerInfo();

    const postData = {
        uuid: window.globalTraceData.uuid,
        user_id: window.globalTraceData.user_id,
        username: window.globalTraceData.username,
        url: window.location.href,
        title: document.title || '无标题',
        referrer: referrerInfo.referrer,
        referrer_type: referrerInfo.type,
        entry_referrer: referrerInfo.entry_referrer,
        entry_referrer_type: referrerInfo.entry_type,
        utm_source: getQueryParam('utm_source'),
        utm_medium: getQueryParam('utm_medium'),
        utm_campaign: getQueryParam('utm_campaign'),
        gclid: getQueryParam('gclid'),
        fbclid: getQueryParam('fbclid'),
        maidian_code: maidian_code || window.globalTraceData.current_maidian,
        trace_type: trace_type,
        user_agent: navigator.userAgent,
        webId: (typeof wid !== 'undefined' && wid) ? wid : 1
    };

    fetch('/home/Trace/savefile', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(postData),
        credentials: 'include' // 携带cookie，兼容后端登录态验证
    }).then(res => {
        if (!res.ok) throw new Error('接口返回错误：' + res.status);
        return res.json();
    }).then(data => {
        console.log('轨迹上报成功：', data);
    }).catch(err => {
        // 上报失败时打印详细错误，方便你排查
        console.error('上报失败：', err, '接口路径：/home/Trace/savefile', '上报数据：', postData);
        // 兜底：失败日志存localStorage，下次页面加载重试
        const failLogs = JSON.parse(localStorage.getItem('fail_trace_logs') || '[]');
        failLogs.push({ data: postData, time: Date.now() });
        localStorage.setItem('fail_trace_logs', JSON.stringify(failLogs));
    });
}

// 7. 同步上报函数（页面关闭时用，避免请求被中断）
function reportTraceDataSync(trace_type, maidian_code) {
    const referrerInfo = getReferrerInfo();

    try {
        const xhr = new XMLHttpRequest();
        xhr.open('POST', '/home/Trace/savefile', false); // false=同步请求
        xhr.setRequestHeader('Content-Type', 'application/json');
        xhr.send(JSON.stringify({
            uuid: window.globalTraceData.uuid,
            user_id: window.globalTraceData.user_id,
            username: window.globalTraceData.username,
            url: window.location.href,
            title: document.title || '无标题',
            referrer: referrerInfo.referrer,
            referrer_type: referrerInfo.type,
            entry_referrer: referrerInfo.entry_referrer,
            entry_referrer_type: referrerInfo.entry_type,
            utm_source: getQueryParam('utm_source'),
            utm_medium: getQueryParam('utm_medium'),
            utm_campaign: getQueryParam('utm_campaign'),
            gclid: getQueryParam('gclid'),
            fbclid: getQueryParam('fbclid'),
            maidian_code: maidian_code || window.globalTraceData.current_maidian,
            trace_type: trace_type,
            user_agent: navigator.userAgent,
            webId: (typeof wid !== 'undefined' && wid) ? wid : 1
        }));
    } catch (err) {
        console.error('同步上报失败：', err);
    }
}

// 8. UUID生成函数（保持不变）
function generateUUID() {
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
        var r = Math.random()*16|0, v = c == 'x' ? r : (r&0x3|0x8);
        return v.toString(16);
    });
}

// 9. 来源处理：跨站来源只保存浏览器允许暴露的内容，首次外部来源会保留到本次访问链路
function captureEntryReferrer() {
    const rawReferrer = document.referrer || '';
    const referrerType = getReferrerType(rawReferrer);

    if (referrerType === 'external') {
        sessionStorage.setItem('trace_entry_referrer', rawReferrer);
        sessionStorage.setItem('trace_entry_referrer_type', referrerType);
        window.globalTraceData.entry_referrer = rawReferrer;
        return;
    }

    if (referrerType === 'direct') {
        sessionStorage.removeItem('trace_entry_referrer');
        sessionStorage.removeItem('trace_entry_referrer_type');
        window.globalTraceData.entry_referrer = '';
        return;
    }

    window.globalTraceData.entry_referrer = sessionStorage.getItem('trace_entry_referrer') || '';
}

function getReferrerInfo() {
    const rawReferrer = document.referrer || '';
    const entryReferrer = sessionStorage.getItem('trace_entry_referrer') || rawReferrer;

    return {
        referrer: rawReferrer,
        type: getReferrerType(rawReferrer),
        entry_referrer: entryReferrer,
        entry_type: getReferrerType(entryReferrer)
    };
}

function getReferrerType(referrer) {
    if (!referrer) return 'direct';

    try {
        return new URL(referrer).origin === window.location.origin ? 'internal' : 'external';
    } catch (err) {
        return 'unknown';
    }
}

function getQueryParam(name) {
    try {
        return new URL(window.location.href).searchParams.get(name) || '';
    } catch (err) {
        return '';
    }
}

// 10. 页面加载时重试之前失败的上报（兜底）
$(function() {
    const failLogs = JSON.parse(localStorage.getItem('fail_trace_logs') || '[]');
    if (failLogs.length > 0) {
        failLogs.forEach(log => {
            fetch('/home/Trace/savefile', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(log.data),
                credentials: 'include'
            }).then(res => res.json()).then(data => {
                console.log('重试上报成功：', data);
            });
        });
        localStorage.removeItem('fail_trace_logs');
    }
});
