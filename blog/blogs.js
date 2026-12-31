/**
 * CircumNet Blogs Controller (blogs.html)
 */

(function () {
  'use strict';

  var data = window.CIRCUMNET_DATA;
  if (!data) return;

  var state = {
    category: 'All',
    query: '',
    activePostSlug: null,
    lastFocusedEl: null
  };

  var els = {
    html: document.documentElement,
    scrollProgress: document.getElementById('scroll-progress'),
    themeToggle: document.getElementById('theme-toggle'),
    footerThemeBtn: document.getElementById('footer-theme-btn'),
    headerSearchBtn: document.getElementById('header-search-btn'),
    footerSearchBtn: document.getElementById('footer-search-btn'),
    mobileMenuBtn: document.getElementById('mobile-menu-btn'),
    mobileDrawer: document.getElementById('mobile-drawer'),
    filterPills: document.getElementById('filter-pills'),
    blogSearch: document.getElementById('blog-search'),
    searchClear: document.getElementById('search-clear'),
    resultsCount: document.getElementById('results-count'),
    blogsGrid: document.getElementById('blogs-grid'),
    emptyState: document.getElementById('empty-state'),
    resetFiltersBtn: document.getElementById('reset-filters-btn'),
    currentYear: document.getElementById('current-year'),
    readerOverlay: document.getElementById('reader-overlay'),
    readerBackdrop: document.getElementById('reader-backdrop'),
    readerScroll: document.getElementById('reader-scroll'),
    readerBreadcrumb: document.getElementById('reader-breadcrumb'),
    readerMeta: document.getElementById('reader-meta'),
    readerTitle: document.getElementById('reader-title'),
    readerSummary: document.getElementById('reader-summary'),
    readerBody: document.getElementById('reader-body'),
    readerCloseBtn: document.getElementById('reader-close-btn'),
    readerShareBtn: document.getElementById('reader-share-btn'),
    pagerPrev: document.getElementById('pager-prev'),
    pagerPrevTitle: document.getElementById('pager-prev-title'),
    pagerNext: document.getElementById('pager-next'),
    pagerNextTitle: document.getElementById('pager-next-title'),
    toast: document.getElementById('toast'),
    toastMessage: document.getElementById('toast-message')
  };

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  var toastTimer = null;
  function showToast(msg) {
    els.toastMessage.textContent = msg;
    els.toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { els.toast.hidden = true; }, 2200);
  }

  function copyText(text, successMsg) {
    var message = successMsg || 'Copied to clipboard';
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(function () {
        showToast(message);
      }).catch(function () { fallbackCopy(text, message); });
    } else {
      fallbackCopy(text, message);
    }
  }

  function fallbackCopy(text, message) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); showToast(message); } catch (e) { showToast('Press Ctrl+C to copy'); }
    document.body.removeChild(ta);
  }

  function countByCategory(cat) {
    if (cat === 'All') return data.posts.length;
    return data.posts.filter(function (p) { return p.category === cat; }).length;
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

  /* Scroll Progress */
  function updateScrollProgress() {
    var scrollable = document.documentElement.scrollHeight - window.innerHeight;
    var ratio = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
    els.scrollProgress.style.transform = 'scaleX(' + ratio + ')';
  }
  window.addEventListener('scroll', updateScrollProgress, { passive: true });
  updateScrollProgress();

  /* Filters & Search */
  var categories = data.categories || ['All', 'Technology', 'Science', 'Engineering', 'Ideas'];

  function renderFilterPills() {
    els.filterPills.innerHTML = categories.map(function (cat) {
      var active = state.category === cat;
      return (
        '<button type="button" class="filter-pill' + (active ? ' active' : '') + '" data-filter-cat="' + escapeHtml(cat) + '" aria-pressed="' + (active ? 'true' : 'false') + '">' +
          '<span>' + escapeHtml(cat) + '</span>' +
          '<span class="pill-count">' + countByCategory(cat) + '</span>' +
        '</button>'
      );
    }).join('');
  }

  els.filterPills.addEventListener('click', function (e) {
    var pill = e.target.closest('[data-filter-cat]');
    if (!pill) return;
    state.category = pill.getAttribute('data-filter-cat');
    renderFilterPills();
    renderPosts();
  });

  function matchesQuery(post, q) {
    if (!q) return true;
    var needle = q.toLowerCase();
    var hay = [
      post.title,
      post.summary,
      post.category,
      post.edition,
      post.tags.join(' '),
      post.sections.map(function (s) {
        return (s.heading || '') + ' ' + (s.paragraphs ? s.paragraphs.join(' ') : '') + ' ' + (s.code ? s.code.content : '');
      }).join(' ')
    ].join(' ').toLowerCase();
    return hay.indexOf(needle) !== -1;
  }

  function renderPosts() {
    var q = state.query.trim();
    var filtered = data.posts.filter(function (post) {
      return (state.category === 'All' || post.category === state.category) && matchesQuery(post, q);
    });

    var noun = filtered.length === 1 ? 'post' : 'posts';
    if (state.category === 'All' && !q) {
      els.resultsCount.textContent = 'Showing all ' + filtered.length + ' ' + noun + ' in blogs';
    } else {
      var parts = [];
      if (state.category !== 'All') parts.push('category "' + state.category + '"');
      if (q) parts.push('query "' + q + '"');
      els.resultsCount.textContent = filtered.length + ' ' + noun + ' matching ' + parts.join(' & ');
    }

    if (filtered.length === 0) {
      els.blogsGrid.innerHTML = '';
      els.emptyState.hidden = false;
      return;
    }

    els.emptyState.hidden = true;
    els.blogsGrid.innerHTML = filtered.map(function (post) {
      var tagsHtml = post.tags.slice(0, 3).map(function (t) {
        return '<span class="tag-chip">#' + escapeHtml(t) + '</span>';
      }).join('');
      return (
        '<button type="button" class="article-card" data-open-post="' + escapeHtml(post.slug) + '">' +
          '<div class="article-card-top">' +
            '<span class="badge">' + escapeHtml(post.category) + '</span>' +
            '<span class="mono meta-text">' + escapeHtml(post.readTime) + '</span>' +
          '</div>' +
          '<h3 class="article-card-title">' + escapeHtml(post.title) + '</h3>' +
          '<p class="article-card-excerpt">' + escapeHtml(post.summary) + '</p>' +
          '<div class="article-tags">' + tagsHtml + '</div>' +
          '<div class="article-card-footer">' +
            '<span class="mono">' + escapeHtml(post.edition) + '</span>' +
            '<span class="article-card-action">Read <span aria-hidden="true">&rarr;</span></span>' +
          '</div>' +
        '</button>'
      );
    }).join('');
  }

  els.blogSearch.addEventListener('input', function () {
    state.query = els.blogSearch.value;
    els.searchClear.hidden = !state.query;
    renderPosts();
  });

  els.searchClear.addEventListener('click', function () {
    state.query = '';
    els.blogSearch.value = '';
    els.searchClear.hidden = true;
    els.blogSearch.focus();
    renderPosts();
  });

  els.resetFiltersBtn.addEventListener('click', function () {
    state.category = 'All';
    state.query = '';
    els.blogSearch.value = '';
    els.searchClear.hidden = true;
    renderFilterPills();
    renderPosts();
  });

  function jumpToSearch() {
    els.blogSearch.scrollIntoView({ behavior: 'smooth', block: 'center' });
    setTimeout(function () { els.blogSearch.focus({ preventScroll: true }); }, 260);
  }
  els.headerSearchBtn.addEventListener('click', jumpToSearch);
  els.footerSearchBtn.addEventListener('click', jumpToSearch);

  renderFilterPills();
  renderPosts();

  /* Blog Reader Drawer */
  function renderPostBody(post) {
    return post.sections.map(function (sec) {
      var html = '';
      if (sec.heading) html += '<h3>' + escapeHtml(sec.heading) + '</h3>';
      if (sec.paragraphs) sec.paragraphs.forEach(function (p) { html += '<p>' + escapeHtml(p) + '</p>'; });
      if (sec.code) {
        html += (
          '<div class="code-block-wrap">' +
            '<div class="code-block-head">' +
              '<span>' + escapeHtml(sec.code.label) + '</span>' +
              '<button type="button" class="code-block-copy" data-copy-code="' + escapeHtml(sec.code.content) + '">Copy</button>' +
            '</div>' +
            '<pre><code>' + escapeHtml(sec.code.content) + '</code></pre>' +
          '</div>'
        );
      }
      if (sec.paragraphsAfter) sec.paragraphsAfter.forEach(function (p) { html += '<p>' + escapeHtml(p) + '</p>'; });
      if (sec.bullets) {
        html += '<ul>' + sec.bullets.map(function (b) { return '<li>' + escapeHtml(b) + '</li>'; }).join('') + '</ul>';
      }
      if (sec.callout) {
        html += '<div class="reader-callout"><strong>Note:</strong> ' + escapeHtml(sec.callout) + '</div>';
      }
      return html;
    }).join('');
  }

  function openPost(slug, updateHash) {
    var idx = data.posts.findIndex(function (p) { return p.slug === slug; });
    if (idx === -1) return;
    var post = data.posts[idx];
    if (!state.activePostSlug) state.lastFocusedEl = document.activeElement;
    state.activePostSlug = slug;

    els.readerBreadcrumb.textContent = 'Blogs / ' + post.category;
    els.readerMeta.innerHTML =
      '<span class="badge">' + escapeHtml(post.category) + '</span>' +
      '<span class="mono meta-text">' + escapeHtml(post.edition) + '</span>' +
      '<span class="mono meta-text">' + escapeHtml(post.readTime) + '</span>';
    els.readerTitle.textContent = post.title;
    els.readerSummary.textContent = post.summary;
    els.readerBody.innerHTML = renderPostBody(post);

    var prevPost = data.posts[(idx - 1 + data.posts.length) % data.posts.length];
    var nextPost = data.posts[(idx + 1) % data.posts.length];
    els.pagerPrev.dataset.slug = prevPost.slug;
    els.pagerPrevTitle.textContent = prevPost.title;
    els.pagerNext.dataset.slug = nextPost.slug;
    els.pagerNextTitle.textContent = nextPost.title;

    els.readerOverlay.hidden = false;
    document.body.classList.add('reader-open');
    els.readerScroll.scrollTop = 0;
    els.readerCloseBtn.focus();

    if (updateHash !== false) {
      try { history.replaceState(null, '', '#blog/' + encodeURIComponent(slug)); } catch (e) {}
    }
  }

  function closeReader(updateHash) {
    if (els.readerOverlay.hidden) return;
    els.readerOverlay.hidden = true;
    document.body.classList.remove('reader-open');
    state.activePostSlug = null;
    if (updateHash !== false) {
      try { history.replaceState(null, '', window.location.pathname + window.location.search); } catch (e) {}
    }
    if (state.lastFocusedEl && typeof state.lastFocusedEl.focus === 'function') {
      state.lastFocusedEl.focus();
      state.lastFocusedEl = null;
    }
  }

  document.addEventListener('click', function (e) {
    var trigger = e.target.closest('[data-open-post]');
    if (!trigger) return;
    e.preventDefault();
    openPost(trigger.getAttribute('data-open-post'));
  });

  var featuredCard = document.getElementById('featured-article');
  if (featuredCard) {
    featuredCard.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openPost(featuredCard.getAttribute('data-open-post'));
      }
    });
  }

  els.readerBody.addEventListener('click', function (e) {
    var btn = e.target.closest('[data-copy-code]');
    if (!btn) return;
    copyText(btn.getAttribute('data-copy-code'), 'Snippet copied');
    btn.textContent = 'Copied';
    setTimeout(function () { btn.textContent = 'Copy'; }, 1400);
  });

  els.pagerPrev.addEventListener('click', function () { openPost(els.pagerPrev.dataset.slug); });
  els.pagerNext.addEventListener('click', function () { openPost(els.pagerNext.dataset.slug); });
  els.readerCloseBtn.addEventListener('click', function () { closeReader(); });
  els.readerBackdrop.addEventListener('click', function () { closeReader(); });

  els.readerShareBtn.addEventListener('click', function () {
    if (!state.activePostSlug) return;
    var url = window.location.href.split('#')[0] + '#blog/' + encodeURIComponent(state.activePostSlug);
    copyText(url, 'Blog link copied');
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      if (!els.readerOverlay.hidden) closeReader();
      else if (!els.mobileDrawer.hidden) setMobileMenu(false);
      return;
    }
    var tag = document.activeElement ? document.activeElement.tagName : '';
    if (e.key === '/' && tag !== 'INPUT' && tag !== 'TEXTAREA' && els.readerOverlay.hidden) {
      e.preventDefault();
      jumpToSearch();
    }
  });

  function checkHashRoute() {
    var hash = window.location.hash || '';
    if (hash.indexOf('#blog/') === 0) {
      openPost(decodeURIComponent(hash.slice(6)), false);
    }
  }
  window.addEventListener('hashchange', checkHashRoute);
  checkHashRoute();

  if (els.currentYear) els.currentYear.textContent = String(new Date().getFullYear());

  var prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var revealEls = document.querySelectorAll('.reveal');
  if (!prefersReduced && 'IntersectionObserver' in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -32px 0px' });
    revealEls.forEach(function (el) { observer.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('is-visible'); });
  }
})();
