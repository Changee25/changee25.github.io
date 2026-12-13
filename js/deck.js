/* 首页大卡片牌堆：悬停时最前面一张抽走、塞到堆底 */
(function () {
  var MOBILE = '(max-width: 991.98px)';

  function reindex(deck) {
    var cards = Array.prototype.slice.call(deck.querySelectorAll('.post-card'));
    cards.forEach(function (c, i) {
      c.style.setProperty('--i', i);
      c.classList.remove('is-front');
    });
    if (cards[0]) cards[0].classList.add('is-front');
    return cards;
  }

  function bindDeck(deck) {
    var cards = deck.querySelectorAll('.post-card');
    if (cards.length < 2) return;

    var busy = false;

    deck.addEventListener('mouseenter', function () {
      if (busy) return;
      if (window.matchMedia && window.matchMedia(MOBILE).matches) return;

      var front = deck.querySelector('.post-card.is-front');
      if (!front) return;

      busy = true;
      front.classList.remove('is-front');
      front.classList.add('is-out');

      window.setTimeout(function () {
        deck.appendChild(front);
        front.classList.remove('is-out');
        reindex(deck);
        busy = false;
      }, 520);
    });

    /* 小屏点击非首张卡片时，不做拦截（保持正常跳转） */
  }

  function init() {
    Array.prototype.forEach.call(document.querySelectorAll('[data-post-deck]'), bindDeck);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
