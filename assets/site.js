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
/* Article share buttons */
(function(){
  var rows=[].slice.call(document.querySelectorAll(".share-row"));
  if(!rows.length)return;
  var canon=document.querySelector('link[rel="canonical"]');
  var url=(canon&&canon.href)?canon.href:location.href.split("#")[0];
  var h1=document.querySelector("article.post h1");
  var title=(h1?h1.textContent:document.title).trim();
  var u=encodeURIComponent(url),t=encodeURIComponent(title);
  var links={
    facebook:"https://www.facebook.com/sharer/sharer.php?u="+u,
    whatsapp:"https://wa.me/?text="+t+"%20"+u,
    x:"https://twitter.com/intent/tweet?url="+u+"&text="+t,
    telegram:"https://t.me/share/url?url="+u+"&text="+t
  };
  var mobile=window.matchMedia&&window.matchMedia("(max-width:768px)").matches;
  function fallbackCopy(text){
    var ta=document.createElement("textarea");ta.value=text;ta.setAttribute("readonly","");ta.style.position="fixed";ta.style.opacity="0";document.body.appendChild(ta);ta.select();
    var ok=false;try{ok=document.execCommand("copy");}catch(e){}
    document.body.removeChild(ta);return ok;
  }
  rows.forEach(function(row){
    Object.keys(links).forEach(function(k){var a=row.querySelector('[data-net="'+k+'"]');if(a)a.href=links[k];});
    var status=row.querySelector(".share-status");
    var copy=row.querySelector('[data-net="copy"]');
    if(copy)copy.addEventListener("click",function(){
      function done(ok){status.textContent=ok?"تم نسخ الرابط":"انسخ الرابط من شريط العنوان";setTimeout(function(){status.textContent="";},2500);}
      if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(url).then(function(){done(true);},function(){done(fallbackCopy(url));});}
      else done(fallbackCopy(url));
    });
    var nat=row.querySelector('[data-net="native"]');
    if(nat&&mobile&&typeof navigator.share==="function"){
      nat.hidden=false;
      nat.addEventListener("click",function(){navigator.share({title:title,url:url}).catch(function(){});});
    }
  });
})();
