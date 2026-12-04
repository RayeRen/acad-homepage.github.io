/* Editorial Academic Homepage Interactions
 * Security: strict textContent / dataset / classList manipulation only (no innerHTML).
 */
(function () {
  'use strict';

  var STORAGE_KEY = 'homepage-theme';

  /* 1. Theme Toggle (Light / Dark) */
  function initThemeToggle() {
    var toggleBtn = document.getElementById('theme-toggle');
    if (!toggleBtn) return;

    function applyTheme(theme, persist) {
      document.documentElement.setAttribute('data-theme', theme);
      toggleBtn.setAttribute('aria-pressed', theme === 'dark' ? 'true' : 'false');
      if (persist) {
        try {
          localStorage.setItem(STORAGE_KEY, theme);
        } catch (e) {
          // Ignore storage errors in restricted browsing modes
        }
      }
    }

    var current = document.documentElement.getAttribute('data-theme') || 'light';
    toggleBtn.setAttribute('aria-pressed', current === 'dark' ? 'true' : 'false');

    toggleBtn.addEventListener('click', function () {
      var next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      applyTheme(next, true);
    });
  }

  /* 2. Mobile Navigation Drawer */
  function initMobileNav() {
    var navToggle = document.getElementById('nav-toggle');
    var siteNav = document.getElementById('site-nav');
    if (!navToggle || !siteNav) return;

    function closeNav() {
      siteNav.classList.remove('is-open');
      navToggle.setAttribute('aria-expanded', 'false');
    }

    navToggle.addEventListener('click', function () {
      var expanded = navToggle.getAttribute('aria-expanded') === 'true';
      if (expanded) {
        closeNav();
      } else {
        siteNav.classList.add('is-open');
        navToggle.setAttribute('aria-expanded', 'true');
      }
    });

    siteNav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', closeNav);
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') closeNav();
    });
  }

  /* 3. Scroll Spy for Masthead Links (single active item) */
  function initScrollSpy() {
    var links = Array.prototype.slice.call(document.querySelectorAll('.site-nav__link'));
    if (!links.length) return;

    var items = [];
    links.forEach(function (link) {
      var href = link.getAttribute('href');
      if (href && href.charAt(0) === '#') {
        var target = document.getElementById(href.slice(1));
        if (target) items.push({ section: target, link: link });
      }
    });

    if (!items.length) return;

    function updateActive() {
      var visibleItems = items.filter(function (item) {
        return item.link.offsetParent !== null && item.section.offsetParent !== null;
      });
      if (!visibleItems.length) return;

      var scrollPos = window.scrollY + Math.min(240, Math.round(window.innerHeight * 0.28));
      var currentLink = visibleItems[0].link;

      for (var i = 0; i < visibleItems.length; i += 1) {
        var rect = visibleItems[i].section.getBoundingClientRect();
        var top = rect.top + window.scrollY;
        if (top <= scrollPos) {
          currentLink = visibleItems[i].link;
        }
      }

      // Highlight the last visible section when scrolled to bottom
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 24) {
        currentLink = visibleItems[visibleItems.length - 1].link;
      }

      links.forEach(function (link) {
        link.classList.toggle('is-active', link === currentLink);
      });
    }

    var ticking = false;
    window.addEventListener(
      'scroll',
      function () {
        if (!ticking) {
          window.requestAnimationFrame(function () {
            updateActive();
            ticking = false;
          });
          ticking = true;
        }
      },
      { passive: true }
    );
    updateActive();
  }

  /* 4. Publications Filtering, Search & Expandable Abstracts */
  function initPublications() {
    var list = document.getElementById('publications-list');
    if (!list) return;

    var cards = Array.prototype.slice.call(list.querySelectorAll('.paper-box'));
    var typeButtons = Array.prototype.slice.call(document.querySelectorAll('[data-filter-type]'));
    var yearButtons = Array.prototype.slice.call(document.querySelectorAll('[data-filter-year]'));
    var searchInput = document.getElementById('pub-search-input');
    var countEl = document.getElementById('pub-visible-count');
    var emptyEl = document.getElementById('pub-empty-state');
    var resetBtn = document.getElementById('reset-pub-filters');

    var state = {
      type: 'all',
      year: 'all',
      query: ''
    };

    function matchesYear(cardYear, filterYear) {
      if (filterYear === 'all') return true;
      if (filterYear === 'earlier') {
        var yr = parseInt(cardYear, 10);
        return !isNaN(yr) && yr <= 2023;
      }
      return cardYear === filterYear;
    }

    function applyFilters() {
      var visible = 0;
      var q = state.query.trim().toLowerCase();

      cards.forEach(function (card) {
        var typeOk = state.type === 'all' || card.dataset.type === state.type;
        var yearOk = matchesYear(card.dataset.year || '', state.year);
        var queryOk = true;
        if (q) {
          var haystack =
            (card.dataset.title || '') + ' ' +
            (card.dataset.venue || '') + ' ' +
            (card.dataset.authors || '') + ' ' +
            (card.dataset.intro || '');
          queryOk = haystack.indexOf(q) !== -1;
        }
        var show = typeOk && yearOk && queryOk;
        card.hidden = !show;
        if (show) visible += 1;
      });

      if (countEl) {
        countEl.textContent = visible + (visible === 1 ? ' paper' : ' papers');
      }
      if (emptyEl) {
        emptyEl.hidden = visible > 0;
      }
    }

    typeButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.type = btn.dataset.filterType || 'all';
        typeButtons.forEach(function (b) {
          b.classList.toggle('is-active', b === btn);
        });
        applyFilters();
      });
    });

    yearButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.year = btn.dataset.filterYear || 'all';
        yearButtons.forEach(function (b) {
          b.classList.toggle('is-active', b === btn);
        });
        applyFilters();
      });
    });

    if (searchInput) {
      searchInput.addEventListener('input', function () {
        state.query = searchInput.value;
        applyFilters();
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        state.type = 'all';
        state.year = 'all';
        state.query = '';
        if (searchInput) searchInput.value = '';
        typeButtons.forEach(function (b) {
          b.classList.toggle('is-active', b.dataset.filterType === 'all');
        });
        yearButtons.forEach(function (b) {
          b.classList.toggle('is-active', b.dataset.filterYear === 'all');
        });
        applyFilters();
      });
    }

    // Add "Show more" toggle for clamped paper abstracts
    cards.forEach(function (card) {
      var intro = card.querySelector('.paper-intro');
      if (!intro) return;
      if (intro.scrollHeight > intro.clientHeight + 4) {
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'paper-intro-toggle';
        btn.textContent = 'Read more';
        btn.setAttribute('aria-expanded', 'false');
        btn.addEventListener('click', function () {
          var expanded = intro.classList.toggle('is-expanded');
          btn.textContent = expanded ? 'Show less' : 'Read more';
          btn.setAttribute('aria-expanded', expanded ? 'true' : 'false');
        });
        intro.parentNode.insertBefore(btn, intro.nextSibling);
      }
    });
  }

  /* 5. Native <dialog> Paper Architecture Lightbox */
  function initLightbox() {
    var dialog = document.getElementById('figure-lightbox');
    if (!dialog || typeof dialog.showModal !== 'function') return;

    var imgEl = document.getElementById('lightbox-img');
    var titleEl = document.getElementById('lightbox-title');
    var venueEl = document.getElementById('lightbox-venue');
    var linkEl = document.getElementById('lightbox-link');
    var closeBtn = document.getElementById('lightbox-close');

    function isSafeHttpUrl(url) {
      if (!url) return false;
      try {
        var parsed = new URL(url, window.location.origin);
        return parsed.protocol === 'https:' || parsed.protocol === 'http:';
      } catch (e) {
        return false;
      }
    }

    document.querySelectorAll('.paper-figure-trigger').forEach(function (trigger) {
      trigger.addEventListener('click', function () {
        var src = trigger.dataset.lightboxSrc || '';
        var title = trigger.dataset.lightboxTitle || '';
        var venue = trigger.dataset.lightboxVenue || '';
        var link = trigger.dataset.lightboxLink || '';

        if (imgEl) {
          imgEl.setAttribute('src', src);
          imgEl.setAttribute('alt', title ? 'Architecture diagram: ' + title : 'Paper diagram');
        }
        if (titleEl) titleEl.textContent = title;
        if (venueEl) venueEl.textContent = venue;
        if (linkEl) {
          if (isSafeHttpUrl(link)) {
            linkEl.setAttribute('href', link);
            linkEl.hidden = false;
          } else {
            linkEl.removeAttribute('href');
            linkEl.hidden = true;
          }
        }
        dialog.showModal();
      });
    });

    if (closeBtn) {
      closeBtn.addEventListener('click', function () {
        dialog.close();
      });
    }

    // Light dismiss when clicking backdrop outside card
    dialog.addEventListener('click', function (event) {
      if (event.target === dialog) {
        dialog.close();
      }
    });
  }

  /* 6. Back to Top Button */
  function initBackToTop() {
    var btn = document.getElementById('back-to-top');
    var links = document.querySelectorAll('.js-back-to-top');

    function scrollToTop(event) {
      if (event) event.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    links.forEach(function (link) {
      link.addEventListener('click', scrollToTop);
    });

    if (!btn) return;
    btn.addEventListener('click', scrollToTop);

    function onScroll() {
      var nearFooter = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 110;
      btn.hidden = window.scrollY < 480 || nearFooter;
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* 7. Expand / Collapse Older News */
  function initNewsToggle() {
    var btn = document.getElementById('news-toggle-btn');
    if (!btn) return;
    var extras = Array.prototype.slice.call(document.querySelectorAll('.news-row--extra'));
    if (!extras.length) {
      btn.hidden = true;
      return;
    }

    var total = document.querySelectorAll('#news-list .news-row').length;
    btn.addEventListener('click', function () {
      var expanded = btn.getAttribute('aria-expanded') === 'true';
      extras.forEach(function (row) {
        row.hidden = expanded;
      });
      btn.setAttribute('aria-expanded', expanded ? 'false' : 'true');
      btn.textContent = expanded ? 'Show all news (' + total + ')' : 'Show recent news';
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    initThemeToggle();
    initMobileNav();
    initScrollSpy();
    initNewsToggle();
    initPublications();
    initLightbox();
    initBackToTop();
  });
})();
