/**
 * 将本站 customer-chat 跳转入口改为独立的客服窗口。
 */
(function ($, window, document) {
    'use strict';
    // 独立客服窗口以桌面端尺寸打开，避免第三方页面按窄容器切换布局。
    var customerChatViewportWidth = 1280;
    var customerChatViewportHeight = 600;

    /**
     * 只允许本站 customer-chat 路由在独立客服窗口中打开，避免跳转任意链接。
     */
    function getCustomerChatUrl(url) {
        var link = document.createElement('a');
        link.href = url || '/customer-chat';
        if (link.protocol !== window.location.protocol || link.host !== window.location.host) {
            return '';
        }
        if (!/^\/customer-chat(?:\/|$)/.test(link.pathname)) {
            return '';
        }
        // 客服入口不携带链接上的访客查询参数，第三方仅接收服务端固定入口标识。
        return link.protocol + '//' + link.host + link.pathname;
    }

    /**
     * 以独立桌面窗口打开客服，并在打开后断开 opener，避免第三方页面控制来源页面。
     */
    function openCustomerChat(url) {
        var customerChatUrl = getCustomerChatUrl(url);
        if (!customerChatUrl) {
            return false;
        }
        var left = Math.max(0, Math.floor((window.screen.availWidth - customerChatViewportWidth) / 2));
        var top = Math.max(0, Math.floor((window.screen.availHeight - customerChatViewportHeight) / 2));
        var customerWindow = window.open(customerChatUrl, 'customerChatWindow', [
            'popup=yes',
            'width=' + customerChatViewportWidth,
            'height=' + customerChatViewportHeight,
            'left=' + left,
            'top=' + top,
            'resizable=yes',
            'scrollbars=yes'
        ].join(','));
        if (customerWindow) {
            customerWindow.opener = null;
            customerWindow.focus();
        }
        return customerWindow;
    }

    // 对外提供方法，动态生成的客服按钮可调用 window.openCustomerChat('/customer-chat')。
    window.openCustomerChat = openCustomerChat;

    // CMS 内容只需配置 getCustomerChatUrl 类，无需写入会被过滤的 script 标签。
    $(document).on('click', '.getCustomerChatUrl', function (event) {
        event.preventDefault();
        var customerChatUrl = $(this).attr('data-customer-chat-url') || $(this).attr('href') || '/customer-chat';
        openCustomerChat(customerChatUrl);
    });
})(jQuery, window, document);
