/**
 * CircumNet Job Alerts & Exam Analytics Controller (job-alerts.html)
 */

(function () {
  'use strict';

  var store = window.CIRCUMNET_EXAMS || { qualifications: [], bodies: [], streams: [], exams: [] };
  var exams = Array.isArray(store.exams) ? store.exams : [];
  var qualifications = Array.isArray(store.qualifications) ? store.qualifications : [];
  var bodies = Array.isArray(store.bodies) ? store.bodies : [];
  var streams = Array.isArray(store.streams) ? store.streams : [];

  var qualLabelMap = {};
  qualifications.forEach(function (q) { qualLabelMap[q.id] = q.label; });

  var state = {
    qual: 'all',
    body: 'all',
    stream: 'all',
    sort: 'default',
    query: '',
    chartMode: 'applicants',
    activeExamId: null,
    lastFocusedEl: null
  };

  var els = {
    html: document.documentElement,
    scrollProgress: document.getElementById('scroll-progress'),
    themeToggle: document.getElementById('theme-toggle'),
    footerThemeBtn: document.getElementById('footer-theme-btn'),
    mobileMenuBtn: document.getElementById('mobile-menu-btn'),
    mobileDrawer: document.getElementById('mobile-drawer'),
    currentYear: document.getElementById('current-year'),
    toast: document.getElementById('toast'),
    toastMessage: document.getElementById('toast-message'),
    // Overview chart
    chartTabs: document.querySelectorAll('[data-chart-mode]'),
    overviewChart: document.getElementById('overview-chart'),
    ovLegend: document.getElementById('ov-legend'),
    ovFootnote: document.getElementById('ov-footnote'),
    // Filters & list
    qualPills: document.getElementById('qual-pills'),
    bodySelect: document.getElementById('filter-body'),
    streamSelect: document.getElementById('filter-stream'),
    sortSelect: document.getElementById('sort-exams'),
    searchInput: document.getElementById('exam-search'),
    searchClear: document.getElementById('exam-search-clear'),
    resultsCount: document.getElementById('exam-results-count'),
    examsGrid: document.getElementById('exams-grid'),
    emptyState: document.getElementById('exam-empty-state'),
    resetBtn: document.getElementById('exam-reset-btn'),
    // Summary KPIs
    kpiTotal: document.getElementById('kpi-total-exams'),
    kpiVerified: document.getElementById('kpi-verified-exams'),
    kpiBodies: document.getElementById('kpi-total-bodies'),
    // Drawer
    overlay: document.getElementById('exam-overlay'),
    backdrop: document.getElementById('exam-backdrop'),
    drawerScroll: document.getElementById('exam-drawer-scroll'),
    breadcrumb: document.getElementById('exam-drawer-breadcrumb'),
    badges: document.getElementById('exam-drawer-badges'),
    title: document.getElementById('exam-drawer-title'),
    sub: document.getElementById('exam-drawer-sub'),
    body: document.getElementById('exam-drawer-body'),
    closeBtn: document.getElementById('exam-close-btn'),
    shareBtn: document.getElementById('exam-share-btn'),
    prevBtn: document.getElementById('exam-prev-btn'),
    prevTitle: document.getElementById('exam-prev-title'),
    nextBtn: document.getElementById('exam-next-btn'),
    nextTitle: document.getElementById('exam-next-title'),
    // Alerts form
    form: document.getElementById('alert-form'),
    emailInput: document.getElementById('alert-email'),
    feedback: document.getElementById('alert-feedback')
  };

  var prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function makeEl(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (typeof text === 'string') node.textContent = text;
    return node;
  }

  function safeUrl(url) {
    if (typeof url !== 'string') return '';
    var trimmed = url.trim();
    return /^https?:\/\//i.test(trimmed) ? trimmed : '';
  }

  function fmtNum(n, approx) {
    if (typeof n !== 'number' || !isFinite(n)) return '—';
    var prefix = approx ? '~' : '';
    if (n >= 10000000) return prefix + (n / 10000000).toFixed(2).replace(/\.00$/, '') + ' Cr';
    if (n >= 100000) return prefix + (n / 100000).toFixed(2).replace(/\.?0+$/, '') + ' L';
    return prefix + n.toLocaleString('en-IN');
  }

  function fmtFull(n, approx) {
    if (typeof n !== 'number' || !isFinite(n)) return 'Not published';
    return (approx ? '~' : '') + n.toLocaleString('en-IN');
  }

  function hasAnyStats(exam) {
    return (
      typeof exam.applied === 'number' ||
      typeof exam.appeared === 'number' ||
      typeof exam.qualified === 'number' ||
      typeof exam.finalSelected === 'number' ||
      typeof exam.scoreRequired === 'number'
    );
  }

  function cutoffPct(exam) {
    if (typeof exam.scoreRequired === 'number' && typeof exam.scoreMax === 'number' && exam.scoreMax > 0) {
      return (exam.scoreRequired / exam.scoreMax) * 100;
    }
    return null;
  }

  /* Toast & Copy */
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

  /* Scroll Progress */
  function updateScrollProgress() {
    var scrollable = document.documentElement.scrollHeight - window.innerHeight;
    var ratio = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
    els.scrollProgress.style.transform = 'scaleX(' + ratio + ')';
  }
  window.addEventListener('scroll', updateScrollProgress, { passive: true });
  updateScrollProgress();

  if (els.currentYear) els.currentYear.textContent = String(new Date().getFullYear());

  /* KPIs */
  if (els.kpiTotal) els.kpiTotal.textContent = String(exams.length);
  if (els.kpiVerified) els.kpiVerified.textContent = String(exams.filter(hasAnyStats).length);
  if (els.kpiBodies) {
    var bodySet = {};
    exams.forEach(function (e) { bodySet[e.body] = true; });
    els.kpiBodies.textContent = String(Object.keys(bodySet).length);
  }

  /* Populate Select Controls */
  function populateSelect(selectEl, items) {
    if (!selectEl) return;
    selectEl.innerHTML = '';
    items.forEach(function (opt) {
      var o = document.createElement('option');
      o.value = opt.id;
      o.textContent = opt.label;
      selectEl.appendChild(o);
    });
  }
  populateSelect(els.bodySelect, bodies);
  populateSelect(els.streamSelect, streams);

  /* Qualification Pills */
  function countForQual(qId) {
    if (qId === 'all') return exams.length;
    return exams.filter(function (ex) { return ex.quals.indexOf(qId) !== -1; }).length;
  }

  function renderQualPills() {
    if (!els.qualPills) return;
    els.qualPills.innerHTML = '';
    qualifications.forEach(function (q) {
      var btn = makeEl('button', 'filter-pill' + (state.qual === q.id ? ' active' : ''));
      btn.type = 'button';
      btn.setAttribute('aria-pressed', state.qual === q.id ? 'true' : 'false');
      btn.appendChild(document.createTextNode(q.label));
      btn.appendChild(makeEl('span', 'pill-count', String(countForQual(q.id))));
      btn.addEventListener('click', function () {
        state.qual = q.id;
        renderQualPills();
        renderExams();
      });
      els.qualPills.appendChild(btn);
    });
  }

  /* Overview Comparison Chart */
  var MONTH_NAMES = ['Jan 2027', 'Feb 2027', 'Mar 2027', 'Apr 2027', 'May 2027', 'Jun 2027', 'Jul 2027', 'Aug 2027', 'Sep 2027', 'Oct 2027', 'Nov 2027', 'Dec 2027'];

  function cadenceBadgeLabel(c) {
    if (c === 'official-2027') return 'Official 2027 Calendar';
    if (c === 'biannual') return 'Biannual (5-Yr Pattern)';
    if (c === 'annual') return 'Annual (5-Yr Pattern)';
    if (c === 'rolling') return 'Rolling Year-Round';
    return 'Periodic / Vacancy-based';
  }

  function renderOverviewChart() {
    if (!els.overviewChart) return;
    els.overviewChart.innerHTML = '';

    var mode = state.chartMode;
    if (els.ovLegend) {
      if (mode === 'calendar') {
        els.ovLegend.innerHTML =
          '<span class="ov-leg-item"><i class="ov-dot ov-dot-score" aria-hidden="true"></i>Official 2027 Calendar</span>' +
          '<span class="ov-leg-item"><i class="ov-dot ov-dot-applied" aria-hidden="true"></i>Estimated (2022–26 Pattern)</span>' +
          '<span class="ov-leg-item"><i class="ov-dot ov-dot-appeared" aria-hidden="true"></i>Rolling / Periodic</span>' +
          '<span class="ov-leg-hint">Click any exam chip to inspect 5-yr history &amp; cutoffs &rarr;</span>';
      } else {
        els.ovLegend.innerHTML =
          '<span class="ov-leg-item"><i class="ov-dot ov-dot-applied" aria-hidden="true"></i>Applied</span>' +
          '<span class="ov-leg-item"><i class="ov-dot ov-dot-appeared" aria-hidden="true"></i>Appeared</span>' +
          '<span class="ov-leg-item"><i class="ov-dot ov-dot-score" aria-hidden="true"></i>Score % (UR / Qualifying)</span>' +
          '<span class="ov-leg-hint">Click any row to open full exam graph &rarr;</span>';
      }
    }
    if (els.ovFootnote) {
      els.ovFootnote.textContent = mode === 'calendar'
        ? '2027–28 session opening windows are based on published 2027 calendars (UPSC) and 2022–2026 official notification months. Always confirm exact dates on the issuing portal.'
        : 'Only exams with published official / PIB / RTI figures are plotted above. Exams with zone-wise or unpublished totals are clearly marked inside the directory below.';
    }

    var rows;
    if (mode === 'calendar') {
      var grid = makeEl('div', 'cal-grid');
      MONTH_NAMES.forEach(function (mLabel, idx) {
        var mNum = idx + 1;
        var matched = exams.filter(function (ex) {
          return Array.isArray(ex.openMonths) && ex.openMonths.indexOf(mNum) !== -1;
        });
        var cell = makeEl('div', 'cal-cell');
        var head = makeEl('div', 'cal-cell-head');
        head.appendChild(makeEl('span', 'mono cal-month', mLabel));
        head.appendChild(makeEl('span', 'mono cal-count', String(matched.length)));
        cell.appendChild(head);

        var chips = makeEl('div', 'cal-chips');
        if (matched.length === 0) {
          chips.appendChild(makeEl('span', 'mono cal-empty', 'No fixed annual opens'));
        } else {
          matched.forEach(function (ex) {
            var cls = 'cal-chip ' + (ex.cadence === 'official-2027' ? 'is-official' : 'is-est');
            var btn = makeEl('button', cls, ex.shortName);
            btn.type = 'button';
            btn.title = ex.name + ' — ' + ex.open2728;
            btn.addEventListener('click', function () { openDrawer(ex.id, btn); });
            chips.appendChild(btn);
          });
        }
        cell.appendChild(chips);
        grid.appendChild(cell);
      });
      els.overviewChart.appendChild(grid);

      var flexible = exams.filter(function (ex) {
        return !Array.isArray(ex.openMonths) || ex.openMonths.length === 0;
      });
      if (flexible.length > 0) {
        var flexWrap = makeEl('div', 'cal-flex-box');
        var flexHead = makeEl('div', 'cal-cell-head');
        flexHead.appendChild(makeEl('span', 'mono cal-month', 'Rolling & Periodic (No Fixed Annual Month — Monitor Portal)'));
        flexHead.appendChild(makeEl('span', 'mono cal-count', String(flexible.length) + ' exams'));
        flexWrap.appendChild(flexHead);
        var flexChips = makeEl('div', 'cal-chips');
        flexible.forEach(function (ex) {
          var btn = makeEl('button', 'cal-chip is-flex', ex.shortName);
          btn.type = 'button';
          btn.title = ex.name + ' — ' + ex.open2728;
          btn.addEventListener('click', function () { openDrawer(ex.id, btn); });
          flexChips.appendChild(btn);
        });
        flexWrap.appendChild(flexChips);
        els.overviewChart.appendChild(flexWrap);
      }
      return;
    }

    if (mode === 'applicants') {
      rows = exams.filter(function (e) { return typeof e.applied === 'number'; })
        .slice()
        .sort(function (a, b) { return b.applied - a.applied; });
      var maxVal = rows.length ? rows[0].applied : 1;

      rows.forEach(function (ex) {
        var row = makeEl('button', 'ov-row');
        row.type = 'button';
        row.setAttribute('aria-label', 'Inspect ' + ex.name + ' graph and cutoffs');

        var label = makeEl('div', 'ov-label');
        label.appendChild(makeEl('span', 'ov-name', ex.shortName));
        label.appendChild(makeEl('span', 'mono ov-cycle', ex.cycle));
        row.appendChild(label);

        var trackWrap = makeEl('div', 'ov-bars');

        var appliedPct = Math.max(2, (ex.applied / maxVal) * 100);
        var b1 = makeEl('div', 'ov-bar-line');
        var f1 = makeEl('span', 'ov-bar ov-bar-applied');
        f1.style.width = appliedPct.toFixed(1) + '%';
        b1.appendChild(f1);
        b1.appendChild(makeEl('span', 'mono ov-val', fmtNum(ex.applied, ex.appliedApprox)));
        trackWrap.appendChild(b1);

        if (typeof ex.appeared === 'number') {
          var appPct = Math.max(2, (ex.appeared / maxVal) * 100);
          var b2 = makeEl('div', 'ov-bar-line');
          var f2 = makeEl('span', 'ov-bar ov-bar-appeared');
          f2.style.width = appPct.toFixed(1) + '%';
          b2.appendChild(f2);
          b2.appendChild(makeEl('span', 'mono ov-val', fmtNum(ex.appeared, ex.appearedApprox) + ' sat'));
          trackWrap.appendChild(b2);
        } else {
          var b2n = makeEl('div', 'ov-bar-line');
          b2n.appendChild(makeEl('span', 'mono ov-val ov-muted', 'Appeared: not published'));
          trackWrap.appendChild(b2n);
        }

        row.appendChild(trackWrap);
        row.addEventListener('click', function () { openDrawer(ex.id, row); });
        els.overviewChart.appendChild(row);
      });
    } else {
      rows = exams.filter(function (e) { return cutoffPct(e) !== null; })
        .slice()
        .sort(function (a, b) { return cutoffPct(b) - cutoffPct(a); });

      rows.forEach(function (ex) {
        var pct = cutoffPct(ex);
        var row = makeEl('button', 'ov-row');
        row.type = 'button';
        row.setAttribute('aria-label', 'Inspect ' + ex.name + ' cutoff details');

        var label = makeEl('div', 'ov-label');
        label.appendChild(makeEl('span', 'ov-name', ex.shortName));
        label.appendChild(makeEl('span', 'mono ov-cycle', ex.scoreStage));
        row.appendChild(label);

        var trackWrap = makeEl('div', 'ov-bars');
        var b1 = makeEl('div', 'ov-bar-line');
        var f1 = makeEl('span', 'ov-bar ov-bar-score');
        f1.style.width = Math.max(3, Math.min(100, pct)).toFixed(1) + '%';
        b1.appendChild(f1);
        b1.appendChild(makeEl('span', 'mono ov-val', ex.scoreRequired + ' / ' + ex.scoreMax + ' (' + pct.toFixed(1) + '%)'));
        trackWrap.appendChild(b1);
        row.appendChild(trackWrap);

        row.addEventListener('click', function () { openDrawer(ex.id, row); });
        els.overviewChart.appendChild(row);
      });
    }
  }

  els.chartTabs.forEach(function (btn) {
    btn.addEventListener('click', function () {
      state.chartMode = btn.getAttribute('data-chart-mode');
      els.chartTabs.forEach(function (t) {
        var active = t === btn;
        t.classList.toggle('active', active);
        t.setAttribute('aria-selected', active ? 'true' : 'false');
      });
      renderOverviewChart();
    });
  });

  /* Filtering & Sorting */
  function getFilteredExams() {
    var q = state.query.trim().toLowerCase();
    var list = exams.filter(function (ex) {
      if (state.qual !== 'all' && ex.quals.indexOf(state.qual) === -1) return false;
      if (state.body !== 'all' && ex.body !== state.body) return false;
      if (state.stream !== 'all') {
        if (state.stream === 'iti-trade') {
          if (ex.quals.indexOf('iti') === -1) return false;
        } else if (state.stream === 'science') {
          if (ex.streamLabel.toLowerCase().indexOf('sci') === -1 && ex.streamLabel.toLowerCase().indexOf('pcm') === -1 && ex.stream !== 'any') return false;
        } else if (ex.stream !== state.stream) {
          return false;
        }
      }
      if (q) {
        var hay = [
          ex.name, ex.shortName, ex.body, ex.streamLabel, ex.posts, ex.cycle, ex.stages,
          ex.open2728 || '', ex.history5y || '', ex.cadence || '',
          ex.quals.map(function (id) { return qualLabelMap[id] || id; }).join(' ')
        ].join(' ').toLowerCase();
        if (hay.indexOf(q) === -1) return false;
      }
      return true;
    });

    if (state.sort === 'window-asc') {
      list.sort(function (a, b) {
        return (a.openMonthRank || 14) - (b.openMonthRank || 14) || a.name.localeCompare(b.name);
      });
    } else if (state.sort === 'name-asc') {
      list.sort(function (a, b) { return a.name.localeCompare(b.name); });
    } else if (state.sort === 'body-asc') {
      list.sort(function (a, b) { return a.body.localeCompare(b.body) || a.name.localeCompare(b.name); });
    } else if (state.sort === 'qual-asc') {
      list.sort(function (a, b) { return a.minQualRank - b.minQualRank || a.name.localeCompare(b.name); });
    } else if (state.sort === 'applicants-desc') {
      list.sort(function (a, b) {
        var av = typeof a.applied === 'number' ? a.applied : -1;
        var bv = typeof b.applied === 'number' ? b.applied : -1;
        return bv - av || a.name.localeCompare(b.name);
      });
    } else if (state.sort === 'cutoff-desc') {
      list.sort(function (a, b) {
        var av = cutoffPct(a);
        var bv = cutoffPct(b);
        return (bv !== null ? bv : -1) - (av !== null ? av : -1) || a.name.localeCompare(b.name);
      });
    }
    return list;
  }

  function makeMiniBar(label, valueText, widthPct, toneClass, isMissing) {
    var row = makeEl('div', 'exam-mini-row');
    row.appendChild(makeEl('span', 'mono exam-mini-lbl', label));
    var track = makeEl('div', 'exam-mini-track');
    if (!isMissing && widthPct !== null) {
      var fill = makeEl('span', 'exam-mini-fill ' + toneClass);
      fill.style.width = Math.max(4, Math.min(100, widthPct)).toFixed(1) + '%';
      track.appendChild(fill);
    }
    row.appendChild(track);
    row.appendChild(makeEl('span', 'mono exam-mini-val' + (isMissing ? ' is-missing' : ''), valueText));
    return row;
  }

  function renderExams() {
    var list = getFilteredExams();
    if (els.resultsCount) {
      els.resultsCount.textContent = 'Showing ' + list.length + ' of ' + exams.length + ' exams' +
        (state.qual !== 'all' ? ' · ' + (qualLabelMap[state.qual] || state.qual) : '');
    }

    if (!els.examsGrid || !els.emptyState) return;
    els.examsGrid.innerHTML = '';

    if (list.length === 0) {
      els.emptyState.hidden = false;
      return;
    }
    els.emptyState.hidden = true;

    list.forEach(function (ex) {
      var card = makeEl('article', 'exam-card');

      // Top badge row
      var top = makeEl('div', 'exam-card-top');
      var leftBadges = makeEl('div', 'exam-badges');
      leftBadges.appendChild(makeEl('span', 'badge badge-solid', ex.body));
      ex.quals.forEach(function (qId) {
        leftBadges.appendChild(makeEl('span', 'badge', qualLabelMap[qId] || qId));
      });
      top.appendChild(leftBadges);
      top.appendChild(makeEl('span', 'mono exam-cycle', ex.cycle));
      card.appendChild(top);

      // Title & stream/posts
      card.appendChild(makeEl('h3', 'exam-card-title', ex.name));
      card.appendChild(makeEl('p', 'mono exam-card-stream', ex.streamLabel));
      card.appendChild(makeEl('p', 'exam-card-posts', ex.posts));

      // Mini Funnel Graph (Applied / Appeared / Qualified)
      var graphBox = makeEl('div', 'exam-graph-box');
      var hasBase = typeof ex.applied === 'number' && ex.applied > 0;
      var qNum = typeof ex.qualified === 'number' ? ex.qualified : (typeof ex.finalSelected === 'number' ? ex.finalSelected : null);
      var qApprox = typeof ex.qualified === 'number' ? ex.qualifiedApprox : ex.finalSelectedApprox;
      var qLbl = typeof ex.qualified === 'number' ? 'Qual.' : (typeof ex.finalSelected === 'number' ? 'Sel.' : 'Qual.');

      graphBox.appendChild(makeMiniBar(
        'Applied',
        typeof ex.applied === 'number' ? fmtNum(ex.applied, ex.appliedApprox) : 'N/A',
        hasBase ? 100 : null,
        'fill-applied',
        typeof ex.applied !== 'number'
      ));
      graphBox.appendChild(makeMiniBar(
        'Sat',
        typeof ex.appeared === 'number' ? fmtNum(ex.appeared, ex.appearedApprox) : 'N/A',
        hasBase && typeof ex.appeared === 'number' ? (ex.appeared / ex.applied) * 100 : null,
        'fill-appeared',
        typeof ex.appeared !== 'number'
      ));
      graphBox.appendChild(makeMiniBar(
        qLbl,
        qNum !== null ? fmtNum(qNum, qApprox) : 'N/A',
        hasBase && qNum !== null ? (qNum / ex.applied) * 100 : null,
        'fill-qualified',
        qNum === null
      ));
      card.appendChild(graphBox);

      // Score Gauge
      var scoreBox = makeEl('div', 'exam-score-box');
      var pct = cutoffPct(ex);
      var sTop = makeEl('div', 'exam-score-top');
      sTop.appendChild(makeEl('span', 'mono exam-score-lbl', ex.scoreStage));
      if (pct !== null) {
        sTop.appendChild(makeEl('span', 'mono exam-score-num', ex.scoreRequired + ' / ' + ex.scoreMax));
      } else {
        sTop.appendChild(makeEl('span', 'mono exam-score-num is-muted', 'Varies'));
      }
      scoreBox.appendChild(sTop);
      var sTrack = makeEl('div', 'exam-score-track');
      if (pct !== null) {
        var sFill = makeEl('span', 'exam-score-fill');
        sFill.style.width = Math.max(3, Math.min(100, pct)).toFixed(1) + '%';
        sTrack.appendChild(sFill);
      }
      scoreBox.appendChild(sTrack);
      card.appendChild(scoreBox);

      // 2027–28 Expected Portal Window strip
      var winRow = makeEl('div', 'exam-window-strip');
      winRow.appendChild(makeEl('span', 'mono exam-window-k', '27–28 Portal'));
      var wCls = 'mono exam-window-v' + (ex.cadence === 'official-2027' ? ' is-official' : (ex.cadence === 'periodic' ? ' is-periodic' : ''));
      winRow.appendChild(makeEl('span', wCls, ex.open2728 || 'Check official portal'));
      card.appendChild(winRow);

      // Footer actions
      var foot = makeEl('div', 'exam-card-foot');
      var inspectBtn = makeEl('button', 'exam-detail-btn mono', 'Graph & Cutoffs →');
      inspectBtn.type = 'button';
      inspectBtn.addEventListener('click', function () { openDrawer(ex.id, inspectBtn); });
      foot.appendChild(inspectBtn);

      var applyUrl = safeUrl(ex.applyUrl);
      if (applyUrl) {
        var a = makeEl('a', 'mono exam-apply-link', 'Official Portal ↗');
        a.href = applyUrl;
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
        foot.appendChild(a);
      }
      card.appendChild(foot);

      els.examsGrid.appendChild(card);
    });
  }

  /* Drawer Rendering (Full SVG Funnel + Score Breakdown) */
  function buildSvgBarChart(exam) {
    var metrics = [
      { label: 'Applied', value: exam.applied, approx: exam.appliedApprox, color: 'var(--chart-applied)' },
      { label: 'Appeared', value: exam.appeared, approx: exam.appearedApprox, color: 'var(--chart-appeared)' },
      { label: exam.qualifiedLabel || 'Qualified', value: exam.qualified, approx: exam.qualifiedApprox, color: 'var(--status-green)' },
      { label: exam.finalLabel || 'Final Selected', value: exam.finalSelected, approx: exam.finalSelectedApprox, color: 'var(--chart-final)' }
    ];

    var known = metrics.filter(function (m) { return typeof m.value === 'number' && m.value > 0; });
    if (known.length === 0) {
      var noteBox = makeEl('div', 'drawer-no-data');
      noteBox.appendChild(makeEl('p', '', 'Verified applied, appeared, and qualified counts are not published as a single national figure for this cycle (often released per zone, state, or with an annual-report lag). Use the official portal link below for the latest notice.'));
      return noteBox;
    }

    var maxVal = Math.max.apply(null, known.map(function (m) { return m.value; }));
    var W = 540;
    var rowH = 54;
    var topPad = 14;
    var H = topPad + metrics.length * rowH + 10;
    var barX = 166;
    var barMaxW = 248;

    var ns = 'http://www.w3.org/2000/svg';
    var svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
    svg.setAttribute('class', 'exam-drawer-svg');
    svg.setAttribute('role', 'img');
    svg.setAttribute('aria-label', 'Applicant funnel chart for ' + exam.name);

    metrics.forEach(function (m, i) {
      var y = topPad + i * rowH;

      var lbl = document.createElementNS(ns, 'text');
      lbl.setAttribute('x', '0');
      lbl.setAttribute('y', String(y + 22));
      lbl.setAttribute('fill', 'currentColor');
      lbl.setAttribute('font-size', '12.5');
      lbl.setAttribute('font-family', 'Inter, sans-serif');
      lbl.textContent = m.label.length > 22 ? m.label.slice(0, 21) + '…' : m.label;
      svg.appendChild(lbl);

      var bg = document.createElementNS(ns, 'rect');
      bg.setAttribute('x', String(barX));
      bg.setAttribute('y', String(y + 10));
      bg.setAttribute('width', String(barMaxW));
      bg.setAttribute('height', '16');
      bg.setAttribute('rx', '8');
      bg.setAttribute('fill', 'var(--bg-subtle)');
      svg.appendChild(bg);

      var valText = document.createElementNS(ns, 'text');
      valText.setAttribute('x', String(barX + barMaxW + 14));
      valText.setAttribute('y', String(y + 22));
      valText.setAttribute('font-size', '12');
      valText.setAttribute('font-family', 'JetBrains Mono, monospace');

      if (typeof m.value === 'number' && m.value > 0) {
        var bw = Math.max(8, (m.value / maxVal) * barMaxW);
        var rect = document.createElementNS(ns, 'rect');
        rect.setAttribute('x', String(barX));
        rect.setAttribute('y', String(y + 10));
        rect.setAttribute('width', bw.toFixed(1));
        rect.setAttribute('height', '16');
        rect.setAttribute('rx', '8');
        rect.setAttribute('fill', m.color);
        svg.appendChild(rect);

        valText.setAttribute('fill', 'currentColor');
        valText.textContent = fmtFull(m.value, m.approx);
      } else {
        valText.setAttribute('fill', 'var(--ink-muted)');
        valText.textContent = 'Not published';
      }
      svg.appendChild(valText);
    });

    return svg;
  }

  function openDrawer(examId, triggerEl) {
    var idx = exams.findIndex(function (e) { return e.id === examId; });
    if (idx === -1) return;
    var ex = exams[idx];
    state.activeExamId = ex.id;
    state.lastFocusedEl = triggerEl || document.activeElement;

    els.breadcrumb.textContent = 'Job Alerts / ' + ex.body + ' / ' + ex.shortName;
    els.badges.innerHTML = '';
    els.badges.appendChild(makeEl('span', 'badge badge-solid', ex.body));
    ex.quals.forEach(function (qId) {
      els.badges.appendChild(makeEl('span', 'badge', qualLabelMap[qId] || qId));
    });
    els.badges.appendChild(makeEl('span', 'mono meta-text', ex.cycle));

    els.title.textContent = ex.name;
    els.sub.textContent = ex.posts;

    els.body.innerHTML = '';

    // 1. Key specs box
    var spec = makeEl('div', 'exam-drawer-specs');
    var pairs = [
      ['Eligible Stream', ex.streamLabel],
      ['Selection Stages', ex.stages],
      ['Cycle Reference', ex.cycle],
      ['Score Required', cutoffPct(ex) !== null ? (ex.scoreRequired + ' / ' + ex.scoreMax + ' (' + ex.scoreStage + ')') : ex.scoreStage]
    ];
    pairs.forEach(function (pair) {
      var item = makeEl('div', 'exam-spec-item');
      item.appendChild(makeEl('span', 'mono exam-spec-k', pair[0]));
      item.appendChild(makeEl('span', 'exam-spec-v', pair[1]));
      spec.appendChild(item);
    });
    els.body.appendChild(spec);

    // 2. Funnel Chart
    var chartSec = makeEl('section', 'exam-drawer-section');
    chartSec.appendChild(makeEl('h3', '', 'Applicants, Attendance & Qualified Graph'));
    chartSec.appendChild(buildSvgBarChart(ex));

    // Computed rates when available
    var rates = [];
    if (typeof ex.applied === 'number' && typeof ex.appeared === 'number' && ex.applied > 0) {
      rates.push('Attendance rate: ' + ((ex.appeared / ex.applied) * 100).toFixed(1) + '%');
    }
    if (typeof ex.appeared === 'number' && typeof ex.qualified === 'number' && ex.appeared > 0) {
      rates.push('Qualified / Appeared: ' + ((ex.qualified / ex.appeared) * 100).toFixed(2) + '%');
    }
    if (typeof ex.applied === 'number' && typeof ex.finalSelected === 'number' && ex.applied > 0) {
      rates.push('Final selected / Applied: ' + ((ex.finalSelected / ex.applied) * 100).toFixed(2) + '%');
    }
    if (rates.length) {
      chartSec.appendChild(makeEl('p', 'mono exam-rates-line', rates.join('  ·  ')));
    }
    els.body.appendChild(chartSec);

    // 3. Score / Cutoff Gauges
    var scoreSec = makeEl('section', 'exam-drawer-section');
    scoreSec.appendChild(makeEl('h3', '', 'Score Required / Official Cutoff Benchmarks'));
    if (Array.isArray(ex.scoreBreakdown) && ex.scoreBreakdown.length > 0) {
      var listWrap = makeEl('div', 'exam-breakdown-list');
      ex.scoreBreakdown.forEach(function (item) {
        var row = makeEl('div', 'exam-breakdown-item');
        var pct = (item.max > 0) ? (item.score / item.max) * 100 : 0;
        var head = makeEl('div', 'exam-score-top');
        head.appendChild(makeEl('span', 'exam-bd-stage', item.stage));
        head.appendChild(makeEl('span', 'mono exam-score-num', item.score + ' / ' + item.max + ' (' + pct.toFixed(1) + '%)'));
        row.appendChild(head);
        var tr = makeEl('div', 'exam-score-track');
        var fl = makeEl('span', 'exam-score-fill');
        fl.style.width = Math.max(3, Math.min(100, pct)).toFixed(1) + '%';
        tr.appendChild(fl);
        row.appendChild(tr);
        if (item.note) row.appendChild(makeEl('p', 'exam-bd-note', item.note));
        listWrap.appendChild(row);
      });
      scoreSec.appendChild(listWrap);
    } else {
      scoreSec.appendChild(makeEl('p', 'drawer-muted-note', ex.scoreStage + ' — no single pan-India cutoff mark applies across all states, zones, or trade codes. Check the official portal PDF for your specific zone/category.'));
    }
    els.body.appendChild(scoreSec);

    // 4. 5-Year Portal Pattern (2022–2026) & Expected 2027–28 Window
    var calSec = makeEl('section', 'exam-drawer-section');
    calSec.appendChild(makeEl('h3', '', '2027–28 Portal Opening & 5-Year Pattern (2022–2026)'));
    var calBox = makeEl('div', 'exam-forecast-box');
    var calTop = makeEl('div', 'exam-forecast-top');
    calTop.appendChild(makeEl('span', 'mono exam-forecast-val' + (ex.cadence === 'official-2027' ? ' is-official' : ''), ex.open2728 || 'Check official portal'));
    calTop.appendChild(makeEl('span', 'badge' + (ex.cadence === 'official-2027' ? ' badge-solid' : ''), cadenceBadgeLabel(ex.cadence)));
    calBox.appendChild(calTop);
    if (ex.history5y) {
      calBox.appendChild(makeEl('p', 'drawer-muted-note', ex.history5y));
    }
    calSec.appendChild(calBox);
    els.body.appendChild(calSec);

    // 5. Notes & Official Links
    var srcSec = makeEl('section', 'exam-drawer-section');
    srcSec.appendChild(makeEl('h3', '', 'Notes & Official Source'));
    if (ex.note) srcSec.appendChild(makeEl('p', 'drawer-muted-note', ex.note));

    var metaLinks = makeEl('div', 'exam-drawer-actions');
    var applyUrl = safeUrl(ex.applyUrl);
    if (applyUrl) {
      var applyBtn = makeEl('a', 'btn btn-primary btn-sm', 'Open Official Portal ↗');
      applyBtn.href = applyUrl;
      applyBtn.target = '_blank';
      applyBtn.rel = 'noopener noreferrer';
      metaLinks.appendChild(applyBtn);
    }
    var srcUrl = safeUrl(ex.sourceUrl);
    if (srcUrl) {
      var srcBtn = makeEl('a', 'btn btn-secondary btn-sm', ex.sourceLabel || 'Source Reference ↗');
      srcBtn.href = srcUrl;
      srcBtn.target = '_blank';
      srcBtn.rel = 'noopener noreferrer';
      metaLinks.appendChild(srcBtn);
    }
    srcSec.appendChild(metaLinks);
    els.body.appendChild(srcSec);

    // Prev / Next
    var prevEx = exams[(idx - 1 + exams.length) % exams.length];
    var nextEx = exams[(idx + 1) % exams.length];
    els.prevTitle.textContent = prevEx.shortName;
    els.nextTitle.textContent = nextEx.shortName;
    els.prevBtn.onclick = function () { openDrawer(prevEx.id); };
    els.nextBtn.onclick = function () { openDrawer(nextEx.id); };

    els.overlay.hidden = false;
    document.body.classList.add('reader-open');
    els.drawerScroll.scrollTop = 0;
    try { history.replaceState(null, '', '#exam/' + encodeURIComponent(ex.id)); } catch (e) {}
    setTimeout(function () { els.closeBtn.focus(); }, 20);
  }

  function closeDrawer() {
    if (els.overlay.hidden) return;
    els.overlay.hidden = true;
    document.body.classList.remove('reader-open');
    state.activeExamId = null;
    try { history.replaceState(null, '', '#exam-list'); } catch (e) {}
    if (state.lastFocusedEl && typeof state.lastFocusedEl.focus === 'function') {
      state.lastFocusedEl.focus();
    }
  }

  els.closeBtn.addEventListener('click', closeDrawer);
  els.backdrop.addEventListener('click', closeDrawer);
  els.shareBtn.addEventListener('click', function () {
    if (!state.activeExamId) return;
    copyText(window.location.href, 'Exam link copied');
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      if (!els.overlay.hidden) closeDrawer();
      else if (!els.mobileDrawer.hidden) setMobileMenu(false);
    } else if (e.key === '/' && els.overlay.hidden && document.activeElement.tagName !== 'INPUT' && document.activeElement.tagName !== 'SELECT') {
      e.preventDefault();
      els.searchInput.focus();
    }
  });

  /* Bind Filter/Sort Events */
  els.bodySelect.addEventListener('change', function () { state.body = els.bodySelect.value; renderExams(); });
  els.streamSelect.addEventListener('change', function () { state.stream = els.streamSelect.value; renderExams(); });
  els.sortSelect.addEventListener('change', function () { state.sort = els.sortSelect.value; renderExams(); });
  els.searchInput.addEventListener('input', function () {
    state.query = els.searchInput.value;
    els.searchClear.hidden = !state.query;
    renderExams();
  });
  els.searchClear.addEventListener('click', function () {
    state.query = '';
    els.searchInput.value = '';
    els.searchClear.hidden = true;
    renderExams();
    els.searchInput.focus();
  });
  els.resetBtn.addEventListener('click', function () {
    state.qual = 'all';
    state.body = 'all';
    state.stream = 'all';
    state.sort = 'default';
    state.query = '';
    els.bodySelect.value = 'all';
    els.streamSelect.value = 'all';
    els.sortSelect.value = 'default';
    els.searchInput.value = '';
    els.searchClear.hidden = true;
    renderQualPills();
    renderExams();
  });

  /* Alert Subscribe Form */
  var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (els.form) {
    els.form.addEventListener('submit', function (e) {
      e.preventDefault();
      var value = els.emailInput.value.trim();
      if (!emailPattern.test(value)) {
        els.feedback.className = 'form-feedback is-error';
        els.feedback.textContent = 'Please enter a valid email address.';
        els.emailInput.focus();
        return;
      }
      try {
        var list = JSON.parse(localStorage.getItem('circumnet-job-alerts') || '[]');
        if (list.indexOf(value) === -1) {
          list.push(value);
          localStorage.setItem('circumnet-job-alerts', JSON.stringify(list));
        }
      } catch (err) {}
      els.feedback.className = 'form-feedback is-success';
      els.feedback.textContent = 'Saved locally for preview (' + value + '). Connect a mailing provider when deploying.';
      els.emailInput.value = '';
      showToast('Saved for job alert preview');
    });
  }

  /* Initial Render & Deep-Link */
  renderQualPills();
  renderOverviewChart();
  renderExams();

  if (window.location.hash && window.location.hash.indexOf('#exam/') === 0) {
    var id = decodeURIComponent(window.location.hash.slice(6));
    openDrawer(id);
  }

  var revealEls = document.querySelectorAll('.reveal');
  if (!prefersReduced && 'IntersectionObserver' in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -24px 0px' });
    revealEls.forEach(function (el) { observer.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('is-visible'); });
  }
})();
