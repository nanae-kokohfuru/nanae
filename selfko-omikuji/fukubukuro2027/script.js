// スクロールに合わせて、ふわっと現れる演出
(function(){
  var els = document.querySelectorAll('.fade');
  if (!('IntersectionObserver' in window)) {
    els.forEach(function(el){ el.classList.add('is-in'); });
  } else {
    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(e){
        if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px -12% 0px' });
    els.forEach(function(el){ io.observe(el); });
  }

  // 追従ボタン：ファーストビューを過ぎたら出し、申込エリアが見えている間は隠す
  var cta = document.getElementById('stickyCta');
  var fv = document.querySelector('.fv');
  var offers = document.querySelectorAll('.offer, .ichiryu, .closing');
  function update(){
    var pastFv = fv.getBoundingClientRect().bottom < 0;
    var overOffer = Array.prototype.some.call(offers, function(s){
      var r = s.getBoundingClientRect();
      return r.top < window.innerHeight && r.bottom > 0;
    });
    cta.classList.toggle('is-show', pastFv && !overOffer);
  }
  window.addEventListener('scroll', update, { passive: true });
  update();
})();
