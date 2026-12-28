/**
 * CircumNet Chemical Engineering Page Controller (study.html)
 * Renders separate Semester 1–6 sections from DSEU Chemical Engineering (2024–25)
 * syllabus data, evaluation scheme, and course syllabus reader drawer.
 */

(function () {
  'use strict';

  var sys = window.CIRCUMNET_SYLLABUS;
  if (!sys) return;

  var state = {
    filter: 'All',
    query: '',
    activeCode: null,
    lastFocusedEl: null
  };

  /* Flatten all courses for Prev/Next navigation and deep linking */
  var allCourses = [];
  sys.semesters.forEach(function (sem) {
    sem.courses.forEach(function (c) {
      allCourses.push({ sem: sem, course: c });
    });
  });

  var els = {
    html: document.documentElement,
    scrollProgress: document.getElementById('scroll-progress'),
    themeToggle: document.getElementById('theme-toggle'),
    footerThemeBtn: document.getElementById('footer-theme-btn'),
    headerSearchBtn: document.getElementById('header-search-btn'),
    footerSearchBtn: document.getElementById('footer-search-btn'),
    mobileMenuBtn: document.getElementById('mobile-menu-btn'),
    mobileDrawer: document.getElementById('mobile-drawer'),
    syllabusFilters: document.getElementById('syllabus-filters'),
    syllabusSearch: document.getElementById('syllabus-search'),
    syllabusClear: document.getElementById('syllabus-clear'),
    syllabusCount: document.getElementById('syllabus-count'),
    semestersRoot: document.getElementById('semesters-root'),
    syllabusEmpty: document.getElementById('syllabus-empty'),
    syllabusResetBtn: document.getElementById('syllabus-reset-btn'),
    evalRoot: document.getElementById('eval-root'),
    currentYear: document.getElementById('current-year'),
    readerOverlay: document.getElementById('reader-overlay'),
    readerBackdrop: document.getElementById('reader-backdrop'),
    readerScroll: document.getElementById('reader-scroll'),
    readerBreadcrumb: document.getElementById('reader-breadcrumb'),
    readerMeta: document.getElementById('reader-meta'),
    readerTitle: document.getElementById('reader-title'),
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

  /* Theme & Mobile Menu */
  function toggleTheme() {
    var next = els.html.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    els.html.setAttribute('data-theme', next);
    try { localStorage.setItem('circumnet-theme', next); } catch (e) {}
    showToast(next === 'dark' ? 'Dark theme enabled' : 'Light theme enabled');
  }
  els.themeToggle.addEventListener('click', toggleTheme);
  els.footerThemeBtn.addEventListener('click', toggleTheme);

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

  /* Filtering & Search */
  function matchesFilter(course) {
    if (state.filter === 'All') return true;
    if (state.filter === 'Theory') return course.kind === 'Theory';
    if (state.filter === 'Practical') return course.kind === 'Practical';
    if (state.filter === 'DCC') return course.type.indexOf('DCC') !== -1;
    if (state.filter === 'DSE') return course.type.indexOf('DSE') !== -1 || course.type.indexOf('OEC') !== -1;
    return true;
  }

  function matchesQuery(course, q) {
    if (!q) return true;
    var needle = q.toLowerCase();
    var parts = [
      course.code,
      course.title,
      course.type,
      course.kind,
      (course.units || []).map(function (u) {
        return u.title + ' ' + (u.topics || []).join(' ');
      }).join(' '),
      (course.practicals || []).map(function (p) { return p.topic; }).join(' '),
      (course.books || []).join(' ')
    ];
    return parts.join(' ').toLowerCase().indexOf(needle) !== -1;
  }

  function previewText(course) {
    if (course.units && course.units.length > 0) {
      return course.units.slice(0, 3).map(function (u) { return u.title; }).join(' · ') +
        (course.units.length > 3 ? ' +' + (course.units.length - 3) + ' more units' : '');
    }
    if (course.practicals && course.practicals.length > 0) {
      return course.practicals.length + ' lab practicals covering ' + course.practicals[0].topic.replace(/\.$/, '').toLowerCase() + ' and more.';
    }
    return '';
  }

  function renderCourseCard(course) {
    var countLabel = course.units ? (course.units.length + (course.units.length === 1 ? ' unit' : ' units')) :
      (course.practicals ? (course.practicals.length + ' practicals') : '');
    return (
      '<button type="button" class="course-card" data-open-course="' + escapeHtml(course.code) + '">' +
        '<div class="course-card-top">' +
          '<span class="course-code">' + escapeHtml(course.code) + '</span>' +
          '<span class="course-badges">' +
            '<span class="badge">' + escapeHtml(course.type) + '</span>' +
            '<span class="badge badge-subtle">' + escapeHtml(course.kind) + '</span>' +
          '</span>' +
        '</div>' +
        '<h3 class="course-title">' + escapeHtml(course.title) + '</h3>' +
        '<p class="course-preview">' + escapeHtml(previewText(course)) + '</p>' +
        '<div class="course-card-footer">' +
          '<span>L-T-P ' + escapeHtml(course.ltp) + ' · ' + course.credits + ' Cr' + (countLabel ? ' · ' + countLabel : '') + '</span>' +
          '<span class="course-open-label">Syllabus &rarr;</span>' +
        '</div>' +
      '</button>'
    );
  }

  function renderSemesters() {
    var q = state.query.trim();
    var totalShown = 0;

    var sectionsHtml = sys.semesters.map(function (sem) {
      var matching = sem.courses.filter(function (c) {
        return matchesFilter(c) && matchesQuery(c, q);
      });
      if (matching.length === 0) return '';
      totalShown += matching.length;

      var theory = matching.filter(function (c) { return c.kind === 'Theory'; });
      var practical = matching.filter(function (c) { return c.kind === 'Practical'; });
      var other = matching.filter(function (c) { return c.kind !== 'Theory' && c.kind !== 'Practical'; });

      var html = (
        '<section class="sem-section" id="' + escapeHtml(sem.id) + '" data-sem-section="' + escapeHtml(sem.id) + '">' +
          '<div class="sem-header">' +
            '<div>' +
              '<p class="sem-eyebrow">Semester 0' + sem.num + ' · DSEU 2024–25</p>' +
              '<h2 class="sem-title">' + escapeHtml(sem.title) + '</h2>' +
              '<p class="sem-subtitle">' + escapeHtml(sem.subtitle) + '</p>' +
            '</div>' +
            '<div class="sem-stats">' +
              '<span class="badge badge-solid">' + sem.totalCredits + ' Target Credits</span>' +
              '<span class="badge">' + matching.length + (matching.length === 1 ? ' Subject' : ' Subjects') + '</span>' +
            '</div>' +
          '</div>'
      );

      if (theory.length > 0) {
        html += '<p class="sem-group-label">Theory Papers (' + theory.length + ')</p>';
        html += '<div class="course-grid">' + theory.map(renderCourseCard).join('') + '</div>';
      }

      if (practical.length > 0) {
        html += '<p class="sem-group-label">Practical / Labs (' + practical.length + ')</p>';
        html += '<div class="course-grid">' + practical.map(renderCourseCard).join('') + '</div>';
      }

      if (other.length > 0) {
        html += '<p class="sem-group-label">Capstone / Industrial Training</p>';
        html += '<div class="course-grid">' + other.map(renderCourseCard).join('') + '</div>';
      }

      if (sem.electiveSlots && sem.electiveSlots.length > 0 && state.filter === 'All' && !q) {
        html += '<div class="elective-strip">' + sem.electiveSlots.map(function (slot) {
          return (
            '<div class="elective-box">' +
              '<span><strong>' + escapeHtml(slot.type) + '</strong> · ' + escapeHtml(slot.title) + '</span>' +
              '<span class="mono">' + slot.credits + ' Cr</span>' +
            '</div>'
          );
        }).join('') + '</div>';
      }

      html += '</section>';
      return html;
    }).join('');

    els.semestersRoot.innerHTML = sectionsHtml;
    els.syllabusEmpty.hidden = totalShown > 0;

    if (state.filter === 'All' && !q) {
      els.syllabusCount.textContent = 'Showing all ' + totalShown + ' courses & labs across 6 semesters (click any card for full unit breakdown)';
    } else {
      var info = [];
      if (state.filter !== 'All') info.push('type "' + state.filter + '"');
      if (q) info.push('query "' + q + '"');
      els.syllabusCount.textContent = totalShown + (totalShown === 1 ? ' match' : ' matches') + ' for ' + info.join(' & ');
    }
  }

  /* Filter & Search events */
  els.syllabusFilters.addEventListener('click', function (e) {
    var btn = e.target.closest('[data-course-filter]');
    if (!btn) return;
    state.filter = btn.getAttribute('data-course-filter');
    els.syllabusFilters.querySelectorAll('[data-course-filter]').forEach(function (b) {
      var active = b === btn;
      b.classList.toggle('active', active);
      b.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
    renderSemesters();
  });

  els.syllabusSearch.addEventListener('input', function () {
    state.query = els.syllabusSearch.value;
    els.syllabusClear.hidden = !state.query;
    renderSemesters();
  });

  els.syllabusClear.addEventListener('click', function () {
    state.query = '';
    els.syllabusSearch.value = '';
    els.syllabusClear.hidden = true;
    els.syllabusSearch.focus();
    renderSemesters();
  });

  els.syllabusResetBtn.addEventListener('click', function () {
    state.filter = 'All';
    state.query = '';
    els.syllabusSearch.value = '';
    els.syllabusClear.hidden = true;
    els.syllabusFilters.querySelectorAll('[data-course-filter]').forEach(function (b) {
      var active = b.getAttribute('data-course-filter') === 'All';
      b.classList.toggle('active', active);
      b.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
    renderSemesters();
  });

  function jumpToSearch() {
    els.syllabusSearch.scrollIntoView({ behavior: 'smooth', block: 'center' });
    setTimeout(function () { els.syllabusSearch.focus({ preventScroll: true }); }, 260);
  }
  els.headerSearchBtn.addEventListener('click', jumpToSearch);
  els.footerSearchBtn.addEventListener('click', jumpToSearch);

  renderSemesters();

  /* Render Evaluation Criteria */
  function renderEvaluation() {
    els.evalRoot.innerHTML =
      '<div class="eval-bar" aria-hidden="true">' +
        '<div class="eval-bar-ca" title="CA: 30%"></div>' +
        '<div class="eval-bar-eose" title="EoSE: 70%"></div>' +
      '</div>' +
      '<div class="eval-grid">' +
        sys.evaluation.components.map(function (comp) {
          return (
            '<div class="eval-item">' +
              '<div class="eval-item-head">' +
                '<h3>' + escapeHtml(comp.label) + '</h3>' +
                '<span>' + escapeHtml(comp.weight) + '</span>' +
              '</div>' +
              '<p>' + escapeHtml(comp.details) + '</p>' +
            '</div>'
          );
        }).join('') +
      '</div>';
  }

  renderEvaluation();

  /* Syllabus Detail Drawer */
  function openCourse(code, updateHash) {
    var idx = allCourses.findIndex(function (item) {
      return item.course.code.toLowerCase() === String(code).toLowerCase();
    });
    if (idx === -1) return;

    var entry = allCourses[idx];
    var sem = entry.sem;
    var c = entry.course;

    if (!state.activeCode) state.lastFocusedEl = document.activeElement;
    state.activeCode = c.code;

    els.readerBreadcrumb.textContent = 'Engineering / ' + sem.title + ' / ' + c.code;
    els.readerMeta.innerHTML =
      '<span class="badge badge-solid">' + escapeHtml(c.code) + '</span>' +
      '<span class="badge">' + escapeHtml(c.type) + '</span>' +
      '<span class="badge badge-subtle">' + escapeHtml(c.kind) + '</span>' +
      '<span class="mono meta-text">' + escapeHtml(sem.title) + '</span>';
    els.readerTitle.textContent = c.title;

    var body =
      '<dl class="meta-kv-grid">' +
        '<div class="meta-kv"><dt>Credits</dt><dd>' + escapeHtml(c.credits) + '</dd></div>' +
        '<div class="meta-kv"><dt>L-T-P</dt><dd>' + escapeHtml(c.ltp) + '</dd></div>' +
        '<div class="meta-kv"><dt>Level</dt><dd>' + escapeHtml(c.level || '—') + '</dd></div>' +
        '<div class="meta-kv"><dt>Hours</dt><dd>' + escapeHtml(c.hours ? c.hours + ' hrs' : 'Full Sem') + '</dd></div>' +
      '</dl>';

    if (c.creditNote) {
      body += '<div class="reader-callout"><strong>PDF Note:</strong> ' + escapeHtml(c.creditNote) + '</div>';
    }
    if (c.note) {
      body += '<div class="reader-callout"><strong>Lab Note:</strong> ' + escapeHtml(c.note) + '</div>';
    }
    if (c.prereq) {
      body += '<p><strong>Prerequisite:</strong> ' + escapeHtml(c.prereq) + '</p>';
    }

    if (c.objectives && c.objectives.length > 0) {
      body += '<h3>Course Objectives</h3><ul>' + c.objectives.map(function (o) {
        return '<li>' + escapeHtml(o) + '</li>';
      }).join('') + '</ul>';
    }

    if (c.units && c.units.length > 0) {
      body += '<h3>Unit-by-Unit Syllabus</h3>' + c.units.map(function (u) {
        return (
          '<div class="unit-card">' +
            '<div class="unit-card-head">' +
              '<h4>Unit ' + escapeHtml(u.num) + ': ' + escapeHtml(u.title) + '</h4>' +
              '<span class="unit-hours">' + escapeHtml(u.hours || '') + '</span>' +
            '</div>' +
            '<ul>' + (u.topics || []).map(function (t) {
              return '<li>' + escapeHtml(t) + '</li>';
            }).join('') + '</ul>' +
          '</div>'
        );
      }).join('');
    }

    if (c.practicals && c.practicals.length > 0) {
      body += '<h3>List of Practicals</h3>' + c.practicals.map(function (p) {
        return (
          '<div class="unit-card">' +
            '<div class="unit-card-head">' +
              '<h4>Practical ' + escapeHtml(p.num) + '</h4>' +
              (p.hours ? '<span class="unit-hours">' + escapeHtml(p.hours) + '</span>' : '') +
            '</div>' +
            '<p style="margin:0;font-size:13.75px;">' + escapeHtml(p.topic) + '</p>' +
          '</div>'
        );
      }).join('');
    }

    if (c.outcomes && c.outcomes.length > 0) {
      body += '<h3>Learning Outcomes</h3><ul>' + c.outcomes.map(function (o) {
        return '<li>' + escapeHtml(o) + '</li>';
      }).join('') + '</ul>';
    }

    if (c.books && c.books.length > 0) {
      body += '<h3>Recommended Books &amp; References</h3><ul>' + c.books.map(function (b) {
        return '<li>' + escapeHtml(b) + '</li>';
      }).join('') + '</ul>';
    }

    if (c.eResources && c.eResources.length > 0) {
      body += '<h3>Suggested e-Resources</h3><p class="mono" style="font-size:12.5px;word-break:break-word;">' +
        c.eResources.map(escapeHtml).join(' &middot; ') + '</p>';
    }

    els.readerBody.innerHTML = body;

    var prev = allCourses[(idx - 1 + allCourses.length) % allCourses.length];
    var next = allCourses[(idx + 1) % allCourses.length];
    els.pagerPrev.dataset.code = prev.course.code;
    els.pagerPrevTitle.textContent = prev.course.code + ' — ' + prev.course.title;
    els.pagerNext.dataset.code = next.course.code;
    els.pagerNextTitle.textContent = next.course.code + ' — ' + next.course.title;

    els.readerOverlay.hidden = false;
    document.body.classList.add('reader-open');
    els.readerScroll.scrollTop = 0;
    els.readerCloseBtn.focus();

    if (updateHash !== false) {
      try { history.replaceState(null, '', '#course/' + encodeURIComponent(c.code)); } catch (e) {}
    }
  }

  function closeReader(updateHash) {
    if (els.readerOverlay.hidden) return;
    els.readerOverlay.hidden = true;
    document.body.classList.remove('reader-open');
    state.activeCode = null;
    if (updateHash !== false) {
      try { history.replaceState(null, '', window.location.pathname + window.location.search); } catch (e) {}
    }
    if (state.lastFocusedEl && typeof state.lastFocusedEl.focus === 'function') {
      state.lastFocusedEl.focus();
      state.lastFocusedEl = null;
    }
  }

  document.addEventListener('click', function (e) {
    var trigger = e.target.closest('[data-open-course]');
    if (!trigger) return;
    openCourse(trigger.getAttribute('data-open-course'));
  });

  els.pagerPrev.addEventListener('click', function () { openCourse(els.pagerPrev.dataset.code); });
  els.pagerNext.addEventListener('click', function () { openCourse(els.pagerNext.dataset.code); });
  els.readerCloseBtn.addEventListener('click', function () { closeReader(); });
  els.readerBackdrop.addEventListener('click', function () { closeReader(); });

  els.readerShareBtn.addEventListener('click', function () {
    if (!state.activeCode) return;
    var url = window.location.href.split('#')[0] + '#course/' + encodeURIComponent(state.activeCode);
    copyText(url, 'Course link copied');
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
    if (hash.indexOf('#course/') === 0) {
      openCourse(decodeURIComponent(hash.slice(8)), false);
    }
  }
  window.addEventListener('hashchange', checkHashRoute);
  checkHashRoute();

  /* Active Semester Pill highlighting on scroll */
  var semLinks = document.querySelectorAll('[data-sem-link]');
  var targetIds = ['sem-1', 'sem-2', 'sem-3', 'sem-4', 'sem-5', 'sem-6', 'evaluation'];

  function updateActiveSemPill() {
    var current = 'sem-1';
    var offset = 190;
    targetIds.forEach(function (id) {
      var el = document.getElementById(id);
      if (el && el.getBoundingClientRect().top <= offset) {
        current = id;
      }
    });
    semLinks.forEach(function (link) {
      link.classList.toggle('active', link.getAttribute('data-sem-link') === current);
    });
  }
  window.addEventListener('scroll', updateActiveSemPill, { passive: true });
  updateActiveSemPill();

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
    }, { threshold: 0.06, rootMargin: '0px 0px -24px 0px' });
    revealEls.forEach(function (el) { observer.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('is-visible'); });
  }
})();
