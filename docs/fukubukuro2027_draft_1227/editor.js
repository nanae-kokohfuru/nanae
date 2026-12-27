/* 福袋LP 確認用の「さわって直す」モード（?edit=1 のときだけ読み込む）
   写真そのものには手を加えない。位置・大きさ・字間・行間・太さ・色・文字だけを記録する。 */
(function(){
  var KEY='fk2027-edits-v1';
  var store={};try{store=JSON.parse(localStorage.getItem(KEY)||'{}')}catch(e){}
  var sel=null,editing=false;

  function path(el){var p=[];while(el&&el!==document.body){var i=1,s=el;while((s=s.previousElementSibling))i++;p.unshift(el.tagName.toLowerCase()+':nth-child('+i+')');el=el.parentElement}return 'body>'+p.join('>')}
  function rec(el){var k=path(el);return store[k]||(store[k]={})}
  function save(){localStorage.setItem(KEY,JSON.stringify(store))}
  function apply(el,r){
    el.style.zoom=r.zoom||'';
    el.style.translate=(r.x||r.y)?((r.x||0)+'px '+(r.y||0)+'px'):'';
    el.style.letterSpacing=r.ls!=null?r.ls+'em':'';
    el.style.lineHeight=r.lh!=null?String(r.lh):'';
    el.style.fontWeight=r.fw||'';
    el.style.color=r.color||'';
    el.style.display=r.hide?'none':'';
    if(r.html!=null&&el.innerHTML!==r.html)el.innerHTML=r.html;
  }
  function applyAll(){Object.keys(store).forEach(function(k){var el=document.querySelector(k);if(el)apply(el,store[k])})}

  var css=document.createElement('style');
  css.textContent='.fade{opacity:1!important;transform:none!important}.sticky{display:none!important}'+
  '.ed-sel{outline:2px dashed #e0457b!important;outline-offset:2px;touch-action:none;cursor:move}#edh{position:fixed;z-index:99998;width:24px;height:24px;background:#e0457b;border:2px solid #fff;border-radius:4px;display:none;touch-action:none;cursor:nwse-resize;box-shadow:0 1px 4px rgba(0,0,0,.3)}'+
  '#ed{position:fixed;left:0;right:0;bottom:0;z-index:99999;background:rgba(255,255,255,.97);border-top:2px solid #e0457b;font:13px/1.3 sans-serif;color:#333;padding:6px 6px calc(6px + env(safe-area-inset-bottom));box-shadow:0 -4px 16px rgba(0,0,0,.15)}'+
  '#ed .r{display:flex;flex-wrap:wrap;gap:4px;margin:3px 0}#ed button{flex:1 0 auto;min-width:44px;padding:9px 6px;border:1px solid #ccc;border-radius:6px;background:#fff;font-size:13px;color:#333}'+
  '#ed button.on{background:#e0457b;color:#fff;border-color:#e0457b}#ed .t{font-size:11px;color:#888;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}'+
  '#ed .c{width:30px;min-width:30px;flex:0 0 30px;height:30px;padding:0}#ed.min .r{display:none}#ed.min .r.top{display:flex}'+
  '#edout{position:fixed;inset:10% 4%;z-index:100000;background:#fff;border:2px solid #e0457b;border-radius:8px;padding:10px;display:none;flex-direction:column;gap:8px}#edout textarea{flex:1;font-size:11px}';
  document.head.appendChild(css);

  var P=document.createElement('div');P.id='ed';
  P.innerHTML='<div class="r top"><button data-a="min">▼ たたむ</button><button data-a="parent">ひとつ外側</button><button data-a="text">文字を直す</button><button data-a="out">できた（コピー）</button></div>'+
  '<div class="t" id="edt">直したい所をタップ → もう一度押したまま動かすと移動　右下のピンクの四角で大きさ</div>'+
  '<div class="r"><button data-a="up">上へ</button><button data-a="down">下へ</button><button data-a="left">左へ</button><button data-a="right">右へ</button></div>'+
  '<div class="r"><button data-a="big">大きく</button><button data-a="small">小さく</button><button data-a="lsp">字間 広</button><button data-a="lsm">字間 狭</button><button data-a="lhp">行間 広</button><button data-a="lhm">行間 狭</button></div>'+
  '<div class="r"><button data-a="bold">太さ</button><button class="c" data-c="#ffffff" style="background:#fff"></button><button class="c" data-c="#7a5a2c" style="background:#7a5a2c"></button><button class="c" data-c="#a07c3a" style="background:#a07c3a"></button><button class="c" data-c="#c25a3f" style="background:#c25a3f"></button><button class="c" data-c="#3a322b" style="background:#3a322b"></button><button data-a="hide">隠す</button><button data-a="reset">この所を元に</button><button data-a="all">全部元に</button></div>';
  document.body.appendChild(P);
  var O=document.createElement('div');O.id='edout';O.innerHTML='<b style="font:bold 15px sans-serif">このまま全部コピーして　チャットに貼ってください</b><textarea id="edta" readonly></textarea><div class="r" style="display:flex;gap:6px"><button id="edcp" style="flex:1;padding:10px">コピーする</button><button id="edcl" style="flex:1;padding:10px">閉じる</button></div>';
  document.body.appendChild(O);
  var T=document.getElementById('edt');

  function choose(el){if(sel)sel.classList.remove('ed-sel');sel=el;if(!el){T.textContent='直したい所をタップしてください';return}el.classList.add('ed-sel');setTimeout(place,0);var t=(el.innerText||el.getAttribute('alt')||el.tagName).replace(/\s+/g,' ').trim();T.textContent='選択中：'+(t.slice(0,40)||el.tagName)}
  function stopEdit(){if(editing&&sel){sel.contentEditable='false';var r=rec(sel);r.html=sel.innerHTML;save();}editing=false;P.querySelector('[data-a=text]').classList.remove('on')}

  /* ドラッグで自由に動かす（選んである所を押したまま動かす）／右下の四角で大きさ */
  var H=document.createElement('div');H.id='edh';H.title='大きさ';document.body.appendChild(H);
  var drag=null,moved=false;
  function scaleOf(el){var w=el.offsetWidth||1;return (el.getBoundingClientRect().width/w)||1}
  function place(){if(!sel||editing||sel.style.display==='none'){H.style.display='none';return}var b=sel.getBoundingClientRect();H.style.display='block';H.style.left=(b.right-12)+'px';H.style.top=(b.bottom-12)+'px'}
  addEventListener('scroll',place,{passive:true});addEventListener('resize',place);
  document.addEventListener('pointerdown',function(e){
    if(P.contains(e.target)||O.contains(e.target))return;
    if(e.target===H){var r=rec(sel);drag={mode:'size',sx:e.clientX,sy:e.clientY,z:r.zoom||1,w:sel.getBoundingClientRect().width};e.preventDefault();H.setPointerCapture(e.pointerId);return}
    if(!sel||editing||!sel.contains(e.target))return;
    var r2=rec(sel);drag={mode:'move',sx:e.clientX,sy:e.clientY,x:r2.x||0,y:r2.y||0,k:scaleOf(sel.parentElement||sel)/ (r2.zoom||1) || 1};moved=false;e.preventDefault();
  },true);
  document.addEventListener('pointermove',function(e){
    if(!drag||!sel)return;var r=rec(sel),dx=e.clientX-drag.sx,dy=e.clientY-drag.sy;
    if(drag.mode==='move'){if(Math.abs(dx)+Math.abs(dy)>3)moved=true;var k=scaleOf(sel)/(r.zoom||1)||1;r.x=Math.round(drag.x+dx/k);r.y=Math.round(drag.y+dy/k)}
    else{moved=true;r.zoom=Math.max(.3,+(drag.z*(drag.w+dx)/drag.w).toFixed(2))}
    apply(sel,r);place();e.preventDefault();
  },{passive:false});
  document.addEventListener('pointerup',function(){if(drag){drag=null;save();place()}});
  document.addEventListener('click',function(e){
    if(P.contains(e.target)||O.contains(e.target))return;
    if(editing&&sel&&sel.contains(e.target))return;
    e.preventDefault();e.stopPropagation();
    if(moved){moved=false;return}
    stopEdit();
    var el=e.target;if(el.tagName==='IMG'&&el.parentElement)el=el.parentElement;choose(el);
  },true);

  P.addEventListener('click',function(e){
    var b=e.target.closest('button');if(!b)return;var a=b.getAttribute('data-a'),c=b.getAttribute('data-c');
    if(a==='min'){P.classList.toggle('min');b.textContent=P.classList.contains('min')?'▲ ひらく':'▼ たたむ';return}
    if(a==='out'){stopEdit();var out={v:1,w:innerWidth,edits:store};document.getElementById('edta').value='【福袋LP 修正データ】\n'+JSON.stringify(out);O.style.display='flex';return}
    if(a==='all'){if(confirm('全部元に戻しますか？')){store={};save();location.reload()}return}
    if(!sel){T.textContent='先に　直したい所をタップしてください';return}
    if(a==='parent'){stopEdit();if(sel.parentElement&&sel.parentElement!==document.body)choose(sel.parentElement);return}
    if(a==='text'){if(editing){stopEdit()}else{editing=true;sel.contentEditable='true';sel.focus();b.classList.add('on')}return}
    var r=rec(sel),st=4;
    if(a==='up')r.y=(r.y||0)-st;if(a==='down')r.y=(r.y||0)+st;if(a==='left')r.x=(r.x||0)-st;if(a==='right')r.x=(r.x||0)+st;
    if(a==='big')r.zoom=+((r.zoom||1)+.05).toFixed(2);if(a==='small')r.zoom=+((r.zoom||1)-.05).toFixed(2);
    var cs=getComputedStyle(sel),fs=parseFloat(cs.fontSize)||16;
    if(a==='lsp'||a==='lsm'){var cur=r.ls!=null?r.ls:((parseFloat(cs.letterSpacing)||0)/fs);r.ls=+(cur+(a==='lsp'?.02:-.02)).toFixed(3)}
    if(a==='lhp'||a==='lhm'){var lh=r.lh!=null?r.lh:((parseFloat(cs.lineHeight)||fs*1.6)/fs);r.lh=+(lh+(a==='lhp'?.1:-.1)).toFixed(2)}
    if(a==='bold'){var w=r.fw||+cs.fontWeight;var seq=[400,500,700,800];r.fw=seq[(seq.indexOf(+w)+1)%seq.length]||700}
    if(c)r.color=c;
    if(a==='hide')r.hide=!r.hide;
    if(a==='reset'){delete store[path(sel)];apply(sel,{});save();choose(sel);return}
    apply(sel,r);save();place();
  });
  document.getElementById('edcp').onclick=function(){var t=document.getElementById('edta');t.select();try{navigator.clipboard.writeText(t.value)}catch(e){document.execCommand('copy')}this.textContent='コピーしました'};
  document.getElementById('edcl').onclick=function(){O.style.display='none'};
  if(document.readyState==='complete')applyAll();else addEventListener('load',applyAll);
})();
