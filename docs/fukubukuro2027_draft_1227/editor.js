/* 福袋LP 確認用の「さわって直す」モード（?edit=1 のときだけ読み込む）
   写真そのものには手を加えない。位置・大きさ・字間・行間・太さ・色・文字だけを記録する。 */
(function(){
  var EDIT=!!(new URLSearchParams(location.search)).get('edit');
  var KEY='fk2027-edits-v2';
  var store={};try{store=JSON.parse(localStorage.getItem(KEY)||'{}')}catch(e){}
  var sel=null,editing=false;
  var GAL=[["auth-balloon.jpg","img/auth-balloon.jpg"],["auth-bonen.jpg","img/auth-bonen.jpg"],["auth-cafe.jpg","img/auth-cafe.jpg"],["auth-cafe2.jpg","img/auth-cafe2.jpg"],["auth-cup.jpg","img/auth-cup.jpg"],["auth-cup2.jpg","img/auth-cup2.jpg"],["auth-hall.jpg","img/auth-hall.jpg"],["auth-heart.jpg","img/auth-heart.jpg"],["auth-hotel.jpg","img/auth-hotel.jpg"],["auth-ok.jpg","img/auth-ok.jpg"],["auth-pom.jpg","img/auth-pom.jpg"],["auth-rank.jpg","img/auth-rank.jpg"],["auth-sign1.jpg","img/auth-sign1.jpg"],["auth-sign2.jpg","img/auth-sign2.jpg"],["band-bench.jpg","img/band-bench.jpg"],["band-door.jpg","img/band-door.jpg"],["band-house.jpg","img/band-house.jpg"],["band-living.jpg","img/band-living.jpg"],["cats.jpg","img/cats.jpg"],["cn-couple.jpg","img/cn-couple.jpg"],["cn-deck.jpg","img/cn-deck.jpg"],["cn-front.jpg","img/cn-front.jpg"],["cn-night.jpg","img/cn-night.jpg"],["cn-studio.jpg","img/cn-studio.jpg"],["cn-xmas.jpg","img/cn-xmas.jpg"],["compass-1.jpg","img/compass-1.jpg"],["compass-2.jpg","img/compass-2.jpg"],["compass-3.jpg","img/compass-3.jpg"],["compass-cover.jpg","img/compass-cover.jpg"],["couple-mic.jpg","img/couple-mic.jpg"],["door.jpg","img/door.jpg"],["event.jpg","img/event.jpg"],["for-couple.jpg","img/for-couple.jpg"],["frames-goodok.jpg","img/frames-goodok.jpg"],["fv-couple.jpg","img/fv-couple.jpg"],["fv-couple2.jpg","img/fv-couple2.jpg"],["fv-garden.jpg","img/fv-garden.jpg"],["fv-wide.jpg","img/fv-wide.jpg"],["gal-branch.jpg","img/gal-branch.jpg"],["gal-group.jpg","img/gal-group.jpg"],["gal-kitchen.jpg","img/gal-kitchen.jpg"],["gal-tea.jpg","img/gal-tea.jpg"],["gal-walk.jpg","img/gal-walk.jpg"],["goodok.jpg","img/goodok.jpg"],["home-cats-tee.jpg","img/home-cats-tee.jpg"],["home-deck-tee.jpg","img/home-deck-tee.jpg"],["home-garden.jpg","img/home-garden.jpg"],["home-laptop.jpg","img/home-laptop.jpg"],["home-leaves.jpg","img/home-leaves.jpg"],["home-sofa.jpg","img/home-sofa.jpg"],["house.jpg","img/house.jpg"],["ig-follow.jpg","img/ig-follow.jpg"],["ig-grid1.jpg","img/ig-grid1.jpg"],["ig-grid2.jpg","img/ig-grid2.jpg"],["ig-profile.jpg","img/ig-profile.jpg"],["item-coat.jpg","img/item-coat.jpg"],["item-goodok.jpg","img/item-goodok.jpg"],["item-stage.jpg","img/item-stage.jpg"],["kabe-kane.jpg","img/kabe-kane.jpg"],["kabe-muri.jpg","img/kabe-muri.jpg"],["kabe-takashi.jpg","img/kabe-takashi.jpg"],["letter.jpg","img/letter.jpg"],["nanae-star.jpg","img/nanae-star.jpg"],["nyan-hug.jpg","img/nyan-hug.jpg"],["nyan-on.jpg","img/nyan-on.jpg"],["prof-nanae.jpg","img/prof-nanae.jpg"],["profile.jpg","img/profile.jpg"],["scene-game.jpg","img/scene-game.jpg"],["sns.jpg","img/sns.jpg"],["sofa-white.jpg","img/sofa-white.jpg"],["stage-speak.jpg","img/stage-speak.jpg"],["story-build.jpg","img/story-build.jpg"],["story-hospital.jpg","img/story-hospital.jpg"],["story-now.jpg","img/story-now.jpg"],["story-shave.jpg","img/story-shave.jpg"],["tee-flat.png","img/tee-flat.png"],["tee-laptop.png","img/tee-laptop.png"],["tee-santa1.jpg","img/tee-santa1.jpg"],["tee-santa2.jpg","img/tee-santa2.jpg"],["tee.jpg","img/tee.jpg"],["why-couple.jpg","img/why-couple.jpg"]];var GU={};GAL.forEach(function(g){GU[g[0]]=g[1]});


  var DB=null,UP={};
  function db(cb){if(DB)return cb(DB);var q=indexedDB.open('fk2027-photos',1);q.onupgradeneeded=function(){q.result.createObjectStore('p')};q.onsuccess=function(){DB=q.result;cb(DB)};q.onerror=function(){cb(null)}}
  function putPhoto(name,blob,cb){db(function(d){if(!d)return cb&&cb();var t=d.transaction('p','readwrite');t.objectStore('p').put(blob,name);t.oncomplete=function(){cb&&cb()};t.onerror=function(){cb&&cb()}})}
  function loadPhotos(cb){db(function(d){if(!d)return cb();var t=d.transaction('p','readonly'),st=t.objectStore('p'),c=st.openCursor();c.onsuccess=function(){var k=c.result;if(k){UP[k.key]=URL.createObjectURL(k.value);GU['up:'+k.key]=UP[k.key];k.continue()}else cb()}})}
  function isAdd(x){return x.classList&&x.classList.contains('ed-added')}
  function path(el){var p=[],base='body';while(el&&el!==document.body){if(el.id&&el.id.indexOf('edadd')===0){base='#'+el.id;break}var i=1,s=el;while((s=s.previousElementSibling))if(!isAdd(s))i++;p.unshift(el.tagName.toLowerCase()+':nth-child('+i+')');el=el.parentElement}return p.length?base+'>'+p.join('>'):base}
  function resolve(k){var parts=k.split('>');var cur=parts[0]==='body'?document.body:document.getElementById(parts[0].slice(1));for(var i=1;i<parts.length&&cur;i++){var m=parts[i].match(/^([^:]+):nth-child\((\d+)\)$/);if(!m)return null;var n=+m[2],c=null;for(var ch=cur.firstElementChild;ch;ch=ch.nextElementSibling){if(isAdd(ch))continue;if(--n===0){c=ch;break}}if(!c||c.tagName.toLowerCase()!==m[1].toLowerCase())return null;cur=c}return cur}
  function rec(el){var k=path(el);var r=store[k]||(store[k]={});if(!r.fp&&r.html==null){try{r.fp=fp(el)}catch(e){}}return r}
  var UND=[],RED=[],last=JSON.stringify(store),ORIG=new Map();
  function save(){var now=JSON.stringify(store);if(now!==last){UND.push(last);if(UND.length>200)UND.shift();RED=[];last=now}localStorage.setItem(KEY,now)}
  function touch(x){if(x&&!ORIG.has(x))ORIG.set(x,{st:x.getAttribute('style'),html:null})}
  function touchH(x){touch(x);var o=ORIG.get(x);if(o.html==null)o.html=x.innerHTML}
  function refresh(){if(sel){sel.classList.remove('ed-sel');sel.contentEditable='false';sel.removeAttribute('contenteditable')}document.querySelectorAll('.ed-added').forEach(function(n){n.remove()});ORIG.forEach(function(o,x){if(o.st==null)x.removeAttribute('style');else x.setAttribute('style',o.st)});ORIG.forEach(function(o,x){if(o.html!=null&&x.isConnected&&x.innerHTML!==o.html)x.innerHTML=o.html});ORIG=new Map();sel=null;editing=false;applyAll();place()}
  function restore(str){store=JSON.parse(str);last=str;localStorage.setItem(KEY,str);refresh()}
  function undo(){if(!UND.length){T.textContent='これ以上戻れません';return}RED.push(last);restore(UND.pop());T.textContent='1つ前に戻しました'}
  function redo(){if(!RED.length){T.textContent='やり直す操作はありません';return}UND.push(last);restore(RED.pop());T.textContent='やり直しました'}
  function apply(el,r){
    touch(el);var _a=el.parentElement;while(_a&&_a!==document.body){touch(_a);_a=_a.parentElement}var _im=el.tagName==='IMG'?el:(el.querySelector?el.querySelector('img'):null);touch(_im);
    el.style.zoom=r.zoom||'';
    if(r.rot)el.style.setProperty('rotate',r.rot+'deg','important');else el.style.removeProperty('rotate');
    var cs0=getComputedStyle(el);
    if(el.dataset.edMb==null)el.dataset.edMb=parseFloat(cs0.marginBottom)||0;
    if(r.x||r.y)el.style.setProperty('translate',(r.x||0)+'px '+(r.y||0)+'px','important');else el.style.removeProperty('translate');
    if((r.x||r.y)&&/^inline$/.test(cs0.display))el.style.display='inline-block';
    if(r.x||r.y){var a=el.parentElement;while(a&&a!==document.body){if(!a.classList.contains('fv')&&getComputedStyle(a).overflow!=='visible')a.style.setProperty('overflow','visible','important');a=a.parentElement}}
    if(r.w){el.style.setProperty('width',r.w+'px','important');el.style.setProperty('max-width','none','important');if(getComputedStyle(el).position==='static'||getComputedStyle(el).position==='relative'){el.style.setProperty('margin-left','auto','important');el.style.setProperty('margin-right','auto','important')}}else{el.style.removeProperty('width');el.style.removeProperty('max-width');el.style.removeProperty('margin-left');el.style.removeProperty('margin-right')}
    if(r.h){el.style.setProperty('height',r.h+'px','important');el.style.setProperty('min-height','0','important')}else{el.style.removeProperty('height');el.style.removeProperty('min-height')}
    var pim=el.tagName==='IMG'?el:(el.querySelector?el.querySelector('img'):null);
    if(pim&&(r.iz||r.ix||r.iy)){pim.style.setProperty('transform','translate('+(r.ix||0)+'%,'+(r.iy||0)+'%) scale('+(r.iz||1)+')','important');pim.style.setProperty('transform-origin','center','important');var fr=pim.parentElement;if(fr)fr.style.setProperty('overflow','hidden','important')}else if(pim&&pim===el&&pim.style.transform){pim.style.removeProperty('transform')}
    if(r.zi){var cp=getComputedStyle(el).position;if(cp==='static')el.style.setProperty('position','relative','important');el.style.setProperty('z-index',String(r.zi>0?100+r.zi*10:r.zi),'important');var top=el;while(top.parentElement&&top.parentElement!==document.body&&top.parentElement.tagName!=='MAIN')top=top.parentElement;if(top!==el&&r.zi>0){if(getComputedStyle(top).position==='static')top.style.setProperty('position','relative','important');top.style.setProperty('z-index',String(100+r.zi*10),'important')}}else{el.style.removeProperty('z-index')}
    if(el.dataset.edBg==null)el.dataset.edBg=getComputedStyle(el).backgroundColor;
    var bgc=r.bg!=null?r.bg:null;
    if(r.bga!=null){var base=(bgc&&/^#/.test(bgc))?bgc:(bgc==null?el.dataset.edBg:null);var m=base&&(base[0]==='#'?[parseInt(base.substr(1,2),16),parseInt(base.substr(3,2),16),parseInt(base.substr(5,2),16)]:(base.match(/[\d.]+/g)||[]).slice(0,3).map(Number));if(m&&m.length===3)bgc='rgba('+m.join(',')+','+r.bga+')';else if(bgc==null)bgc=null}
    if(bgc!=null){if(bgc){el.style.setProperty('background',bgc,'important');}else el.style.setProperty('background','none','important')}else el.style.removeProperty('background');
    if(r.mb)el.style.setProperty('margin-bottom',(+el.dataset.edMb+r.mb)+'px','important');else el.style.removeProperty('margin-bottom');
    if(el.classList&&el.classList.contains('ed-text')&&r.ta==null){r.ta='center';r.x=0}
    if(r.ta)el.style.setProperty('text-align',r.ta,'important');else el.style.removeProperty('text-align');
    if(el.dataset.edMt==null)el.dataset.edMt=parseFloat(cs0.marginTop)||0;if(r.mt)el.style.setProperty('margin-top',(+el.dataset.edMt+r.mt)+'px','important');else el.style.removeProperty('margin-top');
    el.style.letterSpacing=r.ls!=null?r.ls+'em':'';
    el.style.lineHeight=r.lh!=null?String(r.lh):'';
    el.style.fontWeight=r.fw||'';
    if(r.color){el.style.setProperty('color',r.color,'important');el.style.setProperty('-webkit-text-fill-color',r.color,'important')}else{el.style.removeProperty('color');el.style.removeProperty('-webkit-text-fill-color')}
    if(r.hide)el.style.setProperty('display','none','important');else if(el.style.getPropertyValue('display')==='none')el.style.removeProperty('display');
    if(r.html!=null&&HTMLOK&&el.innerHTML!==r.html){touchH(el);el.innerHTML=r.html}
    if(r.adds){if(r.adds.some(function(o){return o&&(o.t==='text'||o.t==='clone'||o.t==='img')})&&getComputedStyle(el).position==='static')el.style.setProperty('position','relative','important');}
    if(r.adds)r.adds.forEach(function(id){if(typeof id==='object'&&id.t==='text'){if(!document.getElementById(id.id)){var tx=document.createElement('div');tx.id=id.id;tx.className='ed-added ed-text';tx.innerHTML='テキストを入力';el.appendChild(tx)}return}if(typeof id==='object'&&id.t==='img'){if(!document.getElementById(id.id)){var pf=document.createElement('div');pf.id=id.id;pf.className='ed-added ed-photo';var pi=document.createElement('img');pi.src=GU[id.src]||('img/'+id.src);pi.alt='';pf.appendChild(pi);el.appendChild(pf)}return}if(typeof id==='object'&&id.t==='clone'){if(!document.getElementById(id.id)){var tc=document.createElement('div');tc.innerHTML=id.html;var cc=tc.firstElementChild;if(cc){cc.id=id.id;cc.classList.add('ed-added','ed-clone');el.appendChild(cc)}}return}if(typeof id==='object'){var o=id;if(!document.getElementById(o.id)){var t=document.createElement('div');t.innerHTML=o.html;var c=t.firstElementChild;if(!c)return;c.id=o.id;c.classList.add('ed-added');var af=o.after?find(o.after,{}):null;if(af&&af.parentNode)af.parentNode.insertBefore(c,af.nextSibling);else el.appendChild(c)}return}if(!document.getElementById(id)){var n=document.createElement('div');n.id=id;n.className='ed-added';n.style.cssText='display:block;position:relative;z-index:120;font-size:18px;line-height:1.7;text-align:center;padding:4px';n.innerHTML='新しい文字';el.appendChild(n)}});
    if(r.src){var im=el.tagName==='IMG'?el:el.querySelector('img');if(im&&GU[r.src]){im.removeAttribute('srcset');im.src=GU[r.src];im.loading='eager'}}
  }
  function fp(el){return ((el.innerText||'')+'|'+((el.querySelector&&el.querySelector('img')||{}).getAttribute?(el.querySelector('img')||el).getAttribute('src')||'':'')).replace(/\s+/g,'').slice(0,60)}
  function find(k,r){var el=null;try{el=resolve(k)}catch(e){}if(el&&(!r.fp||fp(el)===r.fp||r.html!=null||r.src||r.adds))return el;if(r.fp){var tag=(k.split('>').pop().split(':')[0])||'*';var all=document.querySelectorAll(tag);for(var i=0;i<all.length;i++)if(fp(all[i])===r.fp)return all[i]}return el}
  var HTMLOK=false;
  function applyAll(){HTMLOK=true;Object.keys(store).sort(function(a,b){return ((a[0]==='#')-(b[0]==='#'))||(a.split('>').length-b.split('>').length)}).forEach(function(k){var el=find(k,store[k]);if(el&&!(locked(el)&&!store[k].src))apply(el,store[k])});HTMLOK=false}
  if(!EDIT){var go=function(){loadPhotos(applyAll)};if(document.readyState==='complete')go();else addEventListener('load',go);return}

  var css=document.createElement('style');
  css.textContent='.fade{opacity:1!important;transform:none!important}.sticky{display:none!important}'+
  '#edtb{position:fixed;top:0;left:0;right:0;z-index:100000;display:flex;gap:4px;align-items:center;overflow-x:auto;white-space:nowrap;background:#fff;border-bottom:1px solid #ddd;box-shadow:0 2px 10px rgba(0,0,0,.08);padding:6px 8px;font:13px sans-serif}#edtb button{flex:none;border:1px solid transparent;background:#f4f4f6;border-radius:6px;padding:8px 10px;font:600 13px sans-serif;color:#333;cursor:pointer}#edtb button:hover{background:#e9e7ff;border-color:#c9c2ff}#edtb i{flex:none;width:1px;height:22px;background:#ddd;margin:0 4px}#edtb .del{color:#c0392b}#edtb .cl{flex:none;display:flex;align-items:center;gap:4px;font:600 12px sans-serif;color:#333;background:#f4f4f6;border-radius:6px;padding:4px 8px}#edtb .cl input[type=color]{width:28px;height:24px;border:0;padding:0;background:none;cursor:pointer}#edtb .done{background:#7d2ae8;color:#fff;margin-left:auto}html.ed-on body{padding-top:50px!important}#ed{display:none!important}#ed.open{display:block!important}'+'.ed-text{position:absolute!important;left:0;top:0;z-index:150;min-width:40px;min-height:1.4em;padding:4px 8px;font-family:"Shippori Mincho",serif;font-size:20px;line-height:1.6;font-weight:700;color:#3a322b;-webkit-text-fill-color:#3a322b;background:none;white-space:pre-wrap;text-align:left;writing-mode:horizontal-tb;letter-spacing:.06em}'+'html.ed-on body *{pointer-events:auto!important;-webkit-user-select:none;user-select:none}html.ed-on [contenteditable=true],html.ed-on [contenteditable=true] *{-webkit-user-select:text;user-select:text}#edtb *,#ed *{-webkit-user-select:auto}html.ed-on svg use{pointer-events:none!important}.ed-sel{outline:2px dashed #e0457b!important;outline-offset:2px;touch-action:none;cursor:move}#edrot{position:fixed;z-index:99998;width:26px;height:26px;border-radius:50%;background:#fff;border:2px solid #7d2ae8;color:#7d2ae8;font:bold 16px/22px sans-serif;text-align:center;display:none;cursor:grab;touch-action:none;box-shadow:0 1px 4px rgba(0,0,0,.3)}#edhw,#edhh{position:fixed;z-index:99998;background:#4a90e2;border:2px solid #fff;border-radius:4px;display:none;touch-action:none;box-shadow:0 1px 4px rgba(0,0,0,.3)}#edhw{width:16px;height:40px;cursor:ew-resize}#edhh{width:40px;height:16px;cursor:ns-resize}#edh{position:fixed;z-index:99998;width:24px;height:24px;background:#e0457b;border:2px solid #fff;border-radius:4px;display:none;touch-action:none;cursor:nwse-resize;box-shadow:0 1px 4px rgba(0,0,0,.3)}'+
  '#ed{position:fixed;left:0;right:0;bottom:0;z-index:99999;background:rgba(255,255,255,.97);border-top:2px solid #e0457b;font:13px/1.3 sans-serif;color:#333;padding:6px 6px calc(6px + env(safe-area-inset-bottom));box-shadow:0 -4px 16px rgba(0,0,0,.15);max-height:36vh;overflow-y:auto;-webkit-overflow-scrolling:touch}#ed button{padding:6px 4px!important;font-size:12px!important;min-height:0!important}@media(min-width:900px){#ed{left:auto;top:50px;width:340px;max-height:none;border-top:0;border-left:2px solid #e0457b;box-shadow:-4px 0 16px rgba(0,0,0,.15)}}'+
  '#ed .r{display:flex;flex-wrap:wrap;gap:4px;margin:3px 0}#ed button{flex:1 0 auto;min-width:44px;padding:9px 6px;border:1px solid #ccc;border-radius:6px;background:#fff;font-size:13px;color:#333}'+
  '#ed button.on{background:#e0457b;color:#fff;border-color:#e0457b}#ed .t{font-size:11px;color:#888;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}'+
  '#ed .c{width:30px;min-width:30px;flex:0 0 30px;height:30px;padding:0}#ed.min .r{display:none}#ed.min .r.top{display:flex}'+
  '#edout{position:fixed;inset:10% 4%;z-index:100000;background:#fff;border:2px solid #e0457b;border-radius:8px;padding:10px;display:none;flex-direction:column;gap:8px}#edout textarea{flex:1;font-size:11px}'+'#edgal{position:fixed;inset:4% 3%;z-index:100001;background:#fff;border:2px solid #e0457b;border-radius:8px;padding:10px;display:none;flex-direction:column;gap:8px}#edgg{flex:1;overflow:auto;display:grid;grid-template-columns:repeat(3,1fr);gap:6px}#edgg figure{margin:0;cursor:pointer}#edgg img{width:100%;aspect-ratio:1;object-fit:contain;background:#f3f0ea;display:block}#edgg figcaption{font:10px sans-serif;color:#666;word-break:break-all}';
  document.head.appendChild(css);

  var P=document.createElement('div');P.id='ed';
  P.innerHTML='<div class="r top"><button data-a="min">▼ たたむ</button><button data-a="hide" style="background:#c0392b!important;color:#fff!important;font-weight:bold;border-color:#c0392b">削除</button><button data-a="parent">ひとつ外側</button><button data-a="text">文字を直す</button><button data-a="addt">文字を足す</button><button data-a="photo">写真を替える</button></div><div class="r"><span style="font-size:12px;align-self:center">枠の中の写真</span><button data-a="iz+">拡大</button><button data-a="iz-">縮小</button><button data-a="iu">↑</button><button data-a="id">↓</button><button data-a="il">←</button><button data-a="ir">→</button><button data-a="list" style="background:#fff3c4">消えた所・直した所を戻す</button><button data-a="zup">前面へ（上に重ねる）</button><button data-a="zdn">背面へ</button><button data-a="under">重なりの下を選ぶ</button><button data-a="out">できた（コピー）</button></div>'+
  '<div class="t" id="edt">直したい所をタップ → 押したまま動かすと自由に移動　ダブルクリックで文字を直す　右下ピンク＝大きさ　青＝幅・高さ　写真を選ぶと枠の中で動く</div>'+
  '<div class="r"><button data-a="up">上へ</button><button data-a="down">下へ</button><button data-a="left">左へ</button><button data-a="right">右へ</button><button data-a="mbp">下の余白 広</button><button data-a="mbm">下の余白 狭</button></div>'+
  '<div class="r"><button data-a="big">大きく</button><button data-a="small">小さく</button><button data-a="lsp">字間 広</button><button data-a="lsm">字間 狭</button><button data-a="lhp">行間 広</button><button data-a="lhm">行間 狭</button></div>'+
  '<div class="r"><button data-a="bold">太さ</button><button class="c" data-c="#ffffff" style="background:#fff"></button><button class="c" data-c="#7a5a2c" style="background:#7a5a2c"></button><button class="c" data-c="#a07c3a" style="background:#a07c3a"></button><button class="c" data-c="#c25a3f" style="background:#c25a3f"></button><button class="c" data-c="#3a322b" style="background:#3a322b"></button><button data-a="split">1行ずつ分ける</button></div><div class="r"><span style="font-size:12px;align-self:center">背景</span><button class="c" data-bg="#ffffff" style="background:#fff"></button><button class="c" data-bg="#fbf7ee" style="background:#fbf7ee"></button><button class="c" data-bg="#e6e5dc" style="background:#e6e5dc"></button><button class="c" data-bg="#c25a3f" style="background:#c25a3f"></button><button class="c" data-bg="linear-gradient(120deg,#c9a45c,#f2e4ba 50%,#c9a45c)" style="background:linear-gradient(120deg,#c9a45c,#f2e4ba 50%,#c9a45c)"></button><button data-bg="none">なし</button><button data-bg="">元の色</button></div><div class="r" style="align-items:center;gap:6px;font-size:12px">文字の色<input type="color" id="edcc" value="#a07c3a" style="width:44px;height:32px;padding:0;border:0">背景の色<input type="color" id="edbc" value="#ffffff" style="width:44px;height:32px;padding:0;border:0">背景の透け<input type="range" id="edba" min="0" max="100" value="100" style="flex:1;min-width:90px"><button data-a="reset">この所を元に</button><button data-a="all">全部元に</button></div>';
  document.body.appendChild(P);
  var O=document.createElement('div');O.id='edout';O.innerHTML='<b style="font:bold 15px sans-serif">このまま全部コピーして　チャットに貼ってください</b><textarea id="edta" readonly></textarea><div class="r" style="display:flex;gap:6px"><button id="edcp" style="flex:1;padding:10px">コピーする</button><button id="edcl" style="flex:1;padding:10px">閉じる</button></div>';
  document.body.appendChild(O);
  document.documentElement.classList.add('ed-on');

  var L=document.createElement('div');L.id='edlist';L.style.cssText='position:fixed;inset:5% 4%;z-index:100002;background:#fff;border:2px solid #e0457b;border-radius:8px;padding:10px;display:none;flex-direction:column;gap:6px;font:13px/1.4 sans-serif;color:#333';document.body.appendChild(L);
  function showList(){var ks=Object.keys(store);var h='<div style="display:flex;justify-content:space-between;align-items:center"><b>直した所の一覧（戻したい所の「戻す」を押す）</b><button id="edlx" style="padding:8px 14px">閉じる</button></div><div style="flex:1;overflow:auto">';
    if(!ks.length)h+='<p>直した所はありません</p>';
    ks.forEach(function(k,i){var r=store[k];var what=[];if(r.hide)what.push('削除');if(r.x||r.y)what.push('移動');if(r.zoom)what.push('大きさ');if(r.html!=null)what.push('文字');if(r.src)what.push('写真');if(r.color)what.push('色');if(r.bg!=null||r.bga!=null)what.push('背景');if(r.w||r.h)what.push('幅高さ');if(r.zi)what.push('重なり');if(r.adds)what.push('文字を足した');
      var label=((r.fp||'').split('|')[0]||(r.src?'写真':'')||k.split('>').pop()).slice(0,28);
      h+='<div style="display:flex;gap:6px;align-items:center;border-bottom:1px solid #eee;padding:6px 0"><span style="flex:1">'+label.replace(/</g,'&lt;')+'<br><small style="color:#e0457b">'+what.join('・')+'</small></span><button data-k="'+i+'" data-m="hide" style="padding:6px 8px"'+(r.hide?'':' disabled')+'>削除だけ戻す</button><button data-k="'+i+'" data-m="all" style="padding:6px 8px">全部戻す</button></div>'});
    L.innerHTML=h+'</div>';L.style.display='flex';
    L.querySelector('#edlx').onclick=function(){L.style.display='none'};
    Array.prototype.forEach.call(L.querySelectorAll('button[data-k]'),function(b){b.onclick=function(){var k=ks[+b.getAttribute('data-k')];if(b.getAttribute('data-m')==='hide'){delete store[k].hide}else{delete store[k]}save();location.reload()}})}
  var T=document.getElementById('edt');
  /* ===== Canva風 上のツールバー ===== */
  var TB=document.createElement('div');TB.id='edtb';
  TB.innerHTML='<button data-t="undo" title="元に戻す（⌘Z / Ctrl+Z）">↶ 元に戻す</button><button data-t="redo" title="やり直す（⇧⌘Z / Ctrl+Y）">↷ やり直す</button><i></i>'+
   '<button data-t="dup" title="複製（⌘D）">複製</button><button data-t="copy" title="コピー（⌘C）">コピー</button><button data-t="paste" title="貼り付け（⌘V）">貼り付け</button><button data-t="hide" class="del" title="削除（Delete）">削除</button><i></i>'+
   '<label class="cl">文字色<input type="color" data-in="color" value="#a07c3a"></label><label class="cl">背景色<input type="color" data-in="bg" value="#ffffff"></label><label class="cl">透明度<input type="range" data-in="bga" min="0" max="100" value="100" style="width:70px"></label><button data-t="big" title="文字を大きく">A＋</button><button data-t="small" title="文字を小さく">A−</button><button data-t="bold" title="太字"><b>B</b></button><i></i>'+
   '<button data-t="text">文字を編集</button><button data-t="ta-left">左寄せ</button><button data-t="ta-center">中央寄せ</button><button data-t="ta-right">右寄せ</button><button data-t="addt">テキストを追加</button><button data-t="addp">写真を追加</button><button data-t="photo">写真を置き換え</button><button data-t="spt">上に余白＋</button><button data-t="sptm">上の余白−</button><button data-t="spc">下に余白＋</button><button data-t="spcm">下の余白−</button><i></i>'+
   '<button data-t="zup">前面へ</button><button data-t="zdn">背面へ</button><i></i>'+
   '<button data-t="more">詳細設定 ▾</button><button data-t="out" class="done">完了</button>';
  document.body.appendChild(TB);
  T.style.cssText='position:fixed;left:8px;bottom:8px;z-index:100000;background:rgba(40,40,40,.85);color:#fff;padding:6px 10px;border-radius:6px;font:12px sans-serif;max-width:80vw;white-space:normal';document.body.appendChild(T);
  var CLIP=null;
  function dup(src,after,center){if(!src||src===document.body)return;stopEdit();var host=topBlock(after||src)||topBlock(src);if(!host)return;
    var cs=getComputedStyle(src),sb=src.getBoundingClientRect(),hb=host.getBoundingClientRect();
    var c=src.cloneNode(true);c.classList.remove('ed-sel');c.removeAttribute('id');c.removeAttribute('contenteditable');Array.prototype.forEach.call(c.querySelectorAll('[id]'),function(x){x.removeAttribute('id')});
    ['translate','margin','margin-top','margin-bottom','margin-left','margin-right','position','left','top','right','bottom','display'].forEach(function(p){c.style.removeProperty(p)});
    ['font-family','font-size','font-weight','line-height','letter-spacing','color','-webkit-text-fill-color','text-align','writing-mode','background-image','background-color','-webkit-background-clip','background-clip','text-shadow','padding','white-space'].forEach(function(p){var v=cs.getPropertyValue(p);if(v)c.style.setProperty(p,v)});
    c.style.setProperty('width',Math.round(sb.width/(scaleOf(host)||1))+'px');c.style.setProperty('box-sizing','border-box');
    var hr=rec(host);hr.adds=hr.adds||[];var id='edadd'+Date.now();hr.adds.push({id:id,html:c.outerHTML,t:'clone'});apply(host,hr);
    var n=document.getElementById(id);if(!n)return;var k=scaleOf(host)||1;var r=rec(n);r.x=Math.round((sb.left-hb.left)/k+20);r.y=Math.round((sb.top-hb.top)/k+20);if(center){r.y=Math.round((innerHeight/2-hb.top)/k-sb.height/2/k);r.x=Math.round(Math.max(0,(hb.width-sb.width)/2/k))}apply(n,r);save();choose(n);place();T.textContent='複製しました　ドラッグで好きな場所へ'}
  function act(t){
    if(t==='undo')return undo();if(t==='redo')return redo();
    if(t==='addp'){GMODE='insert';G.style.display='flex';return}
    if(t==='photo'){GMODE='replace'}
    if(t.indexOf('ta-')===0){if(!sel){T.textContent='文字を選んでください';return}var ra=rec(sel);ra.ta=t.slice(3);apply(sel,ra);save();place();T.textContent={left:'左寄せ',center:'中央寄せ',right:'右寄せ'}[ra.ta]+'にしました';return}
    if(t==='spt'||t==='sptm'){if(!sel){T.textContent='余白を入れたい所の下の文字や枠を選んでください';return}var rt=rec(sel);rt.mt=(rt.mt||0)+(t==='spt'?40:-40);apply(sel,rt);save();place();T.textContent='上の余白：'+rt.mt+'px';return}
    if(t==='spc'||t==='spcm'){if(!sel){T.textContent='余白を入れたい所の上の文字や写真を選んでください';return}var rr=rec(sel);rr.mb=(rr.mb||0)+(t==='spc'?40:-40);apply(sel,rr);save();place();T.textContent='下の余白：'+rr.mb+'px';return}
    if(t==='more'){P.classList.toggle('open');return}
    if(t==='copy'){if(!sel){T.textContent='先に選んでください';return}CLIP=sel;T.textContent='コピーしました　貼り付けたい所を選んで「貼り付け」';return}
    if(t==='paste'){if(!CLIP||!CLIP.isConnected){T.textContent='先にコピーしてください';return}dup(CLIP,sel||CLIP,true);return}
    if(t==='dup'){if(!sel){T.textContent='先に選んでください';return}stopEdit();dup(sel,sel);return}
    var b=P.querySelector('[data-a="'+t+'"]');if(b)b.click();
  }
  TB.addEventListener('input',function(e){var k=e.target.getAttribute('data-in');if(!k)return;if(!sel){T.textContent='先に直したい所を選んでください';return}var r=rec(sel);if(k==='color')r.color=e.target.value;if(k==='bg')r.bg=e.target.value;if(k==='bga')r.bga=+(e.target.value/100).toFixed(2);apply(sel,r);place()});
  TB.addEventListener('change',function(e){if(e.target.getAttribute('data-in')&&sel)save()});
  TB.addEventListener('click',function(e){var b=e.target.closest('button');if(b)act(b.getAttribute('data-t'))});
  document.addEventListener('keydown',function(e){
    var mod=e.metaKey||e.ctrlKey,k=e.key.toLowerCase();
    if(editing){if(k==='escape'){stopEdit();place()}return}
    if(e.target.closest&&e.target.closest('input,textarea'))return;
    if(mod&&k==='z'){e.preventDefault();e.shiftKey?redo():undo();return}
    if(mod&&k==='y'){e.preventDefault();redo();return}
    if(mod&&k==='d'){e.preventDefault();act('dup');return}
    if(mod&&k==='c'){if(sel){e.preventDefault();act('copy')}return}
    if(mod&&k==='v'){if(CLIP){e.preventDefault();act('paste')}return}
    if(!sel)return;
    if(k==='delete'||k==='backspace'){e.preventDefault();act('hide');return}
    if(k==='escape'){choose(null);place();return}
    if(k==='enter'){e.preventDefault();act('text');return}
    var d={arrowup:[0,-1],arrowdown:[0,1],arrowleft:[-1,0],arrowright:[1,0]}[k];
    if(d){e.preventDefault();var r=rec(sel),st=e.shiftKey?10:1;r.x=(r.x||0)+d[0]*st;r.y=(r.y||0)+d[1]*st;apply(sel,r);save();place()}
  });

  var G=document.createElement('div');G.id='edgal';window.__edG=G;
  G.innerHTML='<div style="display:flex;justify-content:space-between;align-items:center;gap:8px"><b style="font:bold 14px sans-serif">替えたい写真をタップ</b><button id="edgx" style="padding:8px 14px">閉じる</button></div><label style="display:block;padding:12px;border:2px dashed #e0457b;border-radius:8px;text-align:center;font:bold 14px sans-serif;color:#e0457b;cursor:pointer">＋ 新しい写真をアップロード<input id="edup" type="file" accept="image/*" multiple style="display:none"></label><div id="edgg"></div>';
  document.body.appendChild(G);
  var GG=G.querySelector('#edgg');
  function addThumb(key,url,label,first){var f=document.createElement('figure');f.innerHTML='<img loading="lazy" src="'+url+'"><figcaption>'+label+'</figcaption>';f.onclick=function(){if(GMODE==='insert'){G.style.display='none';insertPhoto(key);return}if(!sel)return;var host=sel.tagName==='IMG'?sel.parentElement:sel;var hr=rec(host);hr.src=key;apply(host,hr);save();G.style.display='none';setTimeout(place,300)};if(first&&GG.firstChild)GG.insertBefore(f,GG.firstChild);else GG.appendChild(f)}
  G.querySelector('#edup').onchange=function(){Array.prototype.forEach.call(this.files,function(file){var name=Date.now()+'_'+file.name;UP[name]=URL.createObjectURL(file);GU['up:'+name]=UP[name];addThumb('up:'+name,UP[name],'アップロード：'+file.name,true);try{putPhoto(name,file)}catch(e){}});this.value=''};
  GAL.forEach(function(g){var f=document.createElement('figure');f.innerHTML='<img loading="lazy" src="'+g[1]+'"><figcaption>'+g[0]+'</figcaption>';f.onclick=function(){if(GMODE==='insert'){G.style.display='none';insertPhoto(g[0]);return}if(!sel)return;var r=rec(sel);var host=sel.tagName==='IMG'?sel.parentElement:sel;var hr=rec(host);hr.src=g[0];apply(host,hr);save();G.style.display='none';setTimeout(place,300)};GG.appendChild(f)});
  G.querySelector('#edgx').onclick=function(){G.style.display='none'};


  function inUI(t){return ['ed','edtb','edout','edgal','edlist','edt'].some(function(i){var n=document.getElementById(i);return n&&n.contains(t)})}
  var LP=null;
  function frameOf(el){if(el&&el.tagName==='IMG'){var p=el.parentElement;if(p&&p.tagName==='PICTURE')p=p.parentElement;if(p&&p!==document.body&&/^(FIGURE|A|DIV|SPAN|P)$/.test(p.tagName)&&p.querySelectorAll('img').length===1&&!(p.innerText||'').trim())return p;if(p&&p.tagName==='FIGURE'&&p.querySelectorAll('img').length===1)return p}return el}
  function ownText(el){for(var n=el.firstChild;n;n=n.nextSibling)if(n.nodeType===3&&n.nodeValue.trim())return true;return false}
  function norm(t){var s=t.closest&&t.closest('svg');if(s){var up=s.parentElement&&s.parentElement.closest('svg');while(up){s=up;up=s.parentElement&&s.parentElement.closest('svg')}if(s.id!=='edsym'&&!s.querySelector('symbol'))return s}return t}
  function stack(){if(!LP)return [];return document.elementsFromPoint(LP[0],LP[1]).map(norm).filter(function(x,i,a){return a.indexOf(x)===i&&x!==document.body&&x!==document.documentElement&&!inUI(x)&&x!==H&&x!==HW&&x!==HH&&x!==RH})}
  var justPicked=false,GROUP=false;
  function locked(x){return x&&x.closest&&(!!x.closest('.fv__blur,.fv__bg,.fv picture')||(x.classList&&x.classList.contains('fv')))}
  function pick(e){LP=[e.clientX,e.clientY];var el=norm(e.target);if(locked(el)){var st0=stack().filter(function(x){return !locked(x)});el=st0[0]||el}LP=[e.clientX,e.clientY];var st=stack();var guard=0;while(el&&el.children&&el.children.length&&el.tagName!=='svg'&&!ownText(el)&&/rgba\(0, 0, 0, 0\)|transparent/.test(getComputedStyle(el).backgroundColor)&&getComputedStyle(el).backgroundImage==='none'&&guard++<5){var i=st.indexOf(el);if(i<0||i+1>=st.length)break;el=st[i+1]}return frameOf(el)}
  function topBlock(el){while(el&&el.parentElement&&el.parentElement!==document.body&&el.parentElement.tagName!=='MAIN')el=el.parentElement;return el&&el!==document.body?el:null}
  function addText(){stopEdit();var cy=innerHeight/2,cx=innerWidth/2;var under=document.elementsFromPoint(cx,cy).filter(function(x){return !inUI(x)&&x!==document.body&&x!==document.documentElement});var base=sel||under[0];var host=topBlock(base);if(!host){T.textContent='追加する場所の近くをクリックしてから押してください';return}
    var hr=rec(host);hr.adds=hr.adds||[];var id='edadd'+Date.now();hr.adds.push({id:id,t:'text'});apply(host,hr);
    var n=document.getElementById(id);var hb=host.getBoundingClientRect();var r=rec(n);r.x=0;r.ta='center';r.y=Math.round(Math.max(10,cy-hb.top-20))+(document.querySelectorAll('.ed-text').length-1)%6*36;apply(n,r);save();
    choose(n);editing=true;touchH(n);n.contentEditable='true';n.focus();document.getSelection().selectAllChildren(n);T.textContent='文字を打ってください　終わったら外をクリック　そのあとドラッグで移動できます'}
  var GMODE='replace';
  function insertPhoto(key){var cy=innerHeight/2;var under=document.elementsFromPoint(innerWidth/2,cy).filter(function(x){return !inUI(x)&&x!==document.body&&x!==document.documentElement});var host=topBlock(sel||under[0]);if(!host){T.textContent='写真を置きたい場所の近くをクリックしてから押してください';return}
    var hr=rec(host);hr.adds=hr.adds||[];var id='edadd'+Date.now();hr.adds.push({id:id,t:'img',src:key});apply(host,hr);var n=document.getElementById(id);if(!n)return;var hb=host.getBoundingClientRect(),k=scaleOf(host)||1;var r=rec(n);r.x=Math.round(Math.max(0,(hb.width/k-220)/2));r.y=Math.round((cy-hb.top)/k-120);apply(n,r);save();choose(n);place();T.textContent='写真を追加しました　ドラッグで移動、右下のピンクで大きさ、上の丸で回転'}
  function choose(el){GROUP=false;if(sel)sel.classList.remove('ed-sel');sel=el;if(!el){T.textContent='直したい所をタップしてください';return}el.classList.add('ed-sel');setTimeout(place,0);var t=(el.innerText||el.getAttribute('alt')||el.tagName).replace(/\s+/g,' ').trim();T.textContent='選択中：'+(t.slice(0,40)||(el.querySelector&&el.querySelector('img')||el.tagName==='IMG'?'写真（ダブルクリックで写真の位置調整）':el.tagName==='svg'?'梅・アイコン':el.tagName))}
  function stopEdit(){if(editing)GROUP=false;if(editing&&sel){sel.contentEditable='false';var r=rec(sel);r.html=sel.innerHTML;save();}editing=false;P.querySelector('[data-a=text]').classList.remove('on')}

  /* ドラッグで自由に動かす（選んである所を押したまま動かす）／右下の四角で大きさ */
  var H=document.createElement('div');H.id='edh';H.title='大きさ';document.body.appendChild(H);var HW=document.createElement('div');HW.id='edhw';HW.className='edhs';HW.title='幅';document.body.appendChild(HW);var RH=document.createElement('div');RH.id='edrot';RH.title='回転（Shiftで15度ずつ）';RH.textContent='⟳';document.body.appendChild(RH);var HH=document.createElement('div');HH.id='edhh';HH.className='edhs';HH.title='高さ';document.body.appendChild(HH);
  var drag=null,moved=false;
  function scaleOf(el){while(el&&!(el instanceof HTMLElement))el=el.parentElement;if(!el)return 1;var w=el.offsetWidth;if(!w)return scaleOf(el.parentElement);return (el.getBoundingClientRect().width/w)||1}
  function place(){if(!sel||editing||sel.style.display==='none'){H.style.display=HW.style.display=HH.style.display=RH.style.display='none';return}var b=sel.getBoundingClientRect();H.style.display='block';H.style.left=(b.right-12)+'px';H.style.top=(b.bottom-12)+'px';HW.style.display='block';HW.style.left=(b.right-8)+'px';HW.style.top=(b.top+b.height/2-20)+'px';RH.style.display='block';RH.style.left=(b.left+b.width/2-13)+'px';RH.style.top=Math.max(52,b.top-36)+'px';HH.style.display='block';HH.style.left=(b.left+b.width/2-20)+'px';HH.style.top=(b.bottom-8)+'px'}
  addEventListener('scroll',place,{passive:true});addEventListener('resize',place);
  document.addEventListener('pointerdown',function(e){
    if(inUI(e.target)||O.contains(e.target)||(window.__edG&&__edG.contains(e.target))||(document.getElementById('edlist')&&document.getElementById('edlist').contains(e.target)))return;
    if(e.target===RH){var bb=sel.getBoundingClientRect();drag={mode:'rot',cx:bb.left+bb.width/2,cy:bb.top+bb.height/2};e.preventDefault();RH.setPointerCapture(e.pointerId);return}
    if(e.target===HW||e.target===HH){var bb=sel.getBoundingClientRect(),z=(rec(sel).zoom||1);drag={mode:e.target===HW?'w':'h',sx:e.clientX,sy:e.clientY,w:bb.width/z,h:bb.height/z,z:z};e.preventDefault();e.target.setPointerCapture(e.pointerId);return}
    if(e.target===H){var r=rec(sel);drag={mode:sel.tagName==='IMG'?'izoom':'size',iz:r.iz||1,sx:e.clientX,sy:e.clientY,z:r.zoom||1,w:sel.getBoundingClientRect().width};e.preventDefault();H.setPointerCapture(e.pointerId);return}
    if(editing){if(sel&&sel.contains(e.target))return;stopEdit()}var inSel=false;if(sel&&(sel.contains(e.target)||sel===norm(e.target))){inSel=true;if(!GROUP){var pk0=pick(e);if(pk0&&pk0!==sel&&sel.contains(pk0))inSel=false}}else if(sel){var b0=sel.getBoundingClientRect();inSel=e.clientX>=b0.left&&e.clientX<=b0.right&&e.clientY>=b0.top&&e.clientY<=b0.bottom}if(!inSel){if(e.button>0)return;var pk=pick(e);if(!pk||pk===document.body||pk===document.documentElement)return;choose(pk);justPicked=true;setTimeout(function(){justPicked=false},600);if(pk.getBoundingClientRect().height>innerHeight*.9)return}
    var r2=rec(sel);drag={mode:sel.tagName==='IMG'?'pan':'move',ix:r2.ix||0,iy:r2.iy||0,iw:sel.getBoundingClientRect().width,ih:sel.getBoundingClientRect().height,sx:e.clientX,sy:e.clientY,x:r2.x||0,y:r2.y||0,k:scaleOf(sel.parentElement||sel)/ (r2.zoom||1) || 1};moved=false;e.preventDefault();
  },true);
  document.addEventListener('pointermove',function(e){
    if(!drag||!sel)return;var r=rec(sel),dx=e.clientX-drag.sx,dy=e.clientY-drag.sy;
    if(drag.mode==='rot'){moved=true;var ang=Math.atan2(e.clientY-drag.cy,e.clientX-drag.cx)*180/Math.PI+90;if(ang>180)ang-=360;ang=e.shiftKey?Math.round(ang/15)*15:Math.round(ang);if(Math.abs(ang)<3)ang=0;r.rot=ang;apply(sel,r);T.textContent='回転：'+ang+'度';e.preventDefault();return}
    if(drag.mode==='pan'){if(Math.abs(dx)+Math.abs(dy)>3)moved=true;r.ix=+(drag.ix+dx/drag.iw*100/(r.iz||1)).toFixed(1);r.iy=+(drag.iy+dy/drag.ih*100/(r.iz||1)).toFixed(1)}
    else if(drag.mode==='izoom'){moved=true;r.iz=Math.max(.3,+(drag.iz*(drag.w+dx)/drag.w).toFixed(2))}
    else if(drag.mode==='move'){if(Math.abs(dx)+Math.abs(dy)>3)moved=true;var k=(sel instanceof HTMLElement?scaleOf(sel)/(r.zoom||1):scaleOf(sel.parentElement))||1;r.x=Math.round(drag.x+dx/k);r.y=Math.round(drag.y+dy/k)}
    else if(drag.mode==='w'){moved=true;r.w=Math.max(20,Math.round(drag.w+dx/drag.z))}
    else if(drag.mode==='h'){moved=true;r.h=Math.max(10,Math.round(drag.h+dy/drag.z))}
    else{moved=true;r.zoom=Math.max(.3,+(drag.z*(drag.w+dx)/drag.w).toFixed(2))}
    apply(sel,r);place();e.preventDefault();
  },{passive:false});
  document.addEventListener('paste',function(ev){var t=ev.target;if(!(t&&t.closest&&t.closest('[contenteditable=true]')))return;ev.preventDefault();var tx=(ev.clipboardData||window.clipboardData).getData('text/plain');document.execCommand('insertText',false,tx)},true);
  document.addEventListener('pointercancel',function(){if(drag){drag=null;save();place()}});
  document.addEventListener('pointerup',function(){if(drag){if(drag.mode!=='move')moved=true;drag=null;save();place();setTimeout(function(){moved=false},400)}});
  document.addEventListener('input',function(e){if(editing&&sel&&sel.contains(e.target)){var r=rec(sel);r.html=sel.innerHTML;save()}},true);
  document.addEventListener('dblclick',function(e){
    if(inUI(e.target)||O.contains(e.target))return;
    var el=e.target;if(el.closest&&el.closest('svg'))return;
    while(el&&el!==document.body&&!ownText(el)&&el.parentElement&&el.children.length<=1&&!(el.innerText||'').trim())el=el.parentElement;
    var im0=e.target.tagName==='IMG'?e.target:(e.target.querySelector&&e.target.children.length<=2?e.target.querySelector('img'):null);if(im0){e.preventDefault();stopEdit();choose(im0);place();T.textContent='写真の位置調整中：ドラッグで位置、右下のピンクで拡大縮小。終わったら外をクリック';return}
    if(!el||el===document.body)return;
    e.preventDefault();stopEdit();choose(el);editing=true;touchH(el);el.contentEditable='true';el.focus();place();
    T.textContent='文字を直してください　終わったら外をタップ';
  },true);
  document.addEventListener('click',function(e){
    if(inUI(e.target)||O.contains(e.target)||(window.__edG&&__edG.contains(e.target))||(document.getElementById('edlist')&&document.getElementById('edlist').contains(e.target)))return;
    if(editing&&sel&&sel.contains(e.target))return;
    e.preventDefault();e.stopPropagation();
    if(moved||e.target===H||e.target===HW||e.target===HH||e.target===RH||e.target===document.documentElement||e.target===document.body){if((e.target===document.documentElement||e.target===document.body)&&!moved){if(editing){stopEdit()}else{choose(null)}place()}moved=false;return}
    stopEdit();
    if(justPicked){justPicked=false;return}choose(pick(e));
  },true);

  P.addEventListener('input',function(e){if(!sel)return;var r=rec(sel);
    if(e.target.id==='edcc')r.color=e.target.value;
    if(e.target.id==='edbc')r.bg=e.target.value;
    if(e.target.id==='edba')r.bga=+(e.target.value/100).toFixed(2);
    apply(sel,r);save();});
  P.addEventListener('click',function(e){
    var b=e.target.closest('button');if(!b)return;var a=b.getAttribute('data-a'),c=b.getAttribute('data-c'),bgv=b.getAttribute('data-bg');
    if(a==='min'){P.classList.toggle('min');b.textContent=P.classList.contains('min')?'▲ ひらく':'▼ たたむ';return}
    if(a==='out'){stopEdit();var out={v:1,w:innerWidth,edits:store};var ups=Object.keys(store).map(function(k){return store[k].src}).filter(function(v){return v&&v.indexOf('up:')===0}).map(function(v){return v.slice(3).replace(/^\d+_/,'')});document.getElementById('edta').value='【福袋LP 修正データ】\n'+(ups.length?'※アップロードした写真（このチャットに添付してください）：'+ups.join('、')+'\n':'')+JSON.stringify(out);O.style.display='flex';return}
    if(a==='all'){if(confirm('全部元に戻しますか？')){store={};save();location.reload()}return}
    if(a==='list'){showList();return}
    if(!sel){T.textContent='先に　直したい所をタップしてください';return}
    if(a==='parent'){stopEdit();if(sel.parentElement&&sel.parentElement!==document.body){choose(sel.parentElement);GROUP=true;T.textContent='まとめて選択中（中を押しても全体が動きます）'}return}
    if(a==='zup'||a==='zdn'){var r=rec(sel);r.zi=(r.zi||0)+(a==='zup'?1:-1);apply(sel,r);save();T.textContent='重なり：'+(r.zi>0?'前面 '+r.zi:r.zi<0?'背面 '+(-r.zi):'元のまま');return}
    if(a==='under'){var st=stack();if(!st.length)return;var i=st.indexOf(sel);choose(st[(i+1)%st.length]);T.textContent='選択中（'+((i+1)%st.length+1)+'/'+st.length+'）：'+(sel.tagName==='IMG'?'写真':sel.tagName==='svg'?'梅・アイコン':(sel.innerText||sel.tagName).replace(/\s+/g,'').slice(0,20));return}
    if(a==='photo'){var im=sel.tagName==='IMG'?sel:sel.querySelector('img');if(!im){T.textContent='写真のある所を選んでください';return}G.style.display='flex';return}
    if(a==='addt'){addText();return}
    if(a==='text'){if(editing){stopEdit()}else{editing=true;touchH(sel);sel.contentEditable='true';sel.focus();b.classList.add('on')}return}
    var r=rec(sel),st=4;
    if(a==='up')r.y=(r.y||0)-st;if(a==='down')r.y=(r.y||0)+st;if(a==='left')r.x=(r.x||0)-st;if(a==='right')r.x=(r.x||0)+st;
    if(/^i[z+\-udlr]/.test(a||'')&&a!=='in'){var hasI=sel.tagName==='IMG'||sel.querySelector('img');if(!hasI){T.textContent='写真を選んでください';return}if(a==='iz+')r.iz=+((r.iz||1)+.05).toFixed(2);if(a==='iz-')r.iz=Math.max(.3,+((r.iz||1)-.05).toFixed(2));if(a==='iu')r.iy=(r.iy||0)-2;if(a==='id')r.iy=(r.iy||0)+2;if(a==='il')r.ix=(r.ix||0)-2;if(a==='ir')r.ix=(r.ix||0)+2}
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
