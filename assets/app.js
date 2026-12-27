(function(){
 var saved=null;try{saved=localStorage.getItem("layoutlab-theme");}catch(e){}
 document.documentElement.setAttribute("data-theme",saved||"dark");
 document.addEventListener("DOMContentLoaded",function(){
  var t=document.getElementById("theme-toggle");
  if(t)t.onclick=function(){var cur=document.documentElement.getAttribute("data-theme")==="light"?"dark":"light";
   document.documentElement.setAttribute("data-theme",cur);try{localStorage.setItem("layoutlab-theme",cur);}catch(e){}};
  var b=document.getElementById("burger"),n=document.getElementById("main-nav");
  if(b&&n)b.onclick=function(){n.classList.toggle("open");};
  var s=document.getElementById("site-search");
  if(s)s.addEventListener("input",function(){var q=s.value.toLowerCase();
   document.querySelectorAll("[data-search]").forEach(function(el){
    el.style.display=el.getAttribute("data-search").toLowerCase().indexOf(q)>-1?"":"none";});});
  var cl=document.getElementById("copy-link");
  if(cl)cl.onclick=function(){if(navigator.clipboard)navigator.clipboard.writeText(location.href);
   var o=cl.textContent;cl.textContent="Link copied ✓";setTimeout(function(){cl.textContent=o;},1600);};
  if("IntersectionObserver" in window){var io=new IntersectionObserver(function(es){
   es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target);}});},{threshold:.12});
   document.querySelectorAll(".reveal").forEach(function(el){io.observe(el);});}
  else document.querySelectorAll(".reveal").forEach(function(el){el.classList.add("in");});
 });
})();
