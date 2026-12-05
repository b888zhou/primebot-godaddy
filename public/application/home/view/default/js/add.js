/**
 * 下载中心搜索：使用现有输入框提交关键词，并在筛选后定位到下载资料区域。
 */
$(function () {
    var downloadArea = $('.ins_downloadCon3').first();
    var searchInput = $('#keywordsdownload');

    if (!downloadArea.length || !searchInput.length) return;

    downloadArea.attr('id', 'download-materials');

    var keywordMatch = window.location.search.match(/[?&]keyword=([^&]*)/);
    if (keywordMatch) {
        try {
            searchInput.val(decodeURIComponent(keywordMatch[1].replace(/\+/g, ' ')));
        } catch (error) {
            searchInput.val(keywordMatch[1]);
        }
    }

    /** 提交关键词并固定回到下载中心首页。 */
    function submitDownloadSearch() {
        var keyword = $.trim(searchInput.val());
        if (keyword === '') {
            searchInput.focus();
            return;
        }

        // 搜索固定回到下载中心首页，避免继承 FAQ 分页的 /download/page/... 路径。
        window.location.href = '/download.html?keyword=' + encodeURIComponent(keyword) + '#download-materials';
    }

    searchInput.closest('.input_box').find('.btn').on('click', function (event) {
        event.preventDefault();
        submitDownloadSearch();
    });
    searchInput.on('keydown', function (event) {
        if (event.which === 13) {
            event.preventDefault();
            submitDownloadSearch();
        }
    });

    if (window.location.hash === '#download-materials') {
        window.setTimeout(function () {
            $('html, body').stop(true).animate({scrollTop: downloadArea.offset().top}, 300);
        }, 0);
    }
});
