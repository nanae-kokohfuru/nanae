/* 福袋LP 確認用の「さわって直す」モード（?edit=1 のときだけ読み込む）
   写真そのものには手を加えない。位置・大きさ・字間・行間・太さ・色・文字だけを記録する。 */
(function(){
  var EDIT=!!(new URLSearchParams(location.search)).get('edit');
  var KEY='fk2027-edits-v1';
  var store={};try{store=JSON.parse(localStorage.getItem(KEY)||'{}')}catch(e){}
  var sel=null,editing=false;
  var GAL=[["auth-balloon.jpg","img/auth-balloon.jpg"],["auth-bonen.jpg","img/auth-bonen.jpg"],["auth-cafe.jpg","img/auth-cafe.jpg"],["auth-cafe2.jpg","img/auth-cafe2.jpg"],["auth-cup.jpg","img/auth-cup.jpg"],["auth-cup2.jpg","img/auth-cup2.jpg"],["auth-hall.jpg","img/auth-hall.jpg"],["auth-heart.jpg","img/auth-heart.jpg"],["auth-hotel.jpg","img/auth-hotel.jpg"],["auth-ok.jpg","img/auth-ok.jpg"],["auth-pom.jpg","img/auth-pom.jpg"],["auth-rank.jpg","img/auth-rank.jpg"],["auth-sign1.jpg","img/auth-sign1.jpg"],["auth-sign2.jpg","img/auth-sign2.jpg"],["band-bench.jpg","img/band-bench.jpg"],["band-door.jpg","img/band-door.jpg"],["band-house.jpg","img/band-house.jpg"],["band-living.jpg","img/band-living.jpg"],["cats.jpg","img/cats.jpg"],["cn-couple.jpg","img/cn-couple.jpg"],["cn-deck.jpg","img/cn-deck.jpg"],["cn-front.jpg","img/cn-front.jpg"],["cn-night.jpg","img/cn-night.jpg"],["cn-studio.jpg","img/cn-studio.jpg"],["cn-xmas.jpg","img/cn-xmas.jpg"],["compass-1.jpg","img/compass-1.jpg"],["compass-2.jpg","img/compass-2.jpg"],["compass-3.jpg","img/compass-3.jpg"],["compass-cover.jpg","img/compass-cover.jpg"],["couple-mic.jpg","img/couple-mic.jpg"],["door.jpg","img/door.jpg"],["event.jpg","img/event.jpg"],["for-couple.jpg","img/for-couple.jpg"],["frames-goodok.jpg","img/frames-goodok.jpg"],["fv-couple.jpg","img/fv-couple.jpg"],["fv-couple2.jpg","img/fv-couple2.jpg"],["fv-garden.jpg","img/fv-garden.jpg"],["fv-wide.jpg","img/fv-wide.jpg"],["gal-branch.jpg","img/gal-branch.jpg"],["gal-group.jpg","img/gal-group.jpg"],["gal-kitchen.jpg","img/gal-kitchen.jpg"],["gal-tea.jpg","img/gal-tea.jpg"],["gal-walk.jpg","img/gal-walk.jpg"],["goodok.jpg","img/goodok.jpg"],["home-cats-tee.jpg","img/home-cats-tee.jpg"],["home-deck-tee.jpg","img/home-deck-tee.jpg"],["home-garden.jpg","img/home-garden.jpg"],["home-laptop.jpg","img/home-laptop.jpg"],["home-leaves.jpg","img/home-leaves.jpg"],["home-sofa.jpg","img/home-sofa.jpg"],["house.jpg","img/house.jpg"],["ig-follow.jpg","img/ig-follow.jpg"],["ig-grid1.jpg","img/ig-grid1.jpg"],["ig-grid2.jpg","img/ig-grid2.jpg"],["ig-profile.jpg","img/ig-profile.jpg"],["item-coat.jpg","img/item-coat.jpg"],["item-goodok.jpg","img/item-goodok.jpg"],["item-stage.jpg","img/item-stage.jpg"],["kabe-kane.jpg","img/kabe-kane.jpg"],["kabe-muri.jpg","img/kabe-muri.jpg"],["kabe-takashi.jpg","img/kabe-takashi.jpg"],["letter.jpg","img/letter.jpg"],["nanae-star.jpg","img/nanae-star.jpg"],["nyan-hug.jpg","img/nyan-hug.jpg"],["nyan-on.jpg","img/nyan-on.jpg"],["prof-nanae.jpg","img/prof-nanae.jpg"],["profile.jpg","img/profile.jpg"],["scene-game.jpg","img/scene-game.jpg"],["sns.jpg","img/sns.jpg"],["sofa-white.jpg","img/sofa-white.jpg"],["stage-speak.jpg","img/stage-speak.jpg"],["story-build.jpg","img/story-build.jpg"],["story-hospital.jpg","img/story-hospital.jpg"],["story-now.jpg","img/story-now.jpg"],["story-shave.jpg","img/story-shave.jpg"],["tee-flat.png","img/tee-flat.png"],["tee-laptop.png","img/tee-laptop.png"],["tee-santa1.jpg","img/tee-santa1.jpg"],["tee-santa2.jpg","img/tee-santa2.jpg"],["tee.jpg","img/tee.jpg"],["why-couple.jpg","img/why-couple.jpg"]];var GU={};GAL.forEach(function(g){GU[g[0]]=g[1]});


  var DB=null,UP={};
  function db(cb){if(DB)return cb(DB);var q=indexedDB.open('fk2027-photos',1);q.onupgradeneeded=function(){q.result.createObjectStore('p')};q.onsuccess=function(){DB=q.result;cb(DB)};q.onerror=function(){cb(null)}}
  function putPhoto(name,blob,cb){db(function(d){if(!d)return cb&&cb();var t=d.transaction('p','readwrite');t.objectStore('p').put(blob,name);t.oncomplete=function(){cb&&cb()};t.onerror=function(){cb&&cb()}})}
  function loadPhotos(cb){db(function(d){if(!d)return cb();var t=d.transaction('p','readonly'),st=t.objectStore('p'),c=st.openCursor();c.onsuccess=function(){var k=c.result;if(k){UP[k.key]=URL.createObjectURL(k.value);GU['up:'+k.key]=UP[k.key];k.continue()}else cb()}})}
  function path(el){var p=[];while(el&&el!==document.body){var i=1,s=el;while((s=s.previousElementSibling))i++;p.unshift(el.tagName.toLowerCase()+':nth-child('+i+')');el=el.parentElement}return 'body>'+p.join('>')}
  function rec(el){var k=path(el);return store[k]||(store[k]={})}
  function save(){localStorage.setItem(KEY,JSON.stringify(store))}
  function apply(el,r){
    el.style.zoom=r.zoom||'';
    var cs0=getComputedStyle(el);
    if(el.dataset.edMb==null)el.dataset.edMb=parseFloat(cs0.marginBottom)||0;
    el.style.translate=(r.x||r.y)?((r.x||0)+'px '+(r.y||0)+'px'):'';
    if((r.x||r.y)&&/^inline$/.test(cs0.display))el.style.display='inline-block';
    if(r.x||r.y){var a=el.parentElement;while(a&&a!==document.body){if(!a.classList.contains('fv')&&getComputedStyle(a).overflow!=='visible')a.style.setProperty('overflow','visible','important');a=a.parentElement}}
    if(r.bg!=null){if(r.bg)el.style.setProperty('background',r.bg,'important');else el.style.setProperty('background','none','important')}else el.style.removeProperty('background');
    if(r.mb)el.style.setProperty('margin-bottom',(+el.dataset.edMb+r.mb)+'px','important');else el.style.removeProperty('margin-bottom');
    el.style.letterSpacing=r.ls!=null?r.ls+'em':'';
    el.style.lineHeight=r.lh!=null?String(r.lh):'';
    el.style.fontWeight=r.fw||'';
    el.style.color=r.color||'';
    if(r.hide)el.style.setProperty('display','none','important');else if(el.style.getPropertyValue('display')==='none')el.style.removeProperty('display');
    if(r.html!=null&&el.innerHTML!==r.html)el.innerHTML=r.html;
    if(r.src){var im=el.tagName==='IMG'?el:el.querySelector('img');if(im&&GU[r.src]){im.removeAttribute('srcset');im.src=GU[r.src];im.loading='eager'}}
  }
  function applyAll(){Object.keys(store).forEach(function(k){var el=document.querySelector(k);if(el)apply(el,store[k])})}
  if(!EDIT){var go=function(){loadPhotos(applyAll)};if(document.readyState==='complete')go();else addEventListener('load',go);return}

  var css=document.createElement('style');
  css.textContent='.fade{opacity:1!important;transform:none!important}.sticky{display:none!important}'+
  '.ed-sel{outline:2px dashed #e0457b!important;outline-offset:2px;touch-action:none;cursor:move}#edh{position:fixed;z-index:99998;width:24px;height:24px;background:#e0457b;border:2px solid #fff;border-radius:4px;display:none;touch-action:none;cursor:nwse-resize;box-shadow:0 1px 4px rgba(0,0,0,.3)}'+
  '#ed{position:fixed;left:0;right:0;bottom:0;z-index:99999;background:rgba(255,255,255,.97);border-top:2px solid #e0457b;font:13px/1.3 sans-serif;color:#333;padding:6px 6px calc(6px + env(safe-area-inset-bottom));box-shadow:0 -4px 16px rgba(0,0,0,.15)}'+
  '#ed .r{display:flex;flex-wrap:wrap;gap:4px;margin:3px 0}#ed button{flex:1 0 auto;min-width:44px;padding:9px 6px;border:1px solid #ccc;border-radius:6px;background:#fff;font-size:13px;color:#333}'+
  '#ed button.on{background:#e0457b;color:#fff;border-color:#e0457b}#ed .t{font-size:11px;color:#888;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}'+
  '#ed .c{width:30px;min-width:30px;flex:0 0 30px;height:30px;padding:0}#ed.min .r{display:none}#ed.min .r.top{display:flex}'+
  '#edout{position:fixed;inset:10% 4%;z-index:100000;background:#fff;border:2px solid #e0457b;border-radius:8px;padding:10px;display:none;flex-direction:column;gap:8px}#edout textarea{flex:1;font-size:11px}'+'#edgal{position:fixed;inset:4% 3%;z-index:100001;background:#fff;border:2px solid #e0457b;border-radius:8px;padding:10px;display:none;flex-direction:column;gap:8px}#edgg{flex:1;overflow:auto;display:grid;grid-template-columns:repeat(3,1fr);gap:6px}#edgg figure{margin:0;cursor:pointer}#edgg img{width:100%;aspect-ratio:1;object-fit:contain;background:#f3f0ea;display:block}#edgg figcaption{font:10px sans-serif;color:#666;word-break:break-all}';
  document.head.appendChild(css);

  var P=document.createElement('div');P.id='ed';
  P.innerHTML='<div class="r top"><button data-a="min">▼ たたむ</button><button data-a="parent">ひとつ外側</button><button data-a="text">文字を直す</button><button data-a="photo">写真を替える</button><button data-a="out">できた（コピー）</button></div>'+
  '<div class="t" id="edt">直したい所をタップ → 押したまま動かすと自由に移動　右下のピンクの四角で大きさ</div>'+
  '<div class="r"><button data-a="up">上へ</button><button data-a="down">下へ</button><button data-a="left">左へ</button><button data-a="right">右へ</button><button data-a="mbp">下の余白 広</button><button data-a="mbm">下の余白 狭</button></div>'+
  '<div class="r"><button data-a="big">大きく</button><button data-a="small">小さく</button><button data-a="lsp">字間 広</button><button data-a="lsm">字間 狭</button><button data-a="lhp">行間 広</button><button data-a="lhm">行間 狭</button></div>'+
  '<div class="r"><button data-a="bold">太さ</button><button class="c" data-c="#ffffff" style="background:#fff"></button><button class="c" data-c="#7a5a2c" style="background:#7a5a2c"></button><button class="c" data-c="#a07c3a" style="background:#a07c3a"></button><button class="c" data-c="#c25a3f" style="background:#c25a3f"></button><button class="c" data-c="#3a322b" style="background:#3a322b"></button><button data-a="split">1行ずつ分ける</button><button data-a="hide">隠す</button></div><div class="r"><span style="font-size:12px;align-self:center">背景</span><button class="c" data-bg="#ffffff" style="background:#fff"></button><button class="c" data-bg="#fbf7ee" style="background:#fbf7ee"></button><button class="c" data-bg="#e6e5dc" style="background:#e6e5dc"></button><button class="c" data-bg="#c25a3f" style="background:#c25a3f"></button><button class="c" data-bg="linear-gradient(120deg,#c9a45c,#f2e4ba 50%,#c9a45c)" style="background:linear-gradient(120deg,#c9a45c,#f2e4ba 50%,#c9a45c)"></button><button data-bg="none">なし</button><button data-bg="">元の色</button><button data-a="reset">この所を元に</button><button data-a="all">全部元に</button></div>';
  document.body.appendChild(P);
  var O=document.createElement('div');O.id='edout';O.innerHTML='<b style="font:bold 15px sans-serif">このまま全部コピーして　チャットに貼ってください</b><textarea id="edta" readonly></textarea><div class="r" style="display:flex;gap:6px"><button id="edcp" style="flex:1;padding:10px">コピーする</button><button id="edcl" style="flex:1;padding:10px">閉じる</button></div>';
  document.body.appendChild(O);
  var T=document.getElementById('edt');
  var G=document.createElement('div');G.id='edgal';window.__edG=G;
  G.innerHTML='<div style="display:flex;justify-content:space-between;align-items:center;gap:8px"><b style="font:bold 14px sans-serif">替えたい写真をタップ</b><button id="edgx" style="padding:8px 14px">閉じる</button></div><label style="display:block;padding:12px;border:2px dashed #e0457b;border-radius:8px;text-align:center;font:bold 14px sans-serif;color:#e0457b;cursor:pointer">＋ 新しい写真をアップロード<input id="edup" type="file" accept="image/*" multiple style="display:none"></label><div id="edgg"></div>';
  document.body.appendChild(G);
  var GG=G.querySelector('#edgg');
  function addThumb(key,url,label,first){var f=document.createElement('figure');f.innerHTML='<img loading="lazy" src="'+url+'"><figcaption>'+label+'</figcaption>';f.onclick=function(){if(!sel)return;var host=sel.tagName==='IMG'?sel.parentElement:sel;var hr=rec(host);hr.src=key;apply(host,hr);save();G.style.display='none';setTimeout(place,300)};if(first&&GG.firstChild)GG.insertBefore(f,GG.firstChild);else GG.appendChild(f)}
  G.querySelector('#edup').onchange=function(){Array.prototype.forEach.call(this.files,function(file){var name=Date.now()+'_'+file.name;UP[name]=URL.createObjectURL(file);GU['up:'+name]=UP[name];addThumb('up:'+name,UP[name],'アップロード：'+file.name,true);try{putPhoto(name,file)}catch(e){}});this.value=''};
  GAL.forEach(function(g){var f=document.createElement('figure');f.innerHTML='<img loading="lazy" src="'+g[1]+'"><figcaption>'+g[0]+'</figcaption>';f.onclick=function(){if(!sel)return;var r=rec(sel);var host=sel.tagName==='IMG'?sel.parentElement:sel;var hr=rec(host);hr.src=g[0];apply(host,hr);save();G.style.display='none';setTimeout(place,300)};GG.appendChild(f)});
  G.querySelector('#edgx').onclick=function(){G.style.display='none'};


  function choose(el){if(sel)sel.classList.remove('ed-sel');sel=el;if(!el){T.textContent='直したい所をタップしてください';return}el.classList.add('ed-sel');setTimeout(place,0);var t=(el.innerText||el.getAttribute('alt')||el.tagName).replace(/\s+/g,' ').trim();T.textContent='選択中：'+(t.slice(0,40)||el.tagName)}
  function stopEdit(){if(editing&&sel){sel.contentEditable='false';var r=rec(sel);r.html=sel.innerHTML;save();}editing=false;P.querySelector('[data-a=text]').classList.remove('on')}

  /* ドラッグで自由に動かす（選んである所を押したまま動かす）／右下の四角で大きさ */
  var H=document.createElement('div');H.id='edh';H.title='大きさ';document.body.appendChild(H);
  var drag=null,moved=false;
  function scaleOf(el){var w=el.offsetWidth||1;return (el.getBoundingClientRect().width/w)||1}
  function place(){if(!sel||editing||sel.style.display==='none'){H.style.display='none';return}var b=sel.getBoundingClientRect();H.style.display='block';H.style.left=(b.right-12)+'px';H.style.top=(b.bottom-12)+'px'}
  addEventListener('scroll',place,{passive:true});addEventListener('resize',place);
  document.addEventListener('pointerdown',function(e){
    if(P.contains(e.target)||O.contains(e.target)||(window.__edG&&__edG.contains(e.target)))return;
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
    if(P.contains(e.target)||O.contains(e.target)||(window.__edG&&__edG.contains(e.target)))return;
    if(editing&&sel&&sel.contains(e.target))return;
    e.preventDefault();e.stopPropagation();
    if(moved){moved=false;return}
    stopEdit();
    var el=e.target;if(el.tagName==='IMG'&&el.parentElement)el=el.parentElement;choose(el);
  },true);

  P.addEventListener('click',function(e){
    var b=e.target.closest('button');if(!b)return;var a=b.getAttribute('data-a'),c=b.getAttribute('data-c'),bgv=b.getAttribute('data-bg');
    if(a==='min'){P.classList.toggle('min');b.textContent=P.classList.contains('min')?'▲ ひらく':'▼ たたむ';return}
    if(a==='out'){stopEdit();var out={v:1,w:innerWidth,edits:store};var ups=Object.keys(store).map(function(k){return store[k].src}).filter(function(v){return v&&v.indexOf('up:')===0}).map(function(v){return v.slice(3).replace(/^\d+_/,'')});document.getElementById('edta').value='【福袋LP 修正データ】\n'+(ups.length?'※アップロードした写真（このチャットに添付してください）：'+ups.join('、')+'\n':'')+JSON.stringify(out);O.style.display='flex';return}
    if(a==='all'){if(confirm('全部元に戻しますか？')){store={};save();location.reload()}return}
    if(!sel){T.textContent='先に　直したい所をタップしてください';return}
    if(a==='parent'){stopEdit();if(sel.parentElement&&sel.parentElement!==document.body)choose(sel.parentElement);return}
    if(a==='photo'){var im=sel.tagName==='IMG'?sel:sel.querySelector('img');if(!im){T.textContent='写真のある所を選んでください';return}G.style.display='flex';return}
    if(a==='text'){if(editing){stopEdit()}else{editing=true;sel.contentEditable='true';sel.focus();b.classList.add('on')}return}
    var r=rec(sel),st=4;
    if(a==='up')r.y=(r.y||0)-st;if(a==='down')r.y=(r.y||0)+st;if(a==='left')r.x=(r.x||0)-st;if(a==='right')r.x=(r.x||0)+st;
    if(a==='mbp')r.mb=(r.mb||0)+10;if(a==='mbm')r.mb=(r.mb||0)-10;
    if(a==='big')r.zoom=+((r.zoom||1)+.05).toFixed(2);if(a==='small')r.zoom=+((r.zoom||1)-.05).toFixed(2);
    var cs=getComputedStyle(sel),fs=parseFloat(cs.fontSize)||16;
    if(a==='lsp'||a==='lsm'){var cur=r.ls!=null?r.ls:((parseFloat(cs.letterSpacing)||0)/fs);r.ls=+(cur+(a==='lsp'?.02:-.02)).toFixed(3)}
    if(a==='lhp'||a==='lhm'){var lh=r.lh!=null?r.lh:((parseFloat(cs.lineHeight)||fs*1.6)/fs);r.lh=+(lh+(a==='lhp'?.1:-.1)).toFixed(2)}
    if(a==='bold'){var w=r.fw||+cs.fontWeight;var seq=[400,500,700,800];r.fw=seq[(seq.indexOf(+w)+1)%seq.length]||700}
    if(c)r.color=c;
    if(bgv!=null){if(bgv==='')delete r.bg;else r.bg=(bgv==='none'?'':bgv)}
    if(a==='split'){var parts=sel.innerHTML.split(/<br\s*\/?>/i);if(parts.length<2){T.textContent='この所は1行です';return}r.html=parts.map(function(x){return '<span style="display:block">'+(x.trim()||'&nbsp;')+'</span>'}).join('');apply(sel,r);save();T.textContent='1行ずつ選べるようになりました　動かしたい行をタップ';return}
    if(a==='hide')r.hide=!r.hide;
    if(a==='reset'){delete store[path(sel)];apply(sel,{});save();choose(sel);return}
    apply(sel,r);save();place();
  });
  document.getElementById('edcp').onclick=function(){var t=document.getElementById('edta');t.select();try{navigator.clipboard.writeText(t.value)}catch(e){document.execCommand('copy')}this.textContent='コピーしました'};
  document.getElementById('edcl').onclick=function(){O.style.display='none'};
  function boot(){loadPhotos(function(){Object.keys(UP).forEach(function(k){addThumb('up:'+k,UP[k],'アップロード：'+k.replace(/^\d+_/,''),true)});applyAll()})}
  if(document.readyState==='complete')boot();else addEventListener('load',boot);
})();
