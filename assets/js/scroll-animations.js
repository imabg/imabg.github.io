(function () {
  'use strict';

  // Bail if reduced-motion or no JS support.
  if (!document.documentElement.dataset.revealReady) return;
  var prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) return;

  // ── Helpers ─────────────────────────────────────────────
  function exists(selector) { return document.querySelector(selector); }
  function $$(selector, root) { return Array.from((root || document).querySelectorAll(selector)); }

  // Convert a CSS selector into a unique list of top-level parents, then resolve
  // descendants of that selector within each parent. Prevents duplicates.
  function resolveStagger(selector) {
    var seen = new Set();
    var ordered = [];
    $$(selector).forEach(function (el) {
      if (seen.has(el)) return;
      seen.add(el);
      ordered.push(el);
    });
    return ordered;
  }

  // ── 1. Scroll-driven hero parallax ──────────────────────
  // The hero photo shifts upward and shrinks slightly while the bio text shifts
  // at half speed. This creates a 2-layer depth cue on the first scroll.
  var hero = exists('.hero');
  var heroMedia = exists('.hero-media');
  var heroCopy = exists('.hero-copy');
  var heroTimeline = null;

  if (hero && heroMedia && heroCopy) {
    heroTimeline = anime.timeline({ autoplay: false });
    heroTimeline
      .add({
        targets: heroMedia,
        translateY: [0, -70],
        scale: [1, 0.96],
        opacity: [1, 0.85],
        easing: 'easeOutQuad',
        duration: 1000
      }, 0)
      .add({
        targets: heroCopy,
        translateY: [0, -35],
        easing: 'easeOutQuad',
        duration: 1000
      }, 0);

    function updateHeroParallax() {
      if (!heroTimeline) return;
      var rect = hero.getBoundingClientRect();
      // progress 0 at hero top, 1 when hero bottom hits viewport top
      var progress = Math.max(0, Math.min(1, -rect.top / rect.height));
      heroTimeline.seek(progress * heroTimeline.duration);
    }

    window.addEventListener('scroll', updateHeroParallax, { passive: true });
    updateHeroParallax();
  }

  // ── 2. Section choreographed reveals ────────────────────
  // Each major section staggers its heading → lead → grid cards when it first
  // enters the viewport. Observer thresholds tuned so the animation fires
  // when most of the section is reasonably in view.
  var revealSelector =
    '.papers-grid > .paper-card,' +
    '.articles-grid > .article-card,' +
    '.conference-grid > .conference-card,' +
    '.reading-list > .reading-row,' +
    '.tags-index > li,' +
    '.tag-group';

  function hideForReveal(rootEl) {
    var targets = $$(revealSelector, rootEl);
    targets.forEach(function (t) {
      t.style.opacity = '0';
      t.style.transform = 'translateY(20px)';
    });
    return targets;
  }

  function animateSection(section) {
    var heading = section.querySelector('h2');
    var lead = section.querySelector('.section-lead');
    var cards = $$(revealSelector, section);

    if (heading) {
      anime({
        targets: heading,
        translateY: [16, 0],
        opacity: [0, 1],
        duration: 500,
        easing: 'easeOutCubic'
      });
    }

    if (lead) {
      anime({
        targets: lead,
        translateY: [12, 0],
        opacity: [0, 1],
        duration: 450,
        delay: 80,
        easing: 'easeOutCubic'
      });
    }

    if (cards.length) {
      anime({
        targets: cards,
        translateY: [20, 0],
        opacity: [0, 1],
        duration: 420,
        delay: anime.stagger(70, { start: 140 }),
        easing: 'easeOutCubic'
      });
    }
  }

  // Sections to observe: each top-level section, plus well-known containers.
  var sectionRoots = $$('section, .papers-archive, .articles-archive, .conference-grid');
  var observedSections = new Set();

  var sectionObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting || observedSections.has(entry.target)) return;
      observedSections.add(entry.target);
      animateSection(entry.target);
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });

  sectionRoots.forEach(function (root) {
    // Pre-hide only elements that aren't already in viewport.
    var cards = $$(revealSelector, root);
    var anyInViewport = cards.some(function (c) {
      var r = c.getBoundingClientRect();
      return r.top < window.innerHeight && r.bottom > 0;
    });
    if (!anyInViewport) hideForReveal(root);
    sectionObserver.observe(root);
  });

  // ── 3. Single-page article tag chips cascade ────────────
  var articleTags = $$('.post-tags .hashtag');
  if (articleTags.length) {
    anime({
      targets: articleTags,
      opacity: [0, 1],
      translateY: [6, 0],
      duration: 320,
      delay: anime.stagger(50, { start: 200 }),
      easing: 'easeOutCubic'
    });
  }
})();
