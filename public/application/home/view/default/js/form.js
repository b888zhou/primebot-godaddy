
// var reg = /^\w{1,60}@\w{1,60}\.com$/;
var reg = /^\w+([-+.]\w+)*@\w+([-.]\w+)*\.\w+([-.]\w+)*$/;


$(function() {
    layui.use('form', function() {
        var form = layui.form;
        form.on('select(footerProvince)', function(data) {
            var $city = $('#footer_city');
            $city.prop('disabled', true).find('option:not(:first)').remove();
            $.each(window.footerAreaData || [], function(index, province) {
                if (String(province.areaId) === String(data.value)) {
                    $.each(province.child || [], function(cityIndex, city) {
                        $city.append($('<option></option>').val(city.areaId).text(city.areaName));
                    });
                    $city.prop('disabled', false);
                    return false;
                }
            });
            form.render('select');
        });
        form.render();
    });
});

/**
 * 提交询盘表单。
 * @param {string} formType 表单类型，footer 表示底部询盘表单。
 */
function contant(formType) {
    var isFooter = formType === 'footer';
    var params = WST.getParams(isFooter ? '#footer_form .floatcp' : '.floatcp');
    var token = params.footer_form_token;

    if (isFooter) {
        if (!params.footer_goods) {
            layer.msg('请选择您感兴趣的产品', {icon: 2});
            return false;
        }
        if (!params.footer_name || params.footer_name.length > 30) {
            layer.msg(params.footer_name ? '姓名不能超过30个字符' : '请输入您的姓名', {icon: 2});
            return false;
        }
        if (!/^1[3-9]\d{9}$/.test(params.footer_phone)) {
            layer.msg('请输入正确的11位手机号', {icon: 2});
            return false;
        }
        if (!params.footer_province || !params.footer_city) {
            layer.msg('请选择所在省份和市区', {icon: 2});
            return false;
        }
        if (!params.footer_agree) {
            layer.msg('请先同意隐私政策', {icon: 2});
            return false;
        }

        params.con_name = params.footer_name;
        params.con_phone = params.footer_phone;
        params.con_type = '底部表单';
        params.goodsName = params.footer_goods;
        params.footer_province_id = params.footer_province;
        params.footer_city_id = params.footer_city;
        params.con_address = $('#footer_province option:selected').text();
        params.con_city = $('#footer_city option:selected').text();
        params.con_desc = '意向产品：' + params.goodsName + '；所在地区：' + params.con_address + params.con_city;
    } else {
        var gender = $('input:checkbox[name="sqsyyd"]:checked').val();
        if (!gender) {
            layer.msg(Please_agree, {icon: 2}, 50000000);
            return false;
        }
        if (!params.con_name) {
            layer.msg(Please_name, {icon: 2});
            return false;
        }
        if (!params.con_email) {
            layer.msg(Please_email, {icon: 2});
            return false;
        } else if (!reg.test(params.con_email)) {
            layer.msg(Email_format, {icon: 2});
            return false;
        }
        if (!params.con_phone) {
            layer.msg(Please_phone, {icon: 2});
            return false;
        }
        if (!params.con_country) {
            layer.msg(Please_Country, {icon: 2});
            return false;
        }
        if (!params.con_desc) {
            layer.msg(Please_Help, {icon: 2});
            return false;
        }

        params.cookiecode = window.globalTraceData.uuid;
        params.ctacode = window.globalTraceData.current_maidian;
        token = $('input[name="__token__"]').val();
    }

    if (!token) {
        layer.msg('提交失败，请稍后重试', {icon: 2});
        return false;
    }
    params.wid = $('#wid').val();
    $('#sub_btn').attr('disabled', true);
    params.__token__ = token;
    var loading = layer.msg(waitting + '...', {icon: 16, time: 60000});
    $.ajax({
        url: WST.U('home/index/consult'),
        type: 'POST',
        headers: {
            'X-CSRF-TOKEN': token
        },
        data: params,
        success: function(data) {
            layer.close(loading);
            if (isFooter && data.data && data.data.footerToken) {
                $('#footer_form_token').val(data.data.footerToken);
            }
            if (data.status == '1') {
                layer.msg('申请提交成功，稍后请留意电话!', {icon: 1}, function(){
                    if (!isFooter) {
                        contanEmail();
                    }
                    location.reload();
                });
            } else {
                var errorMessage = data.msg === '网络出错，请刷新页面后重试' ? '提交失败，请稍后重试' : data.msg;
                layer.msg(errorMessage, {icon: 5});
                $('#sub_btn').attr('disabled', false);
            }
        },
        error: function() {
            layer.close(loading);
            layer.msg('请求失败，请检查网络', {icon: 5});
            $('#sub_btn').attr('disabled', false);
        }
    });
    return false;
}

//发送邮件
function contanEmail() {
    $.post(WST.U('home/index/consultEmail'),{},function(data,textStatus){
    });
}


// 获取cookie
function getCookie(name) {
    var prefix = name + "="
    var start = document.cookie.indexOf(prefix)

    if (start == -1) {
        return null;
    }

    var end = document.cookie.indexOf(";", start + prefix.length)
    if (end == -1) {
        end = document.cookie.length;
    }

    var value = document.cookie.substring(start + prefix.length, end)
    return unescape(value);
}

getVerify = function(img){
    $(img).attr('src',WST.U('home/index/getVerify','rnd='+Math.random()));
}

//切换语言
function onlang(langsth='1') {
    var obj = {};
    obj.lang = langsth;
    $.post(WST.U('home/index/InLang'),obj,function(data,textStatus){
        layer.msg(data.msg, {icon: 1},function () {
            location.reload();
        });
    });
}
