/* https://www.huahanlink.com/ */ 
/* 技术：QQ：491813163  微信：18223904336 */
// IE10以下浏览器提示
function hiUpgrade() { window.AESKey = ''; /* // 判断浏览器是否支持placeholder属性*/ function isSupportPlaceholder() { var input = document.createElement('input'); return 'placeholder' in input; }; /*判断是否是IE浏览器，包括Edge浏览器*/ function IEVersion() { /* //取得浏览器的userAgent字符串*/ var userAgent = navigator.userAgent; /*//判断是否IE浏览器*/ var isIE = userAgent.indexOf("compatible") > -1 && userAgent.indexOf("MSIE") > -1; if (isIE) { /*// ie10及以下*/ var reIE = new RegExp("MSIE (\\d+\\.\\d+);"); reIE.test(userAgent); var fIEVersion = parseFloat(RegExp["$1"]); if (fIEVersion < 10 || !isSupportPlaceholder()) { return true; } } else { return false; } } var tpl = '<div id="hi-upgrade"><div class="hi-wrap"><p class="hi-title">无法正常浏览本网站！</p><div class="hi-close">继续浏览</div><div class="hi-text1"><p>1、您的浏览器版本过低，请升级您的浏览器。</p><p>2、如果您的浏览器是最新版本，请<span>切换到极速模式</span>访问。</p><p>3、您使用的是IE10以下的浏览器，建议您<span>使用主流浏览器</span>访问。</p></div><p class="hi-text2"><span>主流浏览器下载</span></p><ul class="hi-list"><li><a href="https://www.google.cn/intl/zh-CN/chrome/" target="_blank"><div class="hi-ico1"></div><p>谷歌浏览器</p></a></li><li><a href="http://www.firefox.com.cn/download/" target="_blank"><div class="hi-ico2"></div><p>火狐浏览器</p></a></li><li><a href="http://browser.360.cn" target="_blank"><div class="hi-ico3"></div><p>UC浏览器</p></a></li><li><a href="https://www.uc.cn" target="_blank"><div class="hi-ico4"></div><p>360浏览器</p></a></li><li><a href="https://browser.qq.com" target="_blank"><div class="hi-ico5"></div><p>QQ浏览器</p></a></li><li><a href="https://ie.sogou.com" target="_blank"><div class="hi-ico6"></div><p>搜狗浏览器</p></a></li></ul></div></div>'; if (IEVersion()) { document.write(tpl); } }
hiUpgrade();
window.onload = function () { document.addEventListener("keydown", function (event) { if ((event.ctrlKey === true || event.metaKey === true) && (event.which === 61 || event.which === 107 || event.which === 173 || event.which === 109 || event.which === 187 || event.which === 189)) { event.preventDefault(); } }, false); }
window.addEventListener("mousewheel", function (event) { if (event.ctrlKey === true || event.metaKey) { event.preventDefault(); } }, { passive: false });
window.addEventListener("DOMMouseScroll", function (event) { if (event.ctrlKey === true || event.metaKey) { event.preventDefault(); } }, { passive: false });
function deepClone(obj, newObj) { var newObj = newObj || {}; for (let key in obj) { if (typeof obj[key] == "object") { newObj[key] = (obj[key].constructor === Array) ? [] : {}; deepClone(obj[key], newObj[key]); } else { newObj[key] = obj[key] } } return newObj; }
function popup_video(src) { $("#popup_video").attr("src", src); $(".popup_video").addClass("active"); var video = $(".popup_video").find("video")[0]; video.play(); }
function popup_iframe(src) {  $("#popup_iframe").attr("src", src); $(".popup_iframe").addClass("active"); }
function popup_img(src) { $("#popup_img").attr("src", src); $(".popup_img").addClass("active"); }
function popup_text() { $(".popup_text").addClass("active"); }
function select_popup() { $(".select_popup").addClass("active"); }
function popup_close() { $(".remove_box").removeClass("active"); var video = $(".popup_video").find("video")[0]; video.pause(); $("#popup_iframe").attr("src", ""); }
function good_close() { $(".good_box").removeClass("active"); var video = $('.popup_video').find("video")[0]; video.pause(); }
function goUp() { $("html,body").animate({ "scrollTop": 0 }, 1000); }
$(".goUpbox").click(function () {goUp();});

