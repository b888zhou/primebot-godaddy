
let wHs = window.innerHeight, wWs = window.innerWidth;
(function () {
function header_fun(){ var box = $("header"); if(box.length){ var scroTop = $(document).scrollTop(); $(window).scroll(() => { scroTop = $(document).scrollTop(); if( scroTop > 3 ){ $("header").addClass("active"); $("main").addClass("active"); }else{ $("header").removeClass("active"); $("main").removeClass("active"); } if( scroTop > 500 ) { $(".kefu_box .upBox").addClass("active"); }else{ $(".kefu_box .upBox").removeClass("active"); } }) } } header_fun();
function gasp_cover() { if(wWs > 990) { var elements = [...document.getElementsByClassName("gasp_cover")]; elements.forEach(function(e){ var _this = e; var dataY = _this.getAttribute('data-tY'); if(dataY == null && dataY == " " ){ dataY = "-50%"; } let tl = gsap.timeline({ scrollTrigger: { trigger: _this, pin: true,start: 'bottom bottom', end: 'bottom top', pinSpacing: false, scrub: 0, } }); tl.to(_this, { y: "0%", ease: "none", "--opacity": "0.8", }) .to( _this,{ scale: 1, },"<") }) } } gasp_cover();
function gasp_width(){ var elements = [...document.getElementsByClassName("gasp_width")]; elements.forEach(function(e){ var _this = e; let tl = gsap.timeline({ scrollTrigger: { trigger: _this, pin: false, start: 'top bottom', end: 'top center', scrub: 0, } }); tl.fromTo(_this, { scale: 0.9, },{ scale: 1, }) }) } gasp_width();
const textElements = gsap.utils.toArray('.ani-text'); textElements.forEach((item, idx) => { item.classList.add('ani-init', 'is-show'); Array.from(item.innerHTML).forEach((text, i) => { if(i === 0) item.innerHTML = ''; text = text != ' ' ? `<span class="c-text" style="transition-delay: ${2 * i / 100}s"><span style="transition-delay: ${2 * i / 100}s">${text}</span></span>` : '<br />'; item.insertAdjacentHTML('beforeend', text); }); ScrollTrigger.create({ trigger: item, start: 'top bottom', end: 'top top', scrub: true, onLeaveBack: () => { item.classList.add('ani-init'); item.classList.remove('is-view'); }, onEnter: () => { item.classList.remove('ani-init'); item.classList.add('is-view'); } }) });
function reveal(){ var box = $(".reveal"); if(box.length){ $(".reveal").each(function() { var delayBox = $(this).data("wow-delay"); delayBox = parseFloat(delayBox) > 0 ? parseFloat(delayBox) : 0; var textHtml = []; var brBox, number = 0, time; var arrayAll = $(this).html(); arrayAll = arrayAll.replace(/\n/g, "").replace(/\s+/g, " ").replace(/<.+?>/g, "0"); for (var i = 0; i < arrayAll.length; i++) { if (arrayAll[i] == " ") { brBox = "&nbsp;" } else if (arrayAll[i] == "0") { brBox = "<br/>"; } else { time = (Math.random() * (1200 - 2000) + 1200).toFixed(2); brBox = "<span style='animation-delay:" + time + "ms'>" + arrayAll[i] + "</span>"; number++; } textHtml.push(brBox); }; $(this).html(textHtml); }); } } reveal();
function wowFg(){ var box = $(".wowFg"); if(box.length){ $(".wowFg").each(function () { var textHtml = []; var brBox, number = 0, time = 100; var arrayAll = $(this).html(); arrayAll = arrayAll.replace(/\n/g, "").replace(/\s+/g, " ").replace(/<.+?>/g, "0"); for (var i = 0; i < arrayAll.length; i++) { if (arrayAll[i] == " ") { brBox = "&nbsp;"} else if (arrayAll[i] == "|") { brBox = "<br/>"; } else { time = time + 100; brBox = "<span class='write' style='animation-delay:" + time + "ms'>" + arrayAll[i] + "</span>"; number++; } textHtml.push(brBox); }; $(this).html(textHtml); }); } } wowFg();
function imgMove() { var box = $(".imgMove"); if(box.length) { box.each(function(){ let t1 = gsap.timeline({ scrollTrigger: { trigger: box, pin: false, start: "top bottom", end: "bottom top", scrub: 0, } }); t1.to(box.find(".iMove"), { y: 200, }) }) } } imgMove();
function gasp_bg(){ var elements = [...document.getElementsByClassName("gasp_bg")]; elements.forEach(function(e){ var _this = e; let tl = gsap.timeline({ scrollTrigger: { trigger: _this, pin: false, start: 'top bottom', end: 'bottom top', scrub: .3, } }); tl.fromTo(e, { "background-position": "0% 0%",}, { "background-position": "0% 100%",}) }) } gasp_bg();
function videoFun(){ if(wWs < 990){ var video = $(".videoWap"); video.each(function(){ var _this = $(this); _this.find("video").removeAttr("loop"); _this.find("video").removeAttr("autoplay"); _this.click(function(){ $(this).find("video")[0].play(); $(this).find("video")[0].addEventListener('play', () => { $(this).addClass("active"); }); $(this).find("video")[0].addEventListener( 'ended', () => { $(this).removeClass("active"); }, false ); }) }) } } videoFun();

// function toUp_Box() { var box = $('.toUp_Box'); if (box.length) { if(wWs > 0) { var topNum = box.offset().top; window.addEventListener('scroll', function() { let currentScrollPosition = window.pageYOffset || document.documentElement.scrollTop; let direction = null; if (currentScrollPosition > lastScrollPosition) { /* 向下滚动 */ var  scrollTop = $(window).scrollTop(); if(scrollTop > 10) { $("header").addClass("tY100"); box.addClass("posFix"); box.removeClass("small"); } } else { /* 向上滚动 */ var scrollTop = $(window).scrollTop(); $("header").removeClass("tY100"); if(scrollTop > topNum) { box.addClass("small") }else{ box.removeClass("posFix small");  } } lastScrollPosition = currentScrollPosition; }); let lastScrollPosition = window.pageYOffset || document.documentElement.scrollTop; } } } toUp_Box();

function header_tY(){ var box = $("header"); if(box.length){ window.addEventListener('scroll', function() { let currentScrollPosition = window.pageYOffset || document.documentElement.scrollTop; if (currentScrollPosition > lastScrollPosition) { /* 向下滚动 */  box.addClass("tY100"); }  else { /* 向上滚动 */ box.removeClass("tY100");  } lastScrollPosition = currentScrollPosition; }); let lastScrollPosition = window.pageYOffset || document.documentElement.scrollTop; } } //header_tY();
function gasp_scale(){ var elements = [...document.getElementsByClassName("gasp_scale")]; elements.forEach(function(e){ var _this = e; var gsapImg =  e.getElementsByClassName("gsapImg"); let tl = gsap.timeline({ scrollTrigger: { trigger: _this, pin: false, start: 'top top', end: 'bottom top', scrub: .3, } }); tl.to(gsapImg, { scale: 1.2, }) }) } gasp_scale();
})();
function dataTime(){ var box =  $('[data-atime]'); if(box.length){ box.each(function(){ $(this).css({"animation-delay": $(this).attr("data-atime") + "ms"}) }) } } dataTime();
function dataTime2(){ var box =  $('[data-times]'); if(box.length){ box.each(function(){ $(this).css({"transition-delay": $(this).attr("data-times") + "ms"}) }) } } dataTime2();
function wowFun(a,b,c) { var box = $(a); if(c > 1 || c < 0 || c == 0) { c = 1 } if (box != "" || box != null) { box.each(function () { var  _this = $(this), topNum = _this.offset().top, scrollTop = $(window).scrollTop() + (wHs * c), d = _this.attr("data-time"); if(d == null || d == "undefined" || d == 0 ){ d = 0; } if (scrollTop > topNum) { setTimeout(function(){  _this.addClass(b); }, d)} else { _this.removeClass(b); } $(window).scroll(function () { topNum = _this.offset().top, scrollTop = $(window).scrollTop() + (wHs * c), scrollTop_wH = $(window).scrollTop() + wHs; if (scrollTop > topNum) { setTimeout(function(){ _this.addClass(b);}, d) } else if(scrollTop_wH < topNum || scrollTop_wH == topNum ) {  _this.removeClass(b); } }); }) } }



function toUp_Box() { 
    var box = $('.toUp_Box'); 
    if (box.length) {  
        $(window).scroll(() => { 
            scroTop = $(document).scrollTop(); 
            // console.log(scroTop); 
            if( scroTop > 10 ){  $("header").hide(); box.show();
            } else{$("header").show(); box.hide(); }
        })
    } 
}; 
toUp_Box();


