function refreshAos(){
    if(!window.AOS) return;

    // The list markup is inserted asynchronously. Refresh after the browser has
    // completed its layout so AOS can calculate the new elements' positions.
    var refresh = function(){
        if(typeof AOS.refreshHard === 'function'){
            AOS.refreshHard();
        }else if(typeof AOS.refresh === 'function'){
            AOS.refresh();
        }
    };

    if(window.requestAnimationFrame){
        window.requestAnimationFrame(refresh);
    }else{
        setTimeout(refresh, 0);
    }
}

function laytpls(type="product",num=""){

    var obj = WST.getParams('.ipts');
    obj.id = $("#id_"+type+num).val();
    obj.page = $("#page_"+type+num).val();
    obj.limit = $("#limit_"+type+num).val();
    var table = $("#table_"+type+num).val();
    obj.table = table || type;
    obj.keyword = $("#keyword_"+type).val();
    var url = $('#url_'+type+num).val();
    $.post(url,obj,function(data,textStatus){
        var objs = WST.toJson(data);
        console.log(objs)


            if($('#pageview_'+type).data('pageStyle') == 'news'){
                newsPages(objs.Total,type);
            }else{
                pages(objs.Total,type);
            }

        $("#count_"+type+num).val(objs.Total);

        $("#limit_"+type+num).val(objs.PerPage);
        if(objs.Rows){
            layui.use('laytpl', function(){
                var demo =  document.getElementById('demo_'+type+num);
                var laytpl = layui.laytpl;
                var getTpl = demo.innerHTML;
                var view = document.getElementById('view_'+type+num);
                laytpl(getTpl).render(objs.Rows, function(html){
                    view.innerHTML = html;
                    refreshAos();
                });

                if($('.htmlstrhide').length>0){
                    $(".htmlstrhide").each(function (i,v) {
                        var str = $(v).text();
                        $(v).siblings('.editor').prepend(str);
                    })
                }

                if(type == "video"){
                    service_video_section2();
                }
                wowFun('.wow_Up', 'fadeInUp animated', 0.9);
                
            });
        }
    });
}

/**
 * 新闻中心样式分页：复用 laytpls 的 Ajax 数据加载，只替换分页按钮展示。
 */
function newsPages(count,type){
    var pageView = $('#pageview_'+type);
    var limit = parseInt($('#limit_'+type).val(),10) || 10;
    var currentPage = parseInt($('#page_'+type).val(),10) || 1;
    var totalPage = Math.max(1, Math.ceil(count / limit));
    var html = '';
    if(currentPage > 1){
        html += '<a href="javascript:;" data-page="'+(currentPage - 1)+'" class="more trs0"><i class="iconfont icon-xiangyoujiantou"></i></a>';
    }
    for(var pageNo = 1; pageNo <= totalPage; pageNo++){
        html += '<a href="javascript:;" data-page="'+pageNo+'" class="more '+(pageNo == currentPage ? 'active' : '')+'"><span>'+pageNo+'</span></a>';
    }
    if(currentPage < totalPage){
        html += '<a href="javascript:;" data-page="'+(currentPage + 1)+'" class="more trs0"><i class="iconfont icon-xiangyoujiantou"></i></a>';
    }
    pageView.html(html).show().off('click.newsPage').on('click.newsPage','a[data-page]',function(){
        $('#page_'+type).val($(this).data('page'));
        laytpls(type);
    });
}

