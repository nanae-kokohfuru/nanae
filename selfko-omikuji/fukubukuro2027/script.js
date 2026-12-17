(function(){
  var C = window.LP_CONFIG || {};

  // 1) 設定データをページに流し込む。値が null の項目は丸ごと隠す
  document.querySelectorAll('[data-cfg-block]').forEach(function(el){
    var v = C[el.getAttribute('data-cfg-block')];
    if (v === null || v === undefined || v === '') el.remove();
  });
  document.querySelectorAll('[data-cfg]').forEach(function(el){
    var v = C[el.getAttribute('data-cfg')];
    if (v === null || v === undefined) return;
    if (el.getAttribute('data-format') === 'yen') v = Number(v).toLocaleString('ja-JP');
    el.textContent = v;
  });
  document.querySelectorAll('[data-href]').forEach(function(el){
    var url = C[el.getAttribute('data-href')];
    if (url) { el.href = url; el.target = '_blank'; el.rel = 'noopener'; }
    else { el.addEventListener('click', function(e){ e.preventDefault(); }); el.classList.add('is-pending'); }
  });

  // 2) スクロールに合わせて、静かに現れる
  var els = document.querySelectorAll('.fade');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(e){
        if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px -10% 0px' });
    els.forEach(function(el){ io.observe(el); });
  } else {
    els.forEach(function(el){ el.classList.add('is-in'); });
  }

  // 3) 追従ボタン：ファーストビューを過ぎたら出す。申込エリアが見えている間は隠す
  var sticky = document.getElementById('sticky');
  var fv = document.querySelector('.fv');
  var hideOn = document.querySelectorAll('.apply, .premium, .last');
  function update(){
    var past = fv.getBoundingClientRect().bottom < 0;
    var over = Array.prototype.some.call(hideOn, function(s){
      var r = s.getBoundingClientRect();
      return r.top < window.innerHeight * 0.9 && r.bottom > 0;
    });
    sticky.classList.toggle('is-show', past && !over);
  }
  window.addEventListener('scroll', update, { passive: true });
  update();
})();

// キービジュアルの写真パターン：?photo=2 で2枚目の写真に差し替え（デザインは同じ）
(function () {
  if (new URLSearchParams(location.search).get('photo') !== '2') return;
  document.querySelectorAll('.fv__bg, .fv__blur').forEach(function (img) {
    img.src = img.src.replace('fv-couple.jpg', 'fv-couple2.jpg');
  });
})();
