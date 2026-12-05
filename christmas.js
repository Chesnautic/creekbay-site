/* ===== CHRISTMAS LAYER (Dec 2026): lights under the top bar, light snowfall, a Christmas link in the menu.
   Remove the christmas.js script tag from a page to turn it off there. */
(function(){
  if(window.__xm)return;window.__xm=1;
  var RM=matchMedia("(prefers-reduced-motion: reduce)").matches;
  var seed=1225;function rnd(){return (seed=seed*16807%2147483647)/2147483647}
  function ready(fn){document.readyState==="loading"?document.addEventListener("DOMContentLoaded",fn):fn()}
  ready(function(){
    var noLights=document.documentElement.hasAttribute("data-xm-nolights");
    /* menu link to the Christmas page */
    var menu=document.querySelector(".nav-links");
    if(menu&&!/christmas/.test(location.pathname)){var a=document.createElement("a");a.href="christmas.html";a.textContent="Christmas";a.className="xm-link";menu.insertBefore(a,menu.firstChild)}
    /* lights */
    if(!noLights&&document.querySelector("header")){
      var box=document.createElement("div");box.id="xm-lights";box.setAttribute("aria-hidden","true");document.body.appendChild(box);
      var draw=function(){var W=box.clientWidth,span=W<600?80:120,n=Math.ceil(W/span),d="M0 2",b="";
        for(var i=0;i<n;i++){var x0=i*span,x1=x0+span,mx=x0+span/2;d+=" Q"+mx+" 22 "+x1+" 2";
          [.3,.7].forEach(function(t){var x=(1-t)*(1-t)*x0+2*(1-t)*t*mx+t*t*x1,y=(1-t)*(1-t)*2+2*(1-t)*t*22+t*t*2;
            b+='<g class="b" style="--t:'+(1.6+rnd()*2).toFixed(2)+'s;--o:'+(-rnd()*3).toFixed(2)+'s"><circle cx="'+x+'" cy="'+(y+9)+'" r="13" fill="url(#xmh)"/><rect x="'+(x-2)+'" y="'+(y-1)+'" width="4" height="4" fill="#4a4a40"/><ellipse cx="'+x+'" cy="'+(y+9)+'" rx="3.4" ry="6" fill="#ffd38a"/></g>'})}
        box.innerHTML='<svg><defs><radialGradient id="xmh"><stop offset="0" stop-color="#ffd38a" stop-opacity=".45"/><stop offset="1" stop-color="#ffd38a" stop-opacity="0"/></radialGradient></defs><path class="w" d="'+d+'"/>'+b+'</svg>'};
      draw();var rt;addEventListener("resize",function(){clearTimeout(rt);rt=setTimeout(draw,150)});
    }
    /* snow */
    if(RM||document.documentElement.hasAttribute("data-xm-nosnow"))return;
    var cv=document.createElement("canvas");cv.id="xm-snow";cv.setAttribute("aria-hidden","true");document.body.appendChild(cv);
    var ctx=cv.getContext("2d"),W,H,F=[],on=true;
    function size(){var dp=Math.min(2,devicePixelRatio||1);W=innerWidth;H=innerHeight;cv.width=W*dp;cv.height=H*dp;ctx.setTransform(dp,0,0,dp,0,0)}
    size();addEventListener("resize",size);
    for(var i=0;i<(W<600?45:90);i++)F.push({x:rnd()*W,y:rnd()*H,z:rnd(),p:rnd()*6});
    document.addEventListener("visibilitychange",function(){on=!document.hidden;if(on)requestAnimationFrame(fr)});
    function fr(){if(!on)return;ctx.clearRect(0,0,W,H);ctx.fillStyle="#fff";
      for(var i=0;i<F.length;i++){var f=F[i];f.p+=.015;f.y+=.25+f.z*.8;f.x+=Math.sin(f.p)*.3;if(f.y>H+4){f.y=-4;f.x=rnd()*W}
        ctx.globalAlpha=.18+f.z*.45;ctx.beginPath();ctx.arc(f.x,f.y,.6+f.z*1.6,0,6.283);ctx.fill()}
      requestAnimationFrame(fr)}
    requestAnimationFrame(fr);
  });
})();
