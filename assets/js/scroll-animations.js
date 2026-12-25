(function () {
  'use strict';

  // Safety net: if anything below throws or the engine is missing, never leave
  // content hidden — drop the pre-hide flag AND clear any inline styles the
  // animation layer wrote, so the page renders fully static.
  function disarm() {
    document.documentElement.removeAttribute('data-reveal-ready');
    Array.prototype.forEach.call(
      document.querySelectorAll(
        '.hero-title, .hero-tagline, .hero-media img, .hero-bio, .scroll-hint, ' +
          '.reading h2, .reading .section-lead, .reading-row, .more, ' +
          '.paper-card, .article-card, .conference-card, .tag-group, .tags-index'
      ),
      function (el) {
        el.style.opacity = '';
        el.style.transform = '';
      }
    );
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

    /* ── 1. Hero entrance: name → big photo → tagline → details ─────── */

    var hero = exists('.hero');
    var heroMedia = exists('.hero-media');
    var hint = exists('.scroll-hint');
    var hintReady = false;

    if (hero) {
      var title = hero.querySelector('.hero-title');
      var photo = hero.querySelector('.hero-media img');
      var tagline = hero.querySelector('.hero-tagline');
      var bio = hero.querySelector('.hero-bio');

      [title, photo, tagline, bio].forEach(function (el) {
        if (!el) return;
        el.style.opacity = '0';
        el.style.transform = 'translateY(24px)';
      });
      if (hint) hint.style.opacity = '0';

      anime
        .timeline({ easing: 'easeOutCubic' })
        .add({ targets: title, translateY: [24, 0], opacity: [0, 1], duration: 600 }, 100)
        .add(
          {
            targets: photo,
            translateY: [30, 0],
            scale: [0.94, 1],
            opacity: [0, 1],
            duration: 750
          },
          220
        )
        .add({ targets: tagline, translateY: [16, 0], opacity: [0, 1], duration: 500 }, 420)
        .add({ targets: bio, translateY: [18, 0], opacity: [0, 1], duration: 550 }, 540)
        .add({ targets: hint, opacity: 0.9, duration: 500 }, 900)
        .finished.then(function () {
          hintReady = true;
          updateHero();
        });
    }

    /* Photo is the opening act: it grows into view and fades away as soon
       as scrolling starts; the hint persists until the page bottom. */
    function updateHero() {
      if (!hero) return;
      var vh = window.innerHeight;

      if (heroMedia) {
        var p = Math.min(1, window.scrollY / (vh * 0.4));
        heroMedia.style.transform =
          'translateY(' + -50 * p + 'px) scale(' + (1 + 0.22 * p) + ')';
        heroMedia.style.opacity = String(Math.max(0, 1 - p * 1.05));
      }

      if (hint && hintReady) {
        var docMax = Math.max(1, document.documentElement.scrollHeight - vh);
        var roomLeft = docMax - window.scrollY;
        hint.style.opacity = String(0.9 * Math.min(1, Math.max(0, roomLeft / 220)));
        hint.style.pointerEvents = roomLeft < 40 ? 'none' : '';
      }
    }

    if (hint) {
      hint.addEventListener('click', function () {
        window.scrollBy({
          top: Math.round(window.innerHeight * 0.85),
          behavior: 'smooth'
        });
      });
    }

    /* ── 2. Bidirectional section reveals ─────────────────────────────
       Content animates in on entry — scrolling down or up — and resets
       when the section fully leaves, so both directions get the same
       choreography. Inline transforms are cleared on complete so
       :hover transforms keep working. */

    var cardSel =
      '.paper-card, .article-card, .conference-card, .reading-row, .more';
    var partCache = new WeakMap();

    function partsOf(section) {
      if (partCache.has(section)) return partCache.get(section);
      var heading = section.querySelector('h2');
      var lead = section.querySelector('.section-lead');
      var cards = isHome ? $$(cardSel, section) : [section];
      var parts = { heading: heading, lead: lead, cards: cards, anims: [] };
      partCache.set(section, parts);
      return parts;
    }

    function clearInline(el) {
      el.style.opacity = '';
      el.style.transform = '';
    }

    // anime v3: complete callbacks get the instance — resolved elements live in
    // anim.animatables[i].target (there is NO anim.targets; touching it throws
    // and kills anime's shared RAF ticker, freezing every animation).
    function finishAnim(anim) {
      (anim.animatables || []).forEach(function (a) {
        clearInline(a.target);
      });
    }

    function hideSection(section) {
      var p = partsOf(section);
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
      ? $$('.reading, .papers-preview, .articles-preview, .conferences-preview')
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
            try {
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
            } catch (err) {
              // Never let one section break the others — unstick it visibly.
              clearInline(entry.target);
              $$('.paper-card, .article-card, .conference-card, .reading-row, .more, h2, .section-lead', entry.target).forEach(clearInline);
              if (window.console && console.warn) console.warn('[scroll-animations]', err);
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

    /* ── 3. Article tag chips cascade (single pages) ─────────────────── */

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

    /* ── Shared scroll loop (rAF-batched) ─────────────────────────────── */

    var ticking = false;
    function onScroll() {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(function () {
        ticking = false;
        updateHero();
      });
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', updateHero, { passive: true });
    updateHero();
  }
})();
