/**
 * CircumNet Animated Portfolio Controller (aboutme.html)
 */

(function () {
  'use strict';

  var els = {
    html: document.documentElement,
    scrollProgress: document.getElementById('scroll-progress'),
    heroOrbital: document.getElementById('hero-orbital'),
    themeToggle: document.getElementById('theme-toggle'),
    footerThemeBtn: document.getElementById('footer-theme-btn'),
    mobileMenuBtn: document.getElementById('mobile-menu-btn'),
    mobileDrawer: document.getElementById('mobile-drawer'),
    roleText: document.getElementById('pf-role-text'),
    tiltCard: document.getElementById('pf-tilt-card'),
    currentYear: document.getElementById('current-year'),
    toast: document.getElementById('toast'),
    toastMessage: document.getElementById('toast-message')
  };

  var prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var toastTimer = null;
  function showToast(msg) {
    els.toastMessage.textContent = msg;
    els.toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { els.toast.hidden = true; }, 2200);
  }

  function copyText(text, successMsg) {
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(function () {
        showToast(successMsg || 'Copied');
      }).catch(function () { fallbackCopy(text, successMsg); });
    } else {
      fallbackCopy(text, successMsg);
    }
  }

  function fallbackCopy(text, successMsg) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); showToast(successMsg || 'Copied'); } catch (e) { showToast('Press Ctrl+C to copy'); }
    document.body.removeChild(ta);
  }

  /* Theme */
  function toggleTheme() {
    var next = els.html.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    els.html.setAttribute('data-theme', next);
    try { localStorage.setItem('circumnet-theme', next); } catch (e) {}
    showToast(next === 'dark' ? 'Dark theme enabled' : 'Light theme enabled');
  }
  els.themeToggle.addEventListener('click', toggleTheme);
  els.footerThemeBtn.addEventListener('click', toggleTheme);

  /* Mobile Menu */
  function setMobileMenu(open) {
    els.mobileMenuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    els.mobileMenuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    els.mobileDrawer.hidden = !open;
  }
  els.mobileMenuBtn.addEventListener('click', function () {
    setMobileMenu(els.mobileMenuBtn.getAttribute('aria-expanded') !== 'true');
  });
  els.mobileDrawer.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () { setMobileMenu(false); });
  });
  window.addEventListener('resize', function () {
    if (window.innerWidth > 768 && !els.mobileDrawer.hidden) setMobileMenu(false);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !els.mobileDrawer.hidden) setMobileMenu(false);
  });

  /* Copy Email Buttons */
  document.addEventListener('click', function (e) {
    var btn = e.target.closest('[data-copy-email]');
    if (!btn) return;
    var email = btn.getAttribute('data-copy-email');
    copyText(email, email + ' copied');
    var orig = btn.textContent;
    btn.textContent = 'Copied';
    setTimeout(function () { btn.textContent = orig; }, 1400);
  });

  /* Animated Typing Role Cycler */
  if (els.roleText && !prefersReduced) {
    var roles = [
      'Diploma in Chemical Engineering @ DSEU',
      'Research & Analysis',
      'Building Web Pages (HTML · CSS · JS · Java)',
      'Content Creator · circumnet.com',
      'Linux Enthusiast'
    ];
    var rIdx = 0;
    var cIdx = roles[0].length;
    var deleting = false;

    function tick() {
      var current = roles[rIdx];
      if (!deleting) {
        cIdx += 1;
        els.roleText.textContent = current.slice(0, cIdx);
        if (cIdx >= current.length) {
          deleting = true;
          setTimeout(tick, 1900);
          return;
        }
        setTimeout(tick, 38);
      } else {
        cIdx -= 1;
        els.roleText.textContent = current.slice(0, cIdx);
        if (cIdx <= 0) {
          deleting = false;
          rIdx = (rIdx + 1) % roles.length;
          setTimeout(tick, 320);
          return;
        }
        setTimeout(tick, 20);
      }
    }
    setTimeout(function () {
      deleting = true;
      tick();
    }, 2200);
  }

  /* Subtle 3D Tilt on Portrait Card */
  if (els.tiltCard && !prefersReduced) {
    var tiltRaf = null;
    els.tiltCard.addEventListener('pointermove', function (e) {
      if (e.pointerType !== 'mouse') return;
      if (tiltRaf) return;
      tiltRaf = requestAnimationFrame(function () {
        var rect = els.tiltCard.getBoundingClientRect();
        var px = (e.clientX - rect.left) / rect.width - 0.5;
        var py = (e.clientY - rect.top) / rect.height - 0.5;
        var rx = (-py * 7).toFixed(2);
        var ry = (px * 7).toFixed(2);
        els.tiltCard.style.transform = 'perspective(900px) rotateX(' + rx + 'deg) rotateY(' + ry + 'deg)';
        els.tiltCard.style.setProperty('--mx', ((px + 0.5) * 100).toFixed(1) + '%');
        els.tiltCard.style.setProperty('--my', ((py + 0.5) * 100).toFixed(1) + '%');
        tiltRaf = null;
      });
    });
    els.tiltCard.addEventListener('pointerleave', function () {
      els.tiltCard.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg)';
    });
  }

  /* Scroll Progress & Subtle Orbital Parallax */
  function updateScrollProgress() {
    var scrollable = document.documentElement.scrollHeight - window.innerHeight;
    var ratio = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
    els.scrollProgress.style.transform = 'scaleX(' + ratio + ')';
  }
  window.addEventListener('scroll', updateScrollProgress, { passive: true });
  updateScrollProgress();

  if (!prefersReduced && els.heroOrbital) {
    var rafId = null;
    window.addEventListener('pointermove', function (e) {
      if (rafId) return;
      rafId = requestAnimationFrame(function () {
        var nx = (e.clientX / window.innerWidth - 0.5) * 16;
        var ny = (e.clientY / window.innerHeight - 0.5) * 12;
        els.heroOrbital.style.transform = 'translate3d(' + (-nx).toFixed(1) + 'px, ' + (-ny).toFixed(1) + 'px, 0)';
        rafId = null;
      });
    }, { passive: true });
  }

  if (els.currentYear) els.currentYear.textContent = String(new Date().getFullYear());

  /* Recommendations by Me Shelf */
  (function initRecommendations() {
    var filtersEl = document.getElementById('rec-filters');
    var contentEl = document.getElementById('rec-content');
    if (!filtersEl || !contentEl) return;

    var store = window.CIRCUMNET_RECOMMENDATIONS || { categories: [], items: [] };
    var categories = Array.isArray(store.categories) ? store.categories : [];
    var items = Array.isArray(store.items) ? store.items : [];
    var activeCat = 'all';

    var catMap = {};
    categories.forEach(function (c) { catMap[c.id] = c; });

    function safeExternalUrl(url) {
      if (typeof url !== 'string') return '';
      var trimmed = url.trim();
      return /^https?:\/\//i.test(trimmed) ? trimmed : '';
    }

    function countFor(catId) {
      if (catId === 'all') return items.length;
      return items.filter(function (item) { return item.category === catId; }).length;
    }

    function makeEl(tag, className, text) {
      var node = document.createElement(tag);
      if (className) node.className = className;
      if (typeof text === 'string') node.textContent = text;
      return node;
    }

    function renderFilters() {
      filtersEl.innerHTML = '';

      var allBtn = makeEl('button', 'filter-pill' + (activeCat === 'all' ? ' active' : ''));
      allBtn.type = 'button';
      allBtn.setAttribute('role', 'tab');
      allBtn.setAttribute('aria-selected', activeCat === 'all' ? 'true' : 'false');
      allBtn.appendChild(document.createTextNode('All'));
      allBtn.appendChild(makeEl('span', 'pill-count', String(countFor('all'))));
      allBtn.addEventListener('click', function () {
        activeCat = 'all';
        renderFilters();
        renderContent();
      });
      filtersEl.appendChild(allBtn);

      categories.forEach(function (cat) {
        var btn = makeEl('button', 'filter-pill' + (activeCat === cat.id ? ' active' : ''));
        btn.type = 'button';
        btn.setAttribute('role', 'tab');
        btn.setAttribute('aria-selected', activeCat === cat.id ? 'true' : 'false');
        btn.appendChild(document.createTextNode(cat.label));
        btn.appendChild(makeEl('span', 'pill-count', String(countFor(cat.id))));
        btn.addEventListener('click', function () {
          activeCat = cat.id;
          renderFilters();
          renderContent();
        });
        filtersEl.appendChild(btn);
      });
    }

    function renderShelfOverview() {
      var grid = makeEl('div', 'rec-shelf-grid');
      categories.forEach(function (cat) {
        var card = makeEl('button', 'rec-shelf-card');
        card.type = 'button';
        card.setAttribute('aria-label', 'View ' + cat.label + ' recommendations');

        var top = makeEl('div', 'rec-shelf-top');
        top.appendChild(makeEl('span', 'mono rec-shelf-num', cat.num || ''));
        top.appendChild(makeEl('span', 'badge', 'Coming soon'));
        card.appendChild(top);

        card.appendChild(makeEl('h3', '', cat.label));
        card.appendChild(makeEl('p', '', cat.blurb || ''));
        card.appendChild(makeEl('span', 'mono rec-shelf-foot', '0 picks · Browse shelf →'));

        card.addEventListener('click', function () {
          activeCat = cat.id;
          renderFilters();
          renderContent();
        });
        grid.appendChild(card);
      });
      contentEl.appendChild(grid);
    }

    function renderEmptyCategory(cat) {
      var box = makeEl('div', 'empty-state rec-empty');
      var logo = document.createElement('img');
      logo.src = './circumnet.com.svg';
      logo.alt = '';
      logo.width = 40;
      logo.height = 40;
      logo.className = 'empty-logo';
      logo.setAttribute('aria-hidden', 'true');
      box.appendChild(logo);

      box.appendChild(makeEl('h3', '', cat ? cat.emptyTitle : 'No recommendations added yet'));
      box.appendChild(makeEl('p', '', cat ? cat.emptyDesc : 'Personal picks will appear here soon.'));

      var backBtn = makeEl('button', 'btn btn-secondary btn-sm', 'View all categories');
      backBtn.type = 'button';
      backBtn.addEventListener('click', function () {
        activeCat = 'all';
        renderFilters();
        renderContent();
      });
      box.appendChild(backBtn);
      contentEl.appendChild(box);
    }

    function renderItemsGrid(list) {
      var grid = makeEl('div', 'rec-grid');
      list.forEach(function (item) {
        var cat = catMap[item.category];
        var card = makeEl('article', 'rec-card');

        var top = makeEl('div', 'rec-card-top');
        top.appendChild(makeEl('span', 'badge', cat ? cat.label : 'More'));
        if (item.tag) {
          top.appendChild(makeEl('span', 'mono rec-card-tag', String(item.tag)));
        }
        card.appendChild(top);

        card.appendChild(makeEl('h3', '', String(item.title || 'Untitled')));
        if (item.creator) {
          card.appendChild(makeEl('p', 'mono rec-card-creator', String(item.creator)));
        }
        if (item.note) {
          card.appendChild(makeEl('p', 'rec-card-note', String(item.note)));
        }

        var safeUrl = safeExternalUrl(item.url);
        if (safeUrl) {
          var link = makeEl('a', 'mono rec-card-link', 'Open ↗');
          link.href = safeUrl;
          link.target = '_blank';
          link.rel = 'noopener noreferrer';
          card.appendChild(link);
        }

        grid.appendChild(card);
      });
      contentEl.appendChild(grid);
    }

    function renderContent() {
      contentEl.innerHTML = '';
      var filtered = activeCat === 'all'
        ? items
        : items.filter(function (item) { return item.category === activeCat; });

      if (filtered.length > 0) {
        renderItemsGrid(filtered);
      } else if (activeCat === 'all') {
        renderShelfOverview();
      } else {
        renderEmptyCategory(catMap[activeCat]);
      }

      if (!prefersReduced) {
        contentEl.classList.remove('rec-swap');
        void contentEl.offsetWidth;
        contentEl.classList.add('rec-swap');
      }
    }

    renderFilters();
    renderContent();
  })();

  /* Scroll Reveal for Timeline, Skill Bars & Cards */
  var revealEls = document.querySelectorAll('.reveal');
  if (!prefersReduced && 'IntersectionObserver' in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -24px 0px' });
    revealEls.forEach(function (el) { observer.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('is-visible'); });
  }
})();
