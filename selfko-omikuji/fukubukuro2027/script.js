(function(){
  var C = window.LP_CONFIG || {};
  var yen = function(n){ return Number(n).toLocaleString('ja-JP'); };

  // 1) 設定データを流し込む。値が null の項目は丸ごと隠す
  document.querySelectorAll('[data-cfg-block]').forEach(function(el){
    var v = C[el.getAttribute('data-cfg-block')];
    if (v === null || v === undefined || v === '') el.remove();
  });
  document.querySelectorAll('[data-cfg]').forEach(function(el){
    var v = C[el.getAttribute('data-cfg')];
    if (v === null || v === undefined) return;
    if (el.getAttribute('data-format') === 'yen') v = yen(v);
    el.textContent = v;
  });
  document.querySelectorAll('[data-per-half]').forEach(function(el){
    if (C.mainPrice) el.textContent = yen(Math.ceil(C.mainPrice / 2));
  });
  document.querySelectorAll('[data-href]').forEach(function(el){
    var url = C[el.getAttribute('data-href')];
    if (url) el.href = url;
  });
  var vf = document.getElementById('voiceVideo');
  if (vf && C.voiceVideo) vf.src = C.voiceVideo;

  // 2) 申込ボタンの状態（日本時間で判定）
  //    受付前：押せない＋受付開始の案内／販売中：正規の申込先へ／終了・完売：止める
  var now = Date.now();
  var start = C.saleStartAt ? Date.parse(C.saleStartAt) : 0;
  var end = C.saleEndAt ? Date.parse(C.saleEndAt) : Infinity;
  var state = C.soldOut ? 'soldout' : now < start ? 'before' : now > end ? 'closed' : (C.mainUrl ? 'open' : 'notready');
  var label = { before: C.saleOpenNote, notready: 'ただいま準備中です', closed: '受付は終了しました', soldout: 'Tシャツの在庫がなくなったため　受付を終了しました' };
  document.querySelectorAll('[data-buy]').forEach(function(el){
    var note = el.parentNode.querySelector('.buy__note');
    if (state === 'open') {
      var a = document.createElement('a');
      a.className = el.className; a.innerHTML = el.innerHTML; a.href = C.mainUrl; a.rel = 'noopener';
      el.replaceWith(a);
      if (note) note.remove();
    } else {
      el.disabled = true; el.setAttribute('aria-disabled', 'true');
      if (note) note.textContent = label[state];
    }
  });
  document.documentElement.setAttribute('data-sale', state);

  // 3) スクロールに合わせて　静かに現れる
  var els = document.querySelectorAll('.fade');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(e){ if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px' });
    els.forEach(function(el){ io.observe(el); });
  } else { els.forEach(function(el){ el.classList.add('is-in'); }); }

  // 4) 固定の金帯：表紙を過ぎたら出す。価格・FAQ・最後の写真の上では隠す
  var sticky = document.getElementById('sticky');
  var fv = document.querySelector('.fv');
  var hideOn = document.querySelectorAll('#apply, #faq, .finale');
  function update(){
    var past = fv.getBoundingClientRect().bottom < 0;
    var over = Array.prototype.some.call(hideOn, function(s){
      var r = s.getBoundingClientRect(); return r.top < window.innerHeight && r.bottom > 0;
    });
    sticky.classList.toggle('is-show', past && !over);
  }
  window.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update);
  update();

  // 5) 画像の拡大表示（Instagramの画面など）
  var box = document.getElementById('zoom');
  if (box) {
    var img = box.querySelector('img'), closeBtn = box.querySelector('button'), last = null;
    document.querySelectorAll('[data-zoom]').forEach(function(b){
      b.addEventListener('click', function(){
        var s = b.querySelector('img'); img.src = s.currentSrc || s.src; img.alt = s.alt;
        last = b; box.hidden = false; closeBtn.focus();
      });
    });
    function close(){ box.hidden = true; img.removeAttribute('src'); if (last) last.focus(); }
    closeBtn.addEventListener('click', close);
    box.addEventListener('click', function(e){ if (e.target === box) close(); });
    document.addEventListener('keydown', function(e){ if (e.key === 'Escape' && !box.hidden) close(); });
  }
})();