function laytpls2(type="product",num=''){
    
 
    var obj = WST.getParams('.ipts');
    obj.id = $("#id_"+type+num).val();
    obj.page = $("#page_"+type+num).val();
    obj.limit = $("#limit_"+type+num).val();
    var table = $("#table_"+type+num).val();
    obj.table = table || type;
    obj.keyword = $("#keyword_"+type).val();
    var url = $('#url_'+type+num).val();
    $.post(url,obj,function(data,textStatus){
        var objs = WST.toJson(data);
        var count =  $("#count_"+type+num).val();
        // if(count==1){
            pages2(objs.Total,type);
        // }
        $("#count_"+type+num).val(objs.Total);

        $("#limit_"+type+num).val(objs.PerPage);
        if(objs.Rows){
            layui.use('laytpl', function(){
                var demo =  document.getElementById('demo_'+type+num);
                var laytpl = layui.laytpl;
                var getTpl = demo.innerHTML;
                var view = document.getElementById('view_'+type+num);
                laytpl(getTpl).render(objs.Rows, function(html){
                    view.innerHTML = html;
                    refreshAos();
                });
                if(type == "video"){
                    service_video_section2();
                }
                wowFun('.wow_Up', 'fadeInUp animated', 0.9);
                
            });
        }

        layui.use('form', function(){
            var form = layui.form;
            form.render();
          })

    });

}



function laytpls3(type="product",num=''){
    
 
    var obj = WST.getParams('.ipts');
    obj.id = $("#id_"+type+num).val();
    obj.page = $("#page_"+type+num).val();
    obj.limit = $("#limit_"+type+num).val();
    var table = $("#table_"+type+num).val();
    obj.table = table || type;
    obj.keyword = $("#keyword_"+type).val();
    var url = $('#url_'+type+num).val();
    $.post(url,obj,function(data,textStatus){
        var objs = WST.toJson(data);
        var count =  $("#count_"+type+num).val();
        // if(count==1){
            pages3(objs.Total,type);
        // }
        $("#count_"+type+num).val(objs.Total);

        $("#limit_"+type+num).val(objs.PerPage);
        if(objs.Rows){
            layui.use('laytpl', function(){
                var demo =  document.getElementById('demo_'+type+num);
                var laytpl = layui.laytpl;
                var getTpl = demo.innerHTML;
                var view = document.getElementById('view_'+type+num);
                laytpl(getTpl).render(objs.Rows, function(html){
                    view.innerHTML = html;
                    refreshAos();
                });
                if(type == "video"){
                    service_video_section2();
                }
                wowFun('.wow_Up', 'fadeInUp animated', 0.9)
            });
        }

        layui.use('form', function(){
            var form = layui.form;
            form.render();
          })

    });

}





//调用分页
function pages(count,type){
   
    layui.use(['laypage', 'layer'], function(){
        var laypage = layui.laypage
            ,layer = layui.layer;
        var pageView = $("#pageview_"+type);
        if(count < 1){
            pageView.empty().hide();
            return;
        }
        pageView.show();
        //完整功能
        var page = $("#page_"+type).val();
        laypage.render({
            elem: 'pageview_'+type // div 的id
            ,count: count
            ,groups:3
            ,limit: $("#limit_"+type).val()
            ,curr:page
            ,prev: '<div class="icon"></div><span>'+Prev+'</span>' //若不显示，设置false即可
            ,next: '<span>'+Next+'</span><div class="icon"></div>' //若不显示，设置false即可
            ,jump: function(e,first){
                if(!first){ //一定要加此判断，否则初始时会无限刷新
                    $("#page_"+type).val(e.curr);
                    laytpls(type);
                }
            }
        });
    })
}

//调用分页

//调用分页
function pages2(count,type){
   
    layui.use(['laypage', 'layer'], function(){
        var laypage = layui.laypage
            ,layer = layui.layer;
        var pageView = $("#pageview_"+type);
        if(count < 1){
            pageView.empty().hide();
            return;
        }
        pageView.show();
        //完整功能
        var page = $("#page_"+type).val();
        laypage.render({
            elem: 'pageview_'+type // div 的id
            ,count: count
            ,groups:3
            ,limit: $("#limit_"+type).val()
            ,curr:page
            ,prev: '<div class="icon"></div><span>'+Prev+'</span>' //若不显示，设置false即可
            ,next: '<span>'+Next+'</span><div class="icon"></div>' //若不显示，设置false即可
            ,jump: function(e,first){
                if(!first){ //一定要加此判断，否则初始时会无限刷新
                    $("#page_"+type).val(e.curr);
                    laytpls2(type);
                }
            }
        });
    })
}


