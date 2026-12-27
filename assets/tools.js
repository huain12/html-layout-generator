/* LayoutLab tools — pure generators + DOM binding */
(function(){
"use strict";
function esc(s){return String(s==null?"":s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");}
function num(v,d,min,max){var n=parseFloat(v);if(isNaN(n))n=d;if(min!=null&&n<min)n=min;if(max!=null&&n>max)n=max;return n;}
function safeUrl(u){u=String(u||"").trim();if(/^\s*javascript:/i.test(u)||/^\s*data:text\/html/i.test(u))return "";return u;}
function color(c,d){c=String(c||"").trim();return /^#[0-9a-f]{3,8}$/i.test(c)||/^[a-z]+$/i.test(c)?c:d;}

function generateCard(o){
 o=o||{};
 var title=esc(o.title||"Card Title"),desc=esc(o.desc||"Card description text goes here."),
 btn=esc(o.button||"Learn More"),img=safeUrl(o.image),
 w=num(o.width,320,160,900),h=num(o.height,0,0,900),pad=num(o.padding,24,0,80),
 rad=num(o.radius,16,0,60),bg=color(o.bg,"#ffffff"),tx=color(o.text,"#1a1a2e"),
 bd=color(o.border,"#e2e2ef"),shadow=o.shadow||"medium",hover=o.hover||"lift";
 var sh={none:"none",small:"0 2px 8px rgba(0,0,0,.08)",medium:"0 10px 30px rgba(0,0,0,.14)",large:"0 24px 60px rgba(0,0,0,.22)"}[shadow]||"0 10px 30px rgba(0,0,0,.14)";
 var hov=hover==="lift"?".ll-card:hover{transform:translateY(-6px);box-shadow:0 20px 44px rgba(0,0,0,.2)}":
  hover==="grow"?".ll-card:hover{transform:scale(1.03)}":
  hover==="glow"?".ll-card:hover{box-shadow:0 0 0 3px rgba(255,77,46,.45),0 16px 40px rgba(0,0,0,.18)}":"";
 var css=".ll-card{max-width:100%;width:"+w+"px;"+(h?"min-height:"+h+"px;":"")+"background:"+bg+";color:"+tx+
  ";border:1px solid "+bd+";border-radius:"+rad+"px;padding:"+pad+"px;box-shadow:"+sh+
  ";font-family:system-ui,sans-serif;transition:transform .3s ease,box-shadow .3s ease;box-sizing:border-box}\n"+
  ".ll-card img{width:100%;border-radius:"+Math.max(0,rad-6)+"px;display:block;margin-bottom:16px}\n"+
  ".ll-card h3{margin:0 0 10px;font-size:1.4rem}\n.ll-card p{margin:0 0 18px;line-height:1.6;opacity:.85}\n"+
  ".ll-card a{display:inline-block;background:#ff4d2e;color:#fff;text-decoration:none;padding:11px 22px;border-radius:10px;font-weight:600}\n"+hov;
 var html='<article class="ll-card">\n'+(img?'  <img src="'+esc(img)+'" alt="'+title+'">\n':"")+
  "  <h3>"+title+"</h3>\n  <p>"+desc+'</p>\n  <a href="#">'+btn+"</a>\n</article>";
 return {html:html,css:css,code:"<style>\n"+css+"\n</style>\n\n"+html};
}

function generateGrid(o){
 o=o||{};
 var cols=Math.round(num(o.cols,3,1,12)),rows=Math.round(num(o.rows,2,1,12)),
 cg=num(o.colGap,16,0,80),rg=num(o.rowGap,16,0,80),
 align=o.align||"stretch",justify=o.justify||"stretch",
 count=Math.round(num(o.items,cols*rows,1,60)),
 bg=color(o.bg,"#fff1ea"),bd=color(o.border,"#ffb59d"),pad=num(o.padding,20,0,80),
 tablet=Math.round(num(o.tablet,2,1,12)),mobile=Math.round(num(o.mobile,1,1,6));
 var css=".ll-grid{display:grid;grid-template-columns:repeat("+cols+",1fr);grid-template-rows:repeat("+rows+",auto);"+
  "column-gap:"+cg+"px;row-gap:"+rg+"px;align-items:"+align+";justify-items:"+justify+";font-family:system-ui,sans-serif}\n"+
  ".ll-grid>div{background:"+bg+";border:1px solid "+bd+";border-radius:12px;padding:"+pad+"px;text-align:center}\n"+
  "@media(max-width:900px){.ll-grid{grid-template-columns:repeat("+tablet+",1fr)}}\n"+
  "@media(max-width:560px){.ll-grid{grid-template-columns:repeat("+mobile+",1fr)}}";
 var items="";for(var i=1;i<=count;i++)items+="  <div>Item "+i+"</div>\n";
 var html='<div class="ll-grid">\n'+items+"</div>";
 return {html:html,css:css,code:"<style>\n"+css+"\n</style>\n\n"+html};
}

function generateFlex(o){
 o=o||{};
 var dir=o.direction||"row",jc=o.justify||"flex-start",ai=o.align||"stretch",
 wrap=o.wrap||"wrap",gap=num(o.gap,16,0,80),count=Math.round(num(o.items,4,1,40)),
 iw=num(o.itemWidth,160,40,600),ih=num(o.itemHeight,90,30,600),
 bg=color(o.bg,"#eef2ff"),bd=color(o.border,"#b9c6ff"),resp=o.responsive!==false;
 var css=".ll-flex{display:flex;flex-direction:"+dir+";justify-content:"+jc+";align-items:"+ai+
  ";flex-wrap:"+wrap+";gap:"+gap+"px;font-family:system-ui,sans-serif}\n"+
  ".ll-flex>div{flex:1 1 "+iw+"px;min-height:"+ih+"px;background:"+bg+";border:1px solid "+bd+
  ";border-radius:12px;padding:18px;text-align:center;box-sizing:border-box}"+
  (resp?"\n@media(max-width:560px){.ll-flex{flex-direction:column}.ll-flex>div{flex-basis:auto;width:100%}}":"");
 var items="";for(var i=1;i<=count;i++)items+="  <div>Item "+i+"</div>\n";
 var html='<div class="ll-flex">\n'+items+"</div>";
 return {html:html,css:css,code:"<style>\n"+css+"\n</style>\n\n"+html};
}

var api={generateCard:generateCard,generateGrid:generateGrid,generateFlex:generateFlex,esc:esc,safeUrl:safeUrl};
if(typeof module!=="undefined"&&module.exports){module.exports=api;return;}
window.LayoutLab=api;

/* DOM binding */
function $(id){return document.getElementById(id);}
function val(id){var e=$(id);return e?(e.type==="checkbox"?e.checked:e.value):"";}
function copyText(t,btn){function done(){if(btn){var o=btn.textContent;btn.textContent="Copied ✓";setTimeout(function(){btn.textContent=o;},1600);}}
 if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(t).then(done).catch(function(){fallback();});else fallback();
 function fallback(){var ta=document.createElement("textarea");ta.value=t;document.body.appendChild(ta);ta.select();try{document.execCommand("copy");}catch(e){}ta.remove();done();}}
function download(name,text){var b=new Blob([text],{type:"text/html"});var a=document.createElement("a");a.href=URL.createObjectURL(b);a.download=name;a.click();setTimeout(function(){URL.revokeObjectURL(a.href);},800);}

function bind(kind){
 var preview=$("preview"),out=$("output");if(!preview||!out)return;
 function read(){
  if(kind==="card")return generateCard({title:val("f-title"),desc:val("f-desc"),button:val("f-button"),image:val("f-image"),width:val("f-width"),height:val("f-height"),padding:val("f-padding"),radius:val("f-radius"),bg:val("f-bg"),text:val("f-text"),border:val("f-border"),shadow:val("f-shadow"),hover:val("f-hover")});
  if(kind==="grid")return generateGrid({cols:val("f-cols"),rows:val("f-rows"),colGap:val("f-colgap"),rowGap:val("f-rowgap"),align:val("f-align"),justify:val("f-justify"),items:val("f-items"),bg:val("f-bg"),border:val("f-border"),padding:val("f-padding"),tablet:val("f-tablet"),mobile:val("f-mobile")});
  return generateFlex({direction:val("f-direction"),justify:val("f-justify"),align:val("f-align"),wrap:val("f-wrap"),gap:val("f-gap"),items:val("f-items"),itemWidth:val("f-iwidth"),itemHeight:val("f-iheight"),bg:val("f-bg"),border:val("f-border"),responsive:val("f-responsive")});
 }
 function update(){var r=read();out.value=r.code;
  preview.innerHTML="<style>"+r.css+"</style>"+r.html;
  document.querySelectorAll("[data-out]").forEach(function(el){var t=$(el.getAttribute("data-out"));if(t)el.textContent=t.value;});}
 document.querySelectorAll(".tool-form input,.tool-form select,.tool-form textarea").forEach(function(el){
  el.addEventListener("input",update);el.addEventListener("change",update);});
 var c=$("btn-copy"),d=$("btn-download"),rs=$("btn-reset"),cl=$("btn-clear"),pr=$("btn-preset");
 if(c)c.onclick=function(){copyText(out.value,c);};
 if(d)d.onclick=function(){download(kind+"-layout.html","<!DOCTYPE html>\n<html lang=\"en\">\n<head>\n<meta charset=\"UTF-8\">\n<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\n<title>"+kind+" layout</title>\n</head>\n<body>\n"+out.value+"\n</body>\n</html>");};
 if(rs)rs.onclick=function(){document.querySelectorAll(".tool-form [data-default]").forEach(function(el){if(el.type==="checkbox")el.checked=el.getAttribute("data-default")==="1";else el.value=el.getAttribute("data-default");});update();};
 if(cl)cl.onclick=function(){document.querySelectorAll(".tool-form input[type=text],.tool-form textarea").forEach(function(el){el.value="";});update();};
 if(pr)pr.onclick=function(){var p=JSON.parse(pr.getAttribute("data-preset")||"{}");
  Object.keys(p).forEach(function(id){var el=$(id);if(el)el.value=p[id];});update();};
 update();
}
document.addEventListener("DOMContentLoaded",function(){
 var k=document.body.getAttribute("data-tool");if(k)bind(k);
});
})();