function add_active(name) { $("." + name).addClass("active"); };
$(".close_popup").click(function () { $(".open_popup").removeClass("active"); })
function AutoHeight(query, diff = 0) {
	var maxHeight = 0
	var list = typeof query == 'string' ? $(query) : query
	list.each(function () {
		var height = $(this).height() + diff
		console.log($(this), height , maxHeight);
		if(height > maxHeight){
			maxHeight = height
		}
	})
	list.height(maxHeight)
}		
let wH = window.innerHeight, wW = window.innerWidth, c = "active";
		$("input").attr("autocomplete","off")
		$("textarea").attr("autocomplete","off")
		$(document).ready(function () {
			"use strict";
			$(".checkbox_c").click( function(){ if($(".checkbox_c").hasClass("active")){ $(".checkbox_c").removeClass("active"); $(".checkbox_c").find("input").removeAttr("checked"); } else { $(".checkbox_c").addClass("active"); $(".checkbox_c").find("input").attr("checked","checked"); }})
			$(".jump_num").countUp({ delay: 10, time: 2000 });
			wowFun(".wowUp","fadeInUp animated",1.1);wowFun(".wowLeft","fadeInLeft animated",1);wowFun(".wowRight","fadeInRight animated",1);
			wowFun(".imgScale","active",0.9)
			wowFun(".img_tX","active",0.9)
			wowFun(".img_tY","active",0.9)
			wowFun(".img_FFF","active",0.9)
			wowFun(".scrollY","active",0.9)
			function inputText() { var input = $("input"); input.each(function(){ var _this = $(this); var text = _this.attr("placeholder"); if(text!="" && text!=null && text!="undefined" && text!=undefined){ _this.attr("autocomplete","off");_this.focus(function(){ $(this).attr("placeholder","");if(_this.is(".layui-unselect")){ _this.attr("placeholder",text);  }}); _this.blur(function(){ $(this).attr("placeholder",text) });} })} inputText();
			function inputBg(){ var box = $(".inputBg"); if(box.length)  { box.each(function(){ var _this = $(this), input = _this.find("input"); input.focus(function(){ _this.addClass("active")}); input.blur(function(){ _this.removeClass("active")}); }) } } inputBg();
			$('.popImg').click(function(e){
			    e.preventDefault;
			    var src = $(this).attr('href')
			    popup_img(src)
			})
            // 通用高度对其
        	$('.autoHeight').each(function () {
        		var box = $(this)
        		var targets = $(this).attr('data-target')
        		var diff = $(this).attr('data-diff') || 0
        		targets.split(',').forEach(function (target, i) {
        			var query = box.find(target)
        			console.log(query);
        			AutoHeight(query, diff)
        		})
        	})
        	$('.autoWidth').each(function () {
        		var box = $(this)
        		var targets = $(this).attr('data-target')
        		var diff = $(this).attr('data-diff') || 0
        		targets.split(',').forEach(function (target, i) {
        			var query = box.find(target)
        			console.log(query);
        			AutoWidth(query, diff)
        		})
        	})
			
			function swiper_select() {
				var divBox = $('.swiper_select');
				if (divBox.length) {
					divBox.each(function(){ 
						var box = $(this); new Swiper(box, { slidesPerView: "auto", speed: 1200,watchOverflow: true, slideToClickedSlide : true, } )
					})
				}
			}
			swiper_select();
			
			function TY_imgBox() {
				var divbox = $('.TY_imgBox');
				if (!divbox.length) { return; }
				if(wW<990){return;}
				divbox.each(function(){
					var box = $(this), maskBox = box.find('.tY_img');
					let tl = gsap.timeline({ scrollTrigger: { trigger: box, start: 'top bottom', end: 'top top', scrub: .1, } });
					tl.fromTo(maskBox.find("img"),{y: "-5%",},{y: "0%", ease: "none",})
					  .fromTo(maskBox.find("video"),{y: "-5%",},{y: "0%", ease: "none",},"<") 
					let to = gsap.timeline({ scrollTrigger: { trigger: box, pin: false, start: 'top top', end: 'bottom top', scrub: .1,} });
					to.fromTo(maskBox.find("img"),{y: "0%",},{y: "5%", ease: "none", })
					  .fromTo(maskBox.find("video"),{y: "0%",},{y: "5%", ease: "none", },"<")
				})
			}
			TY_imgBox();

			
            function idx_homeCon1() {
                var divBox = $(".idx_homeCon1");
                if (divBox.length) {
                    divBox.each(function(){ 
                        var box = $(this), swiper = box.find(".swiper_box"), pagination = box.find(".idxPageShow"), prev = box.find(".prev"), next = box.find(".next");
                        var swiper_1 = new Swiper(swiper, {
                            slidesPerView: 1, spaceBetween: 38, speed: 1200,
                            loop: true, effect: "fade", fadeEffect: { crossFade: true, },
                            autoplay: {delay: 5000, disableOnInteraction: false, waitForTransition: false},
                            pagination: { el: pagination, clickable: true, }, watchOverflow: true,
                            navigation: { nextEl: next, prevEl: prev, },
                            breakpoints: { 990: { slidesPerView: 1, spaceBetween: 12, } },
                        })
						box.find(".idxPageShow span").removeClass("swiper-pagination-bullet-active");
						setTimeout(function(){box.find(".idxPageShow span").eq(0).addClass("swiper-pagination-bullet-active");},10)
                    })
                }
            }
            idx_homeCon1();

            function idx_homeCon3() {
                var divBox = $(".idx_homeCon3");
                if (divBox.length) {
                    divBox.each(function(){ 
                        var box = $(this), swiper = box.find(".swiper_box"), pagination = box.find(".idxPageShow"), prev = box.find(".prev"), next = box.find(".next");
                        var swiper_item = box.find(".swiper_item"),list = swiper_item.find("ul li");
                        var swiper_2 = new Swiper(swiper_item, { slidesPerView: "auto", speed: 1200,watchOverflow: true, slideToClickedSlide : true, } )

                        var swiper_1 = new Swiper(swiper, {
                            slidesPerView: 1, spaceBetween: 16, speed: 1200, loop: true,
                            pagination: { el: pagination, clickable: true, }, watchOverflow: true,
                            navigation: { nextEl: next, prevEl: prev, }, loopAdditionalSlides: 3,
                            autoplay: {delay: 5000, disableOnInteraction: false, waitForTransition: false},
                            breakpoints: { 990: { slidesPerView: 1, spaceBetween: 12, } },
                            on: {
                                slideChangeTransitionStart: function () {
                                    var index = this.realIndex;
                                    list.removeClass("active").eq(index).addClass("active");
                                    swiper_2.slideToLoop(index);
                                },
                            },
                        })
                        list.click(function(){
                            var index = $(this).index();
                            swiper_1.slideToLoop(index);
                        })
                    })
                }
            }
            idx_homeCon3();

            function idx_homeCon4() {
                var divBox = $(".idx_homeCon4");
                if (divBox.length) {
                    divBox.each(function(){ 
                        var box = $(this), swiper = box.find(".swiper_box"), pagination = box.find(".idxPageShow"), prev = box.find(".prev"), next = box.find(".next");
                        var swiper_1 = new Swiper(swiper, {
                            slidesPerView: 3, spaceBetween: 16, speed: 1200,
                            autoplay: {delay: 5000, disableOnInteraction: false, waitForTransition: false},
                            pagination: { el: pagination, clickable: true, }, watchOverflow: true,
                            navigation: { nextEl: next, prevEl: prev, },
                            breakpoints: { 990: { slidesPerView: 1, spaceBetween: 12, } },
                        })
                    })
                }
            }
            idx_homeCon4();

            function idx_homeCon5() {
                var divBox = $(".idx_homeCon5");
                if (divBox.length) {
                    divBox.each(function(){ 
                        var box = $(this), swiper = box.find(".swiper_box"), pagination = box.find(".idxPageHide"), prev = box.find(".prev"), next = box.find(".next");
                        var swiper_1 = new Swiper(swiper, {
                            slidesPerView: 1.8, spaceBetween: 16, speed: 1200,
                            pagination: { el: pagination, clickable: true, }, watchOverflow: true,
                            navigation: { nextEl: next, prevEl: prev, },
                            breakpoints: { 990: { slidesPerView: 1, spaceBetween: 12, } },
                        })
                        swiper.find("ul li .centerInfo").hover(function(e){
                            if(e.type === "mouseenter"){
                                $(this).find(".idx_more2").stop().slideDown(500);
                            }
                            else { swiper.find("ul li .centerInfo").find(".idx_more2").stop().slideUp(500); }
                        })
                    })
                }
            }
            idx_homeCon5();
			
			function ins_productCon1() {
				var divBox = $(".ins_productCon1");
				if (divBox.length) {
					divBox.each(function(){ 
						var box = $(this), maskBox = box.find(".mask_box"),length = maskBox.find(".img_box .pb .ab img").length;
						let tl = gsap.timeline({
							scrollTrigger: {
								trigger: box, pin: maskBox, start: "top top", end: "bottom bottom", scrub: .1,
								onUpdate: self => {
									let progress = self.progress, number = Math.floor(length * progress);
									maskBox.find(".img_box .pb .ab img").eq(number).addClass("active").siblings().removeClass("active");
								},
							}
						});
					})
				}
			}
			ins_productCon1();

			function ins_productCon2() {
				var divBox = $(".ins_productCon2");
				if (divBox.length) {
					divBox.each(function(){ 
					var box = $(this), maskBox = box.find(".mask_box");
					gsap.timeline({ scrollTrigger: { trigger: box, pin: maskBox, start: "top top", end: "bottom bottom", scrub: .1, } });
					
					let tl = gsap.timeline({
						scrollTrigger: {
							trigger: box, pin: false, start: "top 80%", end: "80% bottom", scrub: .1,
							onUpdate: self => {
								let progress = self.progress;
								if(progress >=1 ) { maskBox.find(".scrollX").addClass("active"); }
								else { maskBox.find(".scrollX").removeClass("active");  }
							},
						}
					});
					tl.to(maskBox,{"--width": "100%", "--height": "100vh", "--radius": "0",})
					  .to(maskBox,{ "--opacity": "1",})
					})
				}
			}
			ins_productCon2();
			

			
			function ins_productCon3() {
				var divBox = $(".ins_productCon3");
				if (divBox.length) {
					divBox.each(function(){ 
						var box = $(this), swiper = box.find(".swiper_box"), pagination = box.find(".swiper_line"), prev = box.find(".prev"), next = box.find(".next");
						var swiper_1 = new Swiper(swiper, {
							slidesPerView: 2, spaceBetween: 16, speed: 900,
							pagination: { el: pagination, clickable: true, type : 'progressbar', }, watchOverflow: true,
							navigation: { nextEl: next, prevEl: prev, }, allowTouchMove: false,
							breakpoints: { 990: { slidesPerView: 1, spaceBetween: 12, allowTouchMove: true, } },
						})
						swiper.find("ul li").eq(0).addClass("active");
						if(wW > 990) {
							var maskBox = box.find(".mask_box");
							let tl = gsap.timeline({
								scrollTrigger: {
									trigger: box, pin: maskBox, start: 'top 5%', end: 'bottom bottom', scrub: .1,
									onUpdate: self => {
										let progress = self.progress,length = swiper.find("ul li").length,number = Math.floor(length * progress);
										swiper_1.slideTo(number); swiper.find("ul li").eq(number).addClass("active").siblings().removeClass("active");
									},
								}
							});
						}
					})
				}
			}
			ins_productCon3();
            
			function ins_productCon5() {
				var divBox = $(".ins_productCon5");
				if (divBox.length) {
					divBox.each(function(){ 
						var box = $(this), swiper = box.find(".swiper_box"), pagination = box.find(".idxPageHide"), prev = box.find(".prev"), next = box.find(".next");
						var swiper_1 = new Swiper(swiper, {
							slidesPerView: 1, spaceBetween: 16, speed: 1200,
							pagination: { el: pagination, clickable: true, }, watchOverflow: true,
							navigation: { nextEl: next, prevEl: prev, },
							breakpoints: { 990: { slidesPerView: 1, spaceBetween: 12, } },
							autoplay: {delay: 5000, disableOnInteraction: false, waitForTransition: false},
						})
					})
				}
			}
			ins_productCon5();

			function ins_productCon6() {
				var divBox = $(".ins_productCon6");
				if (divBox.length) {
					divBox.each(function(){ 
						var box = $(this), swiper = box.find(".swiper_box"), pagination = box.find(".idxPageHide"), prev = box.find(".prev"), next = box.find(".next"),item = box.find(".item_box .item");
						var swiper_1 = new Swiper(swiper, {
							slidesPerView: 1, spaceBetween: 38, speed: 1200,
							pagination: { el: pagination, clickable: true, }, watchOverflow: true,
							navigation: { nextEl: next, prevEl: prev, },
							breakpoints: { 990: { slidesPerView: 1, spaceBetween: 12, } },
							on: {
								slideChangeTransitionStart: function () {
									var index = this.realIndex;
									item.removeClass("active").eq(index).addClass("active");
								},
							},
						})
						item.click(function (e) {
							var index = $(this).index();
							swiper_1.slideTo(index);
							box.find(".list .one").removeClass("active").eq(index).addClass("active");
						})
					})
				}
			}
			ins_productCon6();

			function ins_productCon7() {
				var divBox = $(".ins_productCon7");
				if (divBox.length) {
					divBox.each(function(){ 
						var box = $(this), swiper = box.find(".swiper_box"), pagination = box.find(".idxPageHide"), prev = box.find(".prev"), next = box.find(".next");
						var swiper_1 = new Swiper(swiper, {
							slidesPerView: 1, spaceBetween: 16, speed: 1200,
							pagination: { el: pagination, clickable: true, }, watchOverflow: true,
							navigation: { nextEl: next, prevEl: prev, },
							breakpoints: { 990: { slidesPerView: 1, spaceBetween: 12, } },
						})
					})
				}
			}
			ins_productCon7();

			function ins_productCon10() {
				var divBox = $(".ins_productCon10");
				if (divBox.length) {
					divBox.each(function(){ 
						var box = $(this), swiper = box.find(".swiper_box"), pagination = box.find(".idxPageHide"), prev = box.find(".prev"), next = box.find(".next");
						var item = box.find(".item_box .item");
						var swiper_1 = new Swiper(swiper, {
							slidesPerView: 1, spaceBetween: 38, speed: 1200, effect: "fade", fadeEffect: { crossFade: true, },
							pagination: { el: pagination, clickable: true, }, watchOverflow: true, allowTouchMove: false,
							navigation: { nextEl: next, prevEl: prev, },
							breakpoints: { 990: { slidesPerView: 1, spaceBetween: 12, } },
							on: {
								slideChangeTransitionStart: function () {
									var index = this.realIndex;
									item.removeClass("active").eq(index).addClass("active");
								},
							},
						})
						item.click(function (e) {
							var index = $(this).index();
							swiper_1.slideTo(index);
						})
					})
				}
			}
			ins_productCon10();
            
			function ins_productCon11() {
				var divBox = $(".ins_productCon11");
				if (divBox.length) {
					divBox.each(function(){ 
						var cont = $(this).find(".content1 .cont .info_box1");
						cont.each(function(){
							console.log(cont);
							
							var box = $(this), swiper = box.find(".swiper_box"), pagination = box.find(".idxPageHide"), prev = box.find(".prev"), next = box.find(".next");
							var item = box.find(".list .one");
							var swiper_1 = new Swiper(swiper, {
								slidesPerView: 1, spaceBetween: 38, speed: 1200, 
								effect: "fade", fadeEffect: { crossFade: true, },
								pagination: { el: pagination, clickable: true, }, 
								watchOverflow: true, allowTouchMove: false,
								navigation: { nextEl: next, prevEl: prev, },
								breakpoints: { 990: { slidesPerView: 1, spaceBetween: 12, } },
								on: {
									slideChangeTransitionStart: function () {
										var index = this.realIndex;
										item.removeClass("active").eq(index).addClass("active");
									},
								},
							})
							item.click(function (e) {
								var index = $(this).index();
								swiper_1.slideTo(index);
							})
						})
                        // if(wW < 990) {
                        //     var cont = $(this).find(".content .cont_info .cont");
                        //     cont.each(function(){
                        //         var box = $(this), swiper = box.find(".swiper_box"), pagination = box.find(".idxPageHide"), prev = box.find(".prev"), next = box.find(".next");
                        //         var item = box.find(".list .one");
                        //         var swiper_1 = new Swiper(swiper, {
                        //             slidesPerView: 1, spaceBetween: 38, speed: 1200, 
                        //             effect: "fade", fadeEffect: { crossFade: true, },
                        //             pagination: { el: pagination, clickable: true, }, 
                        //             watchOverflow: true, allowTouchMove: false,
                        //             navigation: { nextEl: next, prevEl: prev, },
                        //             breakpoints: { 990: { slidesPerView: 1, spaceBetween: 12, } },
                        //             on: {
                        //                 slideChangeTransitionStart: function () {
                        //                     var index = this.realIndex;
                        //                     item.removeClass("active").eq(index).addClass("active");
                        //                 },
                        //             },
                        //         })
                        //         item.click(function (e) {
                        //             var index = $(this).index();
                        //             swiper_1.slideTo(index);
                        //         })
                        //     })
                        // }
                        // else {
                        //     var cont = $(this).find(".content1 .cont .info_box1");
                        //     cont.each(function(){
                        //         console.log(cont);
                                
                        //         var box = $(this), swiper = box.find(".swiper_box"), pagination = box.find(".idxPageHide"), prev = box.find(".prev"), next = box.find(".next");
                        //         var item = box.find(".list .one");
                        //         var swiper_1 = new Swiper(swiper, {
                        //             slidesPerView: 1, spaceBetween: 38, speed: 1200, 
                        //             effect: "fade", fadeEffect: { crossFade: true, },
                        //             pagination: { el: pagination, clickable: true, }, 
                        //             watchOverflow: true, allowTouchMove: false,
                        //             navigation: { nextEl: next, prevEl: prev, },
                        //             breakpoints: { 990: { slidesPerView: 1, spaceBetween: 12, } },
                        //             on: {
                        //                 slideChangeTransitionStart: function () {
                        //                     var index = this.realIndex;
                        //                     item.removeClass("active").eq(index).addClass("active");
                        //                 },
                        //             },
                        //         })
                        //         item.click(function (e) {
                        //             var index = $(this).index();
                        //             swiper_1.slideTo(index);
                        //         })
                        //     })
                        // }
					})
				}
			}
			ins_productCon11();
            function ins_downloadCon3() {
                var divBox = $(".ins_downloadCon3");
                if (divBox.length) {
                    divBox.each(function(){ 
                        var box = $(this);
                        var swiper = box.find(".swiper_product"), content_box = swiper.find(".content_box"), list = box.find(".left_box .list .one");
                        var swiper_1 = new Swiper(swiper, {
                            slidesPerView: 1, speed: 1200, allowTouchMove: false, spaceBetween: 24,
                            on: { slideChangeTransitionStart: function () { var index = this.realIndex; list.removeClass("active").eq(index).addClass("active"); }, },
                        })
                        list.click(function (e) { var index = $(this).index(); swiper_1.slideTo(index); })
                        
                        content_box.each(function () {
                            var swiper_img = $(this).find(".swiper_box"), item = $(this).find(".productCon1 .pro_list .one");
                            var swiper_2 = new Swiper(swiper_img, {
                                slidesPerView: 1, spaceBetween: 100, speed: 800,
                                on: { slideChangeTransitionStart: function () { var index = this.realIndex; item.removeClass("active").eq(index).addClass("active");  }, },
                            })
                            item.click(function (e) {  var index = $(this).index(); swiper_2.slideTo(index); })


                            var swiper_info = box.find(".swiper_info");
                            swiper_info.each(function () {
                                var  swiper_manual = $(this).find(".swiper_manual"),swiper_word = $(this).find(".swiper_word");
                                if(swiper_manual.length){
									var pagination = $(this).find(".idxPageHide"), prev = $(this).find(".prev"), next = $(this).find(".next"),_this = $(this);
                                    new Swiper(swiper_manual, {
                                        slidesPerView: 1, spaceBetween: 100, speed: 800,
                                        navigation: { nextEl: next, prevEl: prev, },
                                        pagination: { el: pagination, clickable: true, },
                                        breakpoints: { 990: { slidesPerView: 1, spaceBetween: 20, } },
										on: { slideChangeTransitionStart: function () { var index = this.realIndex; _this.find(".idxPageHide span").removeClass("swiper-pagination-bullet-active").eq(index).addClass("swiper-pagination-bullet-active");  }, },
                                    })
                                }
                                if(swiper_word.length){
									var pagination = $(this).find(".idxPageHide"), prev = $(this).find(".prev"), next = $(this).find(".next"),_this = $(this);
                                    new Swiper(swiper_word, {
                                        slidesPerView: 2, spaceBetween: 100, speed: 800,
                                        navigation: { nextEl: next, prevEl: prev, },
                                        pagination: { el: pagination, clickable: true, },
                                        breakpoints: { 990: { slidesPerView: 1, spaceBetween: 20, } },
										on: { slideChangeTransitionStart: function () { var index = this.realIndex; _this.find(".idxPageHide span").removeClass("swiper-pagination-bullet-active").eq(index).addClass("swiper-pagination-bullet-active");  }, },

										
                                    })
                                }
                            })

                        })
                    })
                }
            }
            ins_downloadCon3();
            function ins_newCon1() {
                var divBox = $(".ins_newCon1");
                if (divBox.length) {
                    divBox.each(function(){ 
                        var box = $(this), swiper = box.find(".swiper_box"), pagination = box.find(".idxPageShow"), prev = box.find(".prev"), next = box.find(".next");
                        var swiper_1 = new Swiper(swiper, {
                            slidesPerView: 1, spaceBetween: 38, speed: 1200,
                            loop: true, effect: "fade", fadeEffect: { crossFade: true, },
                            pagination: { el: pagination, clickable: true, }, watchOverflow: true,
                            navigation: { nextEl: next, prevEl: prev, },
							autoplay: {delay: 5000, disableOnInteraction: false, waitForTransition: false},
                            breakpoints: { 990: { slidesPerView: 1, spaceBetween: 12, } },
                        })
                    })
                }
            }
            ins_newCon1();
			
			function ins_productCon13() {
				var divBox = $(".ins_productCon13");
				if (divBox.length) {
					divBox.each(function(){ 
						var cont = $(this).find(".content .cont .info_box1");
						cont.each(function(){
							var box = $(this), swiper = box.find(".swiper_box"), pagination = box.find(".idxPageHide"), prev = box.find(".prev"), next = box.find(".next");
							var item = box.find(".list .one");
							var swiper_1 = new Swiper(swiper, {
								slidesPerView: 1, spaceBetween: 38, speed: 1200, 
								effect: "fade", fadeEffect: { crossFade: true, },
								pagination: { el: pagination, clickable: true, }, 
								watchOverflow: true, allowTouchMove: false,
								navigation: { nextEl: next, prevEl: prev, },
								breakpoints: { 990: { slidesPerView: 1, spaceBetween: 12, } },
								on: {
									slideChangeTransitionStart: function () {
										var index = this.realIndex;
										item.removeClass("active").eq(index).addClass("active");
									},
								},
							})
							item.click(function (e) {
								var index = $(this).index();
								swiper_1.slideTo(index);
							})
						})
					})
				}
			}
			ins_productCon13();
			
			
			function ins_productCon16() {
				var divBox = $(".ins_productCon16");
				if (divBox.length) {
					divBox.each(function(){ 
						var box = $(this), swiper = box.find(".swiper_box"), pagination = box.find(".swiper_line"), prev = box.find(".prev"), next = box.find(".next");
						var swiper_1 = new Swiper(swiper, {
                            slidesPerView: 1, spaceBetween: 16, speed: 1200,
                            pagination: { el: pagination, clickable: true, type : "progressbar", }, watchOverflow: true,
                            navigation: { nextEl: next, prevEl: prev, },
                            breakpoints: { 990: { slidesPerView: 1, spaceBetween: 12, } },
						})
						swiper.find("ul li").eq(0).addClass("active");
						if(wW > 990) {
							var maskBox = box.find(".mask_box");
							let tl = gsap.timeline({
								scrollTrigger: {
									trigger: box, pin: maskBox, start: 'top 5%', end: 'bottom bottom', scrub: .1,
									onUpdate: self => {
										let progress = self.progress,length = swiper.find("ul li").length,number = Math.floor(length * progress);
										swiper_1.slideTo(number); swiper.find("ul li").eq(number).addClass("active").siblings().removeClass("active");
									},
								}
							});
						}
					})
				}
			}
			ins_productCon16();

			function ins_productCon17() {
				var divBox = $(".ins_productCon17");
				if (divBox.length) {
					divBox.each(function(){ 
						var box = $(this), swiper = box.find(".swiper_box"), pagination = box.find(".idxPageHide"), prev = box.find(".prev"), next = box.find(".next"),length = swiper.find("ul li").length;
						var swiper_1 = new Swiper(swiper, {
							slidesPerView: 1, spaceBetween: 0, speed: 1200,
							pagination: { el: pagination, clickable: true, }, watchOverflow: true,
							effect: "fade", fadeEffect: { crossFade: true, },
							navigation: { nextEl: next, prevEl: prev, },
							breakpoints: { 990: { slidesPerView: 1, spaceBetween: 12, } },
							allowTouchMove: false,
						})
						
						var maskBox = box.find(".mask_box");
						var img = box.find(".img_box .img");
						let tl = gsap.timeline( {
							scrollTrigger: {
								trigger: box, pin: maskBox, start: "top 5%", end: "bottom bottom", scrub: .1,
								onUpdate: self => {
									let progress = self.progress,number = length * progress;
									var num = Math.floor(number);
									var swi = number + 0.5;
									swiper_1.slideTo(swi); swiper.find("ul li").eq(num).addClass("active").siblings().removeClass("active");
									if(num<length-1) { img.eq(num).css({ "--number": (100 - ((number - num) * 100)) + "%", }) }
								},
							}
						});
						tl.to(maskBox,{"--swiper_width": "100%",})
					})
				}
			}
			ins_productCon17();

			function ins_productCon18() {
				var divBox = $('.ins_productCon18');
				if (divBox.length) {
					divBox.each(function(){ 
						var box = $(this);
						var btn = box.find(".btn_box .btn"),img = box.find(".img_box .img");
						btn.click(function(){
							var index = $(this).index();
							$(this).stop().addClass('active').siblings().stop().removeClass('active');
							img.eq(index).stop().addClass('active').siblings().stop().removeClass('active');
						})
					})
				}
			}
			ins_productCon18();
			
			function ins_productCon19() {
				var divBox = $(".ins_productCon19");
				if (divBox.length) {
					divBox.each(function(){ 
						var box = $(this), swiper = box.find(".swiper_box"), pagination = box.find(".idxPageHide"), prev = box.find(".prev"), next = box.find(".next");
						var swiper_1 = new Swiper(swiper, {
							slidesPerView: 1, spaceBetween: 38, speed: 1200,
							effect: "fade", fadeEffect: { crossFade: true, },
							pagination: { el: pagination, clickable: true, }, watchOverflow: true,
							navigation: { nextEl: next, prevEl: prev, },
							breakpoints: { 990: { slidesPerView: 1, spaceBetween: 12, } },
						})
						var top = box.find(".left_box .item_box .item .top");
						top.click(function (e) {
							var item = $(this).parent(".item");
							var index = item.index(); swiper_1.slideTo(index);
							if(item.hasClass("active")){ 
								item.stop().removeClass("active"); item.find(".bot").stop().slideUp(500);
							}else{
								item.stop().addClass("active").siblings().stop().removeClass("active"); item.find(".bot").stop().slideDown(500).parent(".item").siblings().find(".bot").stop().slideUp(500);
							}
						})
						top.eq(0).click();
					})
				}
			}
			ins_productCon19();

			function ins_productCon20() {
				var divBox = $(".ins_productCon20");
				if (divBox.length) {
					divBox.each(function(){ 
						var box = $(this), swiper = box.find(".swiper_box"), pagination = box.find(".idxPageHide"), prev = box.find(".prev"), next = box.find(".next");
						var swiper_item = box.find(".swiper_item");
						var swiper_2 = new Swiper(swiper_item, {
							slidesPerView: 3, spaceBetween: 32, speed: 1200, watchOverflow: true,
							allowTouchMove: false,  
							breakpoints: { 990: { slidesPerView: 1.2, spaceBetween: 12, } },
						})
						
						var item = swiper_item.find("ul li");
						item.eq(0).find(".word").slideDown(500);
						var swiper_1 = new Swiper(swiper, {
							slidesPerView: 1, spaceBetween: 38, speed: 1200,
							effect: "fade", fadeEffect: { crossFade: true, },
							pagination: { el: pagination, clickable: true, }, watchOverflow: true,
							navigation: { nextEl: next, prevEl: prev, },autoplay: {delay: 5000, disableOnInteraction: false, waitForTransition: false}, 
							breakpoints: { 990: { slidesPerView: 1, spaceBetween: 12, } },
							on: {
								slideChangeTransitionStart: function () {
									var index = this.realIndex; swiper_2.slideTo(index);
									item.find(".word").slideUp(500);
									item.eq(index).find(".word").slideDown(500);
									item.eq(index).addClass("active").siblings().removeClass("active");
								},
							},
						})
						item.click(function(){
							var index = $(this).index(); swiper_1.slideTo(index);
						})
						item.eq(0).click();
					})
				}
			}
			ins_productCon20();
			
			function ins_productCon21() {
				var divBox = $(".ins_productCon21");
				if (divBox.length) {
					divBox.each(function(){ 
						var box = $(this), swiper = box.find(".swiper_box"), pagination = box.find(".idxPageHide"), prev = box.find(".prev"), next = box.find(".next");
						var swiper_1 = new Swiper(swiper, {
							slidesPerView: 1, spaceBetween: 16, speed: 1200,
							pagination: { el: pagination, clickable: true, }, watchOverflow: true,
							navigation: { nextEl: next, prevEl: prev, }, loop: true, loopAdditionalSlides: 3,
							breakpoints: { 990: { slidesPerView: 1, spaceBetween: 12, } },
						})
					})
				}
			}
			ins_productCon21();
			
			function ins_productCon22() {
				var divBox = $(".ins_productCon22");
				if (divBox.length) {
					divBox.each(function(){ 
						var box = $(this), swiper = box.find(".swiper_box"), pagination = box.find(".idxPageHide"), prev = box.find(".prev"), next = box.find(".next");
						var swiper_1 = new Swiper(swiper, {
							slidesPerView: 2, spaceBetween: 16, speed: 900,
							pagination: { el: pagination, clickable: true,}, 
							navigation: { nextEl: next, prevEl: prev, }, watchOverflow: true,
							breakpoints: { 990: { slidesPerView: 1, spaceBetween: 12, allowTouchMove: true, } },
						})
					})
				}
			}
			ins_productCon22();
			
			function ins_productCon23() {
				var divBox = $(".ins_productCon23");
				if (divBox.length) {
					divBox.each(function(){ 
						var box = $(this);
						var box = $(this), swiper = box.find(".swiper_box"), pagination = box.find(".idxPageHide"), prev = box.find(".prev"), next = box.find(".next"),length = swiper.find("ul li").length;
						var swiper_1 = new Swiper(swiper, {
							slidesPerView: "auto", spaceBetween: 160, speed: 0, allowTouchMove: false,
							pagination: { el: pagination, clickable: true, }, watchOverflow: true,
							navigation: { nextEl: next, prevEl: prev, }, freeMode: true,
							breakpoints: { 990: { slidesPerView: 1, spaceBetween: 80, } }, 
						})
						var mask_box = box.find(".mask_box");
						gsap.timeline({ scrollTrigger: { trigger: box, pin: mask_box, start: "top top", end: "bottom bottom", scrub: .1, } });
						var to = gsap.timeline({
							scrollTrigger: {
								trigger: box, pin: false, start: "top 80%", end: "6% top", scrub: .1, 
								onUpdate: self => {
									let progress = self.progress;
									if(progress >=1 ) { mask_box.find(".scrollX").addClass("active"); }
									else { mask_box.find(".scrollX").removeClass("active");  }
								},
							}
						});
						to.to(mask_box,{"--width": "100%", "--height": "100vh", "--radius": "0",})
						  .to(mask_box,{ "--opacity": "1",})


						let tl = gsap.timeline({
							scrollTrigger: {
								trigger: box, pin: false, start: "10% top", end: "bottom bottom", scrub: .1,
								onUpdate: self => {
									let progress = self.progress;
									var number = (swiper_1.snapGrid[length - 1] * progress)*-1; swiper_1.setTranslate(number);
								},
							}
						});
						tl.to(mask_box.find(".progress_box"),{ "--left": "100%", })
					})
				}
			}
			ins_productCon23();
			function ins_productCon18_1() {
				var divBox = $(".ins_productCon18_1");
				if (divBox.length) {
					divBox.each(function(){ 
						var box = $(this);
						var btn = box.find(".center_box .left_box .idx_title .btn_box .btn"), content = box.find(".center_box .right_box .content_info .content");
						btn.click(function(){
							var index = $(this).index();
							content.eq(index).stop().addClass("active").siblings().stop().removeClass("active");
							$(this).stop().addClass("active").siblings().stop().removeClass("active");

						})
						var one = content.find(".color_box .list .one");
						one.click(function(){
							var index = $(this).index();
							var skin = $(this).data('skin')
							
							console.log(skin)
							if(skin){
							    var robot
							    if($('#robotQ1').length > 0){
							        robot = [robotQ1, robotQ1_2]
							    }else{
							        robot = [robotT1, robotT1_2]
							    }
							    var i = box.find(".center_box .right_box .content_info .content.active").index()
							    
							    robot = robot[i]
							    console.log(robot, i)
							    robot.changeSkin(skin)
							}
							var sib = $(this).parent(".list").siblings(".word_btn").find(".btn");
							var canvas = $(this).parent(".list").parent(".color_box").siblings(".canvasBox").find(".canvas");
							canvas.eq(index).stop().addClass("active").siblings().stop().removeClass("active");
							sib.eq(index).stop().addClass("active").siblings().stop().removeClass("active");
							$(this).stop().addClass("active").siblings().stop().removeClass("active");
						})
					})
				}
			}
			ins_productCon18_1();
		});



