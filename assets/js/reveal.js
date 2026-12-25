(function () {
  if (document.documentElement.dataset.revealReady !== 'true') return;

  var targets =
    '.paper-card, .article-card, .conference-card, .reading-row, .tags-index > li, .tag-group';

  function reveal(el) {
    window.anime({
      targets: el,
      translateY: [16, 0],
      opacity: [0, 1],
      easing: 'easeOutCubic',
      duration: 450
    });
  }

  function isInViewport(el) {
    var rect = el.getBoundingClientRect();
    return rect.top < window.innerHeight && rect.bottom > 0;
  }

  var elements = document.querySelectorAll(targets);
  var toObserve = [];

  elements.forEach(function (el) {
    if (isInViewport(el)) {
      el.style.opacity = '1';
      el.style.transform = 'translateY(0)';
    } else {
      toObserve.push(el);
    }
  });

  if (!toObserve.length) return;

  var observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        reveal(entry.target);
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -32px 0px' }
  );

  toObserve.forEach(function (el) {
    observer.observe(el);
  });
})();
