(function () {
  'use strict';

  // Safety net: if anything below throws or the engine is missing, never leave
  // content hidden — drop the flag that CSS uses to pre-hide the hero.
  function disarm() {
    document.documentElement.removeAttribute('data-reveal-ready');
  }

  if (document.documentElement.dataset.revealReady !== 'true') return;
  if (!window.anime) {
    disarm();
    return;
  }
  var prefersReduced =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) {
    disarm();
    return;
  }

  try {
    run();
  } catch (err) {
    disarm();
    if (window.console && console.warn) console.warn('[scroll-animations]', err);
  }

  function run() {

  function exists(sel) {
    return document.querySelector(sel);
  }
  function $$(sel, root) {
    return Array.prototype.slice.call((root || document).querySelectorAll(sel));
  }

  var isHome = !!exists('.hero');

  /* ── 1. Hero entrance + scroll-linked depth ─────────────── */

  var hero = exists('.hero');
  var heroMedia = exists('.hero-media');
  var cue = exists('.scroll-cue');
  var cueReady = false;

  if (hero) {
    var title = hero.querySelector('.hero-title');
    var photo = hero.querySelector('.hero-media img');
    var tagline = hero.querySelector('.hero-tagline');

    [title, photo, tagline].forEach(function (el) {
      if (!el) return;
      el.style.opacity = '0';
      el.style.transform = 'translateY(24px)';
    });
    if (cue) cue.style.opacity = '0';

    var heroTL = anime
      .timeline({ easing: 'easeOutCubic' })
      .add({ targets: title, translateY: [24, 0], opacity: [0, 1], duration: 650 }, 100)
      .add(
        { targets: photo, translateY: [30, 0], scale: [0.95, 1], opacity: [0, 1], duration: 800 },
        240
      )
      .add({ targets: tagline, translateY: [16, 0], opacity: [0, 1], duration: 550 }, 460)
      .add({ targets: cue, opacity: 0.85, duration: 500 }, 680);

    heroTL.completed.then(function () {
      cueReady = true;
      updateHero();
    });
  }

  function updateHero() {
    if (!hero) return;
    var rect = hero.getBoundingClientRect();
    var p = Math.min(1, Math.max(0, -rect.top / (rect.height || 1)));
    if (heroMedia) {
      heroMedia.style.transform = 'translateY(' + -70 * p + 'px) scale(' + (1 - 0.04 * p) + ')';
      heroMedia.style.opacity = String(1 - 0.25 * p);
    }
    if (cue && cueReady) {
      cue.style.opacity = String(0.85 * Math.max(0, 1 - p * 2.2));
    }
  }

  /* ── 2. Fixed scroll rail — the thread tying hero → sections → bottom ── */

  var rail = exists('.scroll-track');
  var railSvg = rail ? rail.querySelector('svg') : null;
  var railBase = rail ? rail.querySelector('.scroll-track__path') : null;
  var railGlow = rail ? rail.querySelector('.scroll-track__glow') : null;
  var railNodesEl = rail ? rail.querySelector('.scroll-track__nodes') : null;
  var railCursor = rail ? rail.querySelector('.scroll-track__cursor') : null;
  var railHalo = rail ? rail.querySelector('.scroll-track__halo') : null;
  var railPct = rail ? rail.querySelector('.scroll-track__pct') : null;

  var RAIL_W = 40;
  var railH = 0;
  var railLen = 0;
  var railNodes = [];
  var railSectionSels = ['.bio', '.reading', '.papers-preview', '.articles-preview', '.conferences-preview'];

  function wavePath(ys) {
    var pts = [{ x: RAIL_W / 2, y: -6 }];
    ys.forEach(function (y, i) {
      var edge = i === 0 || i === ys.length - 1;
      pts.push({ x: edge ? RAIL_W / 2 : i % 2 ? RAIL_W / 2 + 7 : RAIL_W / 2 - 7, y: y });
    });
    pts.push({ x: RAIL_W / 2, y: railH + 6 });

    var d = 'M' + pts[0].x + ' ' + pts[0].y;
    for (var i = 1; i < pts.length; i++) {
      var a = pts[i - 1];
      var b = pts[i];
      var lean = b.y < railH * 0.5 ? 1 : -1;
      d +=
        ' C ' +
        (a.x + 6 * lean) + ' ' + a.y +
        ', ' + (b.x - 6 * lean) + ' ' + b.y +
        ', ' + b.x + ' ' + b.y;
    }
    return d;
  }

  function scrollFrac() {
    var docMax = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    return Math.min(1, Math.max(0, window.scrollY / docMax));
  }

  function buildRail() {
    if (!railSvg || !railBase || !railGlow || !railNodesEl) return;
    railH = railSvg.clientHeight || 400;
    railSvg.setAttribute('viewBox', '0 0 ' + RAIL_W + ' ' + railH);

    var vh = window.innerHeight;
    var docMax = Math.max(1, document.documentElement.scrollHeight - vh);
    var fracs = [0];
    railSectionSels.forEach(function (sel) {
      var el = document.querySelector(sel);
      if (!el) return;
      var r = el.getBoundingClientRect();
      var centerDoc = r.top + window.scrollY + r.height / 2;
      fracs.push(Math.min(1, Math.max(0, (centerDoc - vh / 2) / docMax)));
    });
    fracs.push(1);
    fracs.sort(function (a, b) { return a - b; })
      .filter(function (f, i, arr) { return i === 0 || f - arr[i - 1] > 0.03; });

    var ys = fracs.map(function (f) { return f * railH; });
    var d = wavePath(ys);
    railBase.setAttribute('d', d);
    railGlow.setAttribute('d', d);

    railLen = railBase.getTotalLength();
    railGlow.style.strokeDasharray = String(railLen);
    railGlow.style.strokeDashoffset = String(railLen);

    while (railNodesEl.firstChild) railNodesEl.removeChild(railNodesEl.firstChild);
    railNodes = fracs.map(function (f) {
      var pt = railBase.getPointAtLength(Math.min(f, 0.9999) * railLen);
      var c = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      c.setAttribute('class', 'scroll-track__node');
      c.setAttribute('cx', pt.x);
      c.setAttribute('cy', pt.y);
      c.setAttribute('r', '2.6');
      c.setAttribute('vector-effect', 'non-scaling-stroke');
      railNodesEl.appendChild(c);
      return { frac: f, el: c };
    });
  }

  function updateRail() {
    if (!rail || !railLen) return;
    if (window.getComputedStyle(rail).display === 'none') return;

    var p = scrollFrac();
    railGlow.style.strokeDashoffset = String(railLen * (1 - p));

    if (railCursor && railHalo) {
      var pt = railBase.getPointAtLength(p * railLen);
      railCursor.setAttribute('cx', pt.x);
      railCursor.setAttribute('cy', pt.y);
      railHalo.setAttribute('cx', pt.x);
      railHalo.setAttribute('cy', pt.y);
    }
    if (railPct) railPct.textContent = Math.round(p * 100) + '%';

    railNodes.forEach(function (n) {
      n.el.classList.toggle('is-active', p >= n.frac - 0.02);
    });
  }

  if (rail) {
    buildRail();
    updateRail();
    anime({
      targets: rail,
      opacity: [0, 1],
      duration: 800,
      delay: 500,
      easing: 'easeOutCubic',
      complete: function () {
        rail.style.opacity = '1';
      }
    });
  }

  /* ── 3. Bidirectional section reveals ───────────────────────
     Content animates in on entry — scrolling down or up — and
     resets when the section fully leaves, so both directions get
     the same choreography. Inline transforms are cleared on
     complete so :hover transforms keep working. */

  var cardSel =
    '.paper-card, .article-card, .conference-card, .reading-row, .more';
  var partCache = new WeakMap();

  function partsOf(section) {
    if (partCache.has(section)) return partCache.get(section);
    var heading = section.querySelector('h2');
    var lead = section.querySelector('.section-lead');
    var cards;
    if (section.classList.contains('bio')) {
      cards = $$('.hero-bio > *', section);
    } else if (isHome) {
      cards = $$(cardSel, section);
    } else {
      cards = [section]; // list pages animate whole blocks
    }
    var parts = { heading: heading, lead: lead, cards: cards, anims: [] };
    partCache.set(section, parts);
    return parts;
  }

  function clearInline(el) {
    el.style.opacity = '';
    el.style.transform = '';
  }

  function finishAnim(anim) {
    anim.targets.forEach(clearInline);
  }

  function hideSection(section) {
    var p = partsOf(section);
    // Cancel in-flight reveals so they can't override the reset.
    (p.anims || []).forEach(function (a) {
      if (a) a.pause();
    });
    p.anims = [];
    [p.heading, p.lead].concat(p.cards).forEach(function (el) {
      if (!el) return;
      el.style.opacity = '0';
      el.style.transform = 'translateY(22px)';
    });
  }

  function showSection(section) {
    var p = partsOf(section);
    (p.anims || []).forEach(function (a) {
      if (a) a.pause();
    });
    p.anims = [];
    if (p.heading) {
      p.anims.push(
        anime({
          targets: p.heading,
          translateY: [16, 0],
          opacity: [0, 1],
          duration: 500,
          easing: 'easeOutCubic',
          complete: finishAnim
        })
      );
    }
    if (p.lead) {
      p.anims.push(
        anime({
          targets: p.lead,
          translateY: [12, 0],
          opacity: [0, 1],
          duration: 450,
          delay: 90,
          easing: 'easeOutCubic',
          complete: finishAnim
        })
      );
    }
    if (p.cards.length) {
      p.anims.push(
        anime({
          targets: p.cards,
          translateY: [22, 0],
          opacity: [0, 1],
          duration: 430,
          delay: anime.stagger(70, { start: p.heading ? 150 : 60 }),
          easing: 'easeOutCubic',
          complete: finishAnim
        })
      );
    }
  }

  var targets = isHome
    ? $$('.bio, .reading, .papers-preview, .articles-preview, .conferences-preview')
    : $$('.tag-group, .papers-archive, .articles-archive, .conference-grid, .tags-index').filter(
        function (el) {
          return !el.closest('.tag-group');
        }
      );

  if (targets.length) {
    var shown = new Set();
    var initialized = false;

    var sectionIO = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          var s = entry.target;
          if (entry.isIntersecting) {
            if (shown.has(s)) return;
            shown.add(s);
            // On first pass, leave already-visible sections alone (no load flash).
            if (initialized) showSection(s);
          } else {
            if (shown.has(s)) shown.delete(s);
            hideSection(s);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -60px 0px' }
    );

    targets.forEach(function (s) {
      sectionIO.observe(s);
    });

    requestAnimationFrame(function () {
      requestAnimationFrame(function () {
        initialized = true;
      });
    });
  }

  /* ── 4. Article tag chips cascade (single pages) ──────────── */

  var articleTags = $$('.post-tags .hashtag');
  if (articleTags.length) {
    anime({
      targets: articleTags,
      opacity: [0, 1],
      translateY: [6, 0],
      duration: 320,
      delay: anime.stagger(50, { start: 200 }),
      easing: 'easeOutCubic',
      complete: finishAnim
    });
  }

  /* ── Shared scroll loop (rAF-batched) ─────────────────────── */

  var ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () {
      ticking = false;
      updateHero();
      updateRail();
    });
  }

  window.addEventListener('scroll', onScroll, { passive: true });

  var resizeTicking = false;
  window.addEventListener(
    'resize',
    function () {
      if (resizeTicking) return;
      resizeTicking = true;
      requestAnimationFrame(function () {
        resizeTicking = false;
        if (rail) {
          buildRail();
          updateRail();
        }
      });
    },
    { passive: true }
  );
  }
})();