//调用分页
function pages3(count,type){
   
    layui.use(['laypage', 'layer'], function(){
        var laypage = layui.laypage
            ,layer = layui.layer;
        var pageView = $("#pageview_"+type);
        if(count < 1){
            pageView.empty().hide();
            return;
        }
        pageView.show();
        //完整功能
        var page = $("#page_"+type).val();
        laypage.render({
            elem: 'pageview_'+type // div 的id
            ,count: count
            ,groups:3
            ,limit: $("#limit_"+type).val()
            ,curr:page
            ,prev: '<div class="icon"></div><span>'+Prev+'</span>' //若不显示，设置false即可
            ,next: '<span>'+Next+'</span><div class="icon"></div>' //若不显示，设置false即可
            ,jump: function(e,first){
                if(!first){ //一定要加此判断，否则初始时会无限刷新
                    $("#page_"+type).val(e.curr);
                    laytpls3(type);
                }
            }
        });
    })
}




/**
 * 新增加载更多
 */
 function laytplsmore(type="product"){

    var obj = WST.getParams('.ipts');
    obj.id = $("#id_"+type).val();
    obj.page = $("#page_"+type).val();
    obj.limit = $("#limit_"+type).val();
    var table = $("#table_"+type).val();
    obj.table = table || type;
    
    var url = $('#url_'+type).val();
    $.post(url,obj,function(data,textStatus){
        var objs = WST.toJson(data);
        var count =  $("#count_"+type).val();
        var TotalPage = objs.TotalPage;
        if(count==1){
            pages(objs.Total,type);
        }
        $("#count_"+type).val(objs.Total);

        $("#limit_"+type).val(objs.PerPage);
        if(objs.Rows){
            layui.use('laytpl', function(){
                var demo =  document.getElementById('demo_'+type);
                var laytpl = layui.laytpl;
                var getTpl = demo.innerHTML;
                var view = document.getElementById('view_'+type);
                laytpl(getTpl).render(objs.Rows, function(html){
                
                    $(view).append(html)
                    refreshAos();
                    
                });
                
                if(obj.page == TotalPage){
                    $("#s_mores").html("No More Data"); 
                  
                }else if(obj.page > TotalPage){
                    $("#s_mores").html("No More Data"); 
                  
                }
            
            });

        }
    });
}


$('#country').on('change', function() {
   
    var selectedValue = $(this).val();
    $("input[name = relation_gid]").val(selectedValue);
   
    //替换内容
    // var content = $(this).find('select').attr("data-con");
    
    var content = $(this).find("option:selected").attr("data-con");
    $("#country-text").html(content);
    
    var ids = $(this).find("option:selected").attr("data-ids");
    if(ids == 1){
        $("#btnn").show();
    }else{
        $("#btnn").hide();
    }
    
    $("#country-ul").hide();
    $("#country-text").show();
     
    // laytpls3('article');
});

$("#agree").click(function(){
    $("#country-text").hide();
    $("#country-ul").show();
    $("#btnn").hide();
    
    var top = $("#investor2").offset().top;
    $("html,body").animate({ "scrollTop": top }, 1000);
     
})
  
$("#disagree").click(function(){
    $("#country-text").hide();
    $("#country-ul").hide();
    $("#btnn").hide();
    var top = $("#investor2").offset().top;
    $("html,body").animate({ "scrollTop": top }, 1000);
})


function service_video_section2() {
	const box = $('.service-video-section'), // 模块根元素
		pagination = box.find('.swiper-pagination'), // 产品列表分页器
			prev = box.find('.prev'),
			next = box.find('.next')
	if (box.length) {
	   
		const swiper = box.find('.swiper_box') // 产品列表swiper
		const swiper1 = new Swiper(swiper, {
			observer: true,
			observeParents: true,
			slidesPerView: 3,
			slidesOffsetBefore: 0,
			spaceBetween: 24,
			pagination: {
				el: pagination,
				type: 'progressbar'
			},
			navigation: {
				nextEl: next,
				prevEl: prev
			},
			breakpoints: {
				1024: {
					spaceBetween: 15,
					slidesPerView: 2
				},
				480: {
					slidesPerView: 1
				}
			}
		})
	}
}
