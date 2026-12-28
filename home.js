/**
 * CircumNet Home Controller (index.html)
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
    updatesForm: document.getElementById('updates-form'),
    updatesEmail: document.getElementById('updates-email'),
    formFeedback: document.getElementById('form-feedback'),
    currentYear: document.getElementById('current-year'),
    toast: document.getElementById('toast'),
    toastMessage: document.getElementById('toast-message')
  };

  var toastTimer = null;
  function showToast(msg) {
    els.toastMessage.textContent = msg;
    els.toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { els.toast.hidden = true; }, 2200);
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

  /* Scroll Progress & Orbital Parallax */
  var prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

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
        var nx = (e.clientX / window.innerWidth - 0.5) * 18;
        var ny = (e.clientY / window.innerHeight - 0.5) * 14;
        els.heroOrbital.style.transform = 'translate3d(' + (-nx).toFixed(1) + 'px, ' + (-ny).toFixed(1) + 'px, 0)';
        rafId = null;
      });
    }, { passive: true });
  }

  /* Updates Form */
  var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (els.updatesForm) {
    els.updatesForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var value = els.updatesEmail.value.trim();
      if (!emailPattern.test(value)) {
        els.formFeedback.className = 'form-feedback is-error';
        els.formFeedback.textContent = 'Please enter a valid email address.';
        els.updatesEmail.focus();
        return;
      }
      try {
        var list = JSON.parse(localStorage.getItem('circumnet-subscribers') || '[]');
        if (list.indexOf(value) === -1) {
          list.push(value);
          localStorage.setItem('circumnet-subscribers', JSON.stringify(list));
        }
      } catch (err) {}
      els.formFeedback.className = 'form-feedback is-success';
      els.formFeedback.textContent = 'Saved locally for preview (' + value + '). Connect Buttondown, ConvertKit, or a form endpoint when deploying.';
      els.updatesEmail.value = '';
      showToast('Address saved in preview mode');
    });
  }

  if (els.currentYear) els.currentYear.textContent = String(new Date().getFullYear());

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
