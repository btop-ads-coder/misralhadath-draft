/* مصر الحدث: side menu + homepage lead rotator */
(function(){
  var btn=document.getElementById("menu-btn"),drawer=document.getElementById("drawer"),back=document.getElementById("drawer-backdrop"),close=document.getElementById("drawer-close");
  if(btn&&drawer&&back){
    function open(){drawer.classList.add("is-open");drawer.setAttribute("aria-hidden","false");drawer.removeAttribute("inert");back.hidden=false;btn.setAttribute("aria-expanded","true");document.body.classList.add("drawer-open");if(close)close.focus();}
    function shut(){drawer.classList.remove("is-open");drawer.setAttribute("aria-hidden","true");drawer.setAttribute("inert","");back.hidden=true;btn.setAttribute("aria-expanded","false");document.body.classList.remove("drawer-open");btn.focus();}
    btn.addEventListener("click",open);
    back.addEventListener("click",shut);
    if(close)close.addEventListener("click",shut);
    document.addEventListener("keydown",function(e){if(e.key==="Escape"&&drawer.classList.contains("is-open"))shut();});
  }
  var rot=document.getElementById("lead-rotator");
  if(rot){
    var slides=[].slice.call(rot.querySelectorAll(".lead-slide")),dots=[].slice.call(rot.querySelectorAll(".lead-dot"));
    var i=0,timer=null,delay=parseInt(rot.getAttribute("data-interval"),10)||5000;
    function show(n){i=(n+slides.length)%slides.length;slides.forEach(function(s,k){s.classList.toggle("is-active",k===i);s.setAttribute("aria-hidden",k===i?"false":"true");});dots.forEach(function(d,k){d.classList.toggle("is-active",k===i);});}
    function start(){stop();if(slides.length>1)timer=setInterval(function(){show(i+1);},delay);}
    function stop(){if(timer){clearInterval(timer);timer=null;}}
    var prev=rot.querySelector(".lead-prev"),next=rot.querySelector(".lead-next");
    if(prev)prev.addEventListener("click",function(){show(i-1);start();});
    if(next)next.addEventListener("click",function(){show(i+1);start();});
    dots.forEach(function(d,k){d.addEventListener("click",function(){show(k);start();});});
    rot.addEventListener("mouseenter",stop);rot.addEventListener("mouseleave",start);
    document.addEventListener("visibilitychange",function(){document.hidden?stop():start();});
    show(0);start();
  }
})();