// Tab 切换功能
			$('.tabTitle .item,.tabTitle [data-tab]').on('click', function () {
				var $this = $(this);
				SwitchTab($this)
			}).on('mouseenter', function () {
				var $this = $(this)
				if ($this.parents('.tabTitle').hasClass('hover') && !$this.hasClass('active')) {
					SwitchTab($this)
				}
			})
			function SwitchTab($this) {
				var isIndex = false
				var tabValue;
				// 有指定tab就显示指定tab 没有就以index顺序
				if($this.attr('data-tab')){
					tabValue = $this.attr('data-tab');
				}else{
					isIndex = true
					tabValue = $this.index();
				}
				var parentBox = $this.parents('.tabBox').eq(0);
				var tabTitle = $this.parents('.tabTitle').eq(0);
				var boxSelector = tabTitle.attr('data-box');
				var switchType = $this.attr('data-switch') || 'hide'
				// console.log(tabValue, boxSelector);
				if (!boxSelector) return;
				// 查找父级容器中 data-box 指定的容器
				var parentContainer;
				if(boxSelector.indexOf('parent.') === 0){
					var arr = boxSelector.split(' ');
					var parent = $this.parents(arr[0].replace('parent', '')).eq(0)
					arr.splice(0, 1);
					parentContainer = parent.find(arr.join(' '))
				}else{
					parentContainer = $(boxSelector)
				}
				if (parentContainer.length) {
					// 切换 tabTitle 中的 active 状态
					$this.addClass('active').siblings().removeClass('active');
					var target;
					if (isIndex) {
						target = parentContainer.find('>').eq(tabValue);
					} else {
						target = parentContainer.find('[data-tab="' + tabValue + '"]');
					}
					// 切换对应容器下的 tab
					if (switchType === 'slide' || switchType === '1') {
						// slideDown
						target.siblings().stop().slideUp(300, 'swing', function () {
							$(this).removeClass('active')
						});
						target.stop().slideDown(300, 'swing', function () {
							$(this).addClass('active')
						})
					} else if (switchType === 'hide') {
						// show
						target.show().siblings().hide();
					} else {
						// className
						target.addClass(switchType).siblings().removeClass(switchType);
					}
					if(target.find('.moveLine')){
						target.find('.moveLine .active').trigger('mouseenter')
					}
					if(tabTitle[0].scrollWidth > tabTitle.width()){
						var left = tabTitle.scrollLeft() + $this.offset().left
						// console.log(left);
						tabTitle.animate({
							scrollLeft: left - tabTitle.offset().left
						}, 300)
					}
				}
			}