/* 金の箱の演出（確認用）  ?fx=1 天から降りてくる御札箱 ／ ?fx=3 打ち出の小槌のひと振り ／ ?fx=0 なし
   札の揺れが止まってから一度だけ。写真の顔にはかからない範囲（箱のまわり）だけで動く。 */
(function(){
  var mode=(new URLSearchParams(location.search)).get('fx')||'1';
  if(mode==='0')return;
  var box=document.querySelector('.fv__badge');if(!box)return;
  if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  var css=document.createElement('style');
  css.textContent=
  '.fx-wait{opacity:0}'+
  '.fx-drop{animation:fxDrop 1.5s cubic-bezier(.22,.8,.3,1) both}'+
  '@keyframes fxDrop{0%{opacity:0;translate:0 -56px;filter:brightness(1.25)}55%{opacity:1;translate:0 5px}75%{translate:0 -2px}100%{opacity:1;translate:0 0;filter:none}}'+
  '.fx-sheen{position:absolute;inset:0;overflow:hidden;pointer-events:none;z-index:3}'+
  '.fx-sheen::after{content:"";position:absolute;top:-20%;bottom:-20%;width:38%;left:-50%;background:linear-gradient(100deg,transparent 0%,rgba(255,250,225,.0) 20%,rgba(255,250,225,.85) 50%,rgba(255,250,225,0) 80%,transparent 100%);transform:skewX(-18deg);animation:fxSheen 1.1s .15s ease-in-out both}'+
  '@keyframes fxSheen{to{left:120%}}'+
  '.fx-p{position:absolute;pointer-events:none;z-index:4;border-radius:50%;background:radial-gradient(circle,#fffbe6 0%,#f3dc96 45%,rgba(214,176,92,0) 70%)}'+
  '.fx-p.s{background:none;border-radius:0}.fx-p.s::before,.fx-p.s::after{content:"";position:absolute;left:50%;top:50%;background:#fff6d2;border-radius:2px;box-shadow:0 0 6px #f6e3a8}'+
  '.fx-p.s::before{width:2px;height:100%;margin:-50% 0 0 -1px}.fx-p.s::after{height:2px;width:100%;margin:-1px 0 0 -50%}'+
  '.fx-petal{position:absolute;pointer-events:none;z-index:4;fill:#d98b8b}'+
  '.fx-glow{animation:fxGlow 1.6s ease-out both}'+
  '@keyframes fxGlow{0%{text-shadow:none}35%{text-shadow:0 0 8px #fff6d2,0 0 18px rgba(255,236,170,.95),0 0 32px rgba(232,196,110,.8)}100%{text-shadow:none}}'+
  '.fx-mallet{position:absolute;z-index:5;width:70px;height:70px;filter:drop-shadow(0 2px 3px rgba(80,58,40,.35));pointer-events:none;transform-origin:80% 85%;animation:fxMallet 1.2s ease-in-out both}'+
  '@keyframes fxMallet{0%{opacity:0;transform:rotate(30deg) translateY(-10px)}25%{opacity:1;transform:rotate(30deg)}55%{transform:rotate(-28deg)}62%{transform:rotate(-22deg)}80%{opacity:1;transform:rotate(-24deg)}100%{opacity:0;transform:rotate(-24deg)}}';
  document.head.appendChild(css);

  var host=box.parentElement; // .fv（はみ出しを切る）
  function rect(){var b=box.getBoundingClientRect(),h=host.getBoundingClientRect();var z=parseFloat(getComputedStyle(host).zoom)||1;return {x:(b.left-h.left)/z,y:(b.top-h.top)/z,w:b.width/z,h:b.height/z}}
  function particle(x,y,dx,dy,size,dur,delay,star){
    var p=document.createElement('span');p.className='fx-p'+(star?' s':'');
    p.style.cssText='left:'+x+'px;top:'+y+'px;width:'+size+'px;height:'+size+'px';
    host.appendChild(p);
    p.animate([{opacity:0,transform:'translate(0,0) scale(.6)'},{opacity:1,offset:.2},{opacity:0,transform:'translate('+dx+'px,'+dy+'px) scale(1)'}],{duration:dur,delay:delay,easing:'cubic-bezier(.3,.6,.4,1)',fill:'both'}).onfinish=function(){p.remove()};
  }
  function petal(x,y,dx,dy,dur,delay){
    var s=document.createElementNS('http://www.w3.org/2000/svg','svg');s.setAttribute('class','fx-petal');s.setAttribute('width','15');s.setAttribute('height','15');
    s.innerHTML='<use href="#ume"/>';s.style.left=x+'px';s.style.top=y+'px';host.appendChild(s);
    s.animate([{opacity:0,transform:'translate(0,0) rotate(0)'},{opacity:.95,offset:.2},{opacity:0,transform:'translate('+dx+'px,'+dy+'px) rotate('+(dx>0?160:-160)+'deg)'}],{duration:dur,delay:delay,easing:'ease-out',fill:'both'}).onfinish=function(){s.remove()};
  }
  function addSheen(){if(getComputedStyle(box).position==='static')box.style.position='relative';var s=document.createElement('span');s.className='fx-sheen';box.appendChild(s);setTimeout(function(){s.remove()},1500)}

  function run1(){
    box.classList.remove('fx-wait');box.classList.add('fx-drop');
    setTimeout(function(){var r=rect();
      for(var i=0;i<36;i++){var x=r.x+Math.random()*r.w,y=r.y-50+Math.random()*40;particle(x,y,(Math.random()-.5)*24,50+Math.random()*70,5+Math.random()*6,1300+Math.random()*900,Math.random()*500,i%4===0)}
      addSheen();
    },820);
  }
  function run3(){
    box.classList.remove('fx-wait');
    var r=rect();
    var m=document.createElementNS('http://www.w3.org/2000/svg','svg');m.setAttribute('class','fx-mallet');m.setAttribute('viewBox','0 0 64 64');
    m.innerHTML='<defs><linearGradient id="fxg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f6e3a8"/><stop offset=".5" stop-color="#c9a45c"/><stop offset="1" stop-color="#8a6a3a"/></linearGradient></defs>'+
      '<rect x="31" y="30" width="6" height="30" rx="3" fill="#8a5a3a" transform="rotate(-40 34 45)"/>'+
      '<rect x="8" y="8" width="38" height="24" rx="9" fill="url(#fxg)" stroke="#8a6a3a" stroke-width="1.2" transform="rotate(-40 27 20)"/>'+
      '<circle cx="27" cy="20" r="4" fill="#c25a3f" transform="rotate(-40 27 20)"/>';
    m.style.left=(r.x+r.w-50)+'px';m.style.top=(r.y-62)+'px';host.appendChild(m);
    setTimeout(function(){m.remove()},1300);
    setTimeout(function(){var r=rect();var cx=r.x+r.w-18,cy=r.y-6;
      for(var i=0;i<28;i++){var a=Math.PI*(1.05+Math.random()*.9);particle(cx,cy,Math.cos(a)*(40+Math.random()*90),10+Math.random()*70,5+Math.random()*6,1200+Math.random()*700,Math.random()*200,i%3===0)}
      for(var j=0;j<10;j++){petal(cx-10,cy,-(30+Math.random()*140),20+Math.random()*60,1500+Math.random()*700,Math.random()*250)}
      var t=box.querySelector('.fvb__l');if(t){t.classList.add('fx-glow')}
      addSheen();
    },620);
  }
  box.classList.add('fx-wait');
  function start(){var go=function(){mode==='3'?run3():run1()};
    if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){if(es[0].isIntersecting){io.disconnect();go()}},{threshold:.6});io.observe(box)}else go()}
  setTimeout(start,3300); // 札が止まってから
})();
/* 表紙：上の反転写真を、写真の上端にぴったり合わせる（継ぎ目なし） */
(function(){function al(){var bl=document.querySelector('.fv__blur'),bg=document.querySelector('.fv__bg');if(!bl||!bg||!document.documentElement.classList.contains('top-mirror'))return;var par=bl.offsetParent;if(!par)return;var pr=par.getBoundingClientRect(),gr=bg.getBoundingClientRect(),h=bl.getBoundingClientRect().height;if(!h)return;var z=pr.width/(par.offsetWidth||pr.width)||1;bl.style.setProperty('top',((gr.top-pr.top)/z-h/z+1)+'px','important')}
addEventListener('load',al);addEventListener('resize',al);document.addEventListener('DOMContentLoaded',al);setTimeout(al,800);setTimeout(al,2500)})();
