/* ============================================================
   main.js — navigation, reveals, counters, form, utilities
   Mariah Halim — Portfolio (vanilla JS, no dependencies)
   ============================================================ */

(function () {
  'use strict';

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const header = document.querySelector('.site-header');
  const navLinks = Array.from(document.querySelectorAll('.nav-link'));
  const sections = Array.from(document.querySelectorAll('main section[id]'));

  /* ---------- sticky header state ---------- */
  let lastY = window.scrollY;
  function onScrollHeader() {
    const y = window.scrollY;
    if (header) header.classList.toggle('is-scrolled', y > 24);
    // hide on scroll down, show on scroll up (desktop only feel)
    if (y > 400 && y > lastY + 6) header?.classList.add('is-hidden');
    else if (y < lastY - 6 || y < 120) header?.classList.remove('is-hidden');
    lastY = y;
  }

  /* ---------- back to top ---------- */
  const toTop = document.querySelector('.to-top');
  function onScrollTopButton() {
    if (!toTop) return;
    toTop.classList.toggle('is-visible', window.scrollY > 700);
  }

  window.addEventListener('scroll', () => {
    onScrollHeader();
    onScrollTopButton();
    updateActiveLink();
  }, { passive: true });

  /* ---------- mobile navigation ---------- */
  const toggle = document.querySelector('.nav-toggle');
  const navList = document.getElementById('primary-nav');

  function closeNav() {
    if (!toggle || !navList) return;
    navList.classList.remove('is-open');
    toggle.classList.remove('is-open');
    toggle.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('nav-open');
  }

  function openNav() {
    if (!toggle || !navList) return;
    navList.classList.add('is-open');
    toggle.classList.add('is-open');
    toggle.setAttribute('aria-expanded', 'true');
    document.body.classList.add('nav-open');
  }

  toggle?.addEventListener('click', () => {
    const isOpen = navList?.classList.contains('is-open');
    isOpen ? closeNav() : openNav();
  });

  navLinks.forEach(link => link.addEventListener('click', closeNav));

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      closeNav();
      if (toggle && document.activeElement && navList?.contains(document.activeElement)) toggle.focus();
    }
  });

  document.addEventListener('click', e => {
    if (!navList?.classList.contains('is-open')) return;
    if (e.target.closest('#primary-nav') || e.target.closest('.nav-toggle')) return;
    closeNav();
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 1119) closeNav();
  });

  /* ---------- smooth anchor scrolling with header offset ---------- */
  function headerOffset() {
    const h = header ? header.getBoundingClientRect().height : 0;
    return h + 8;
  }

  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', e => {
      const id = anchor.getAttribute('href');
      if (!id || id === '#' || id.length < 2) return;
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      const top = target.getBoundingClientRect().top + window.scrollY - headerOffset();
      window.scrollTo({
        top,
        behavior: reduceMotion.matches ? 'auto' : 'smooth'
      });
      history.replaceState(null, '', id);
      // keep keyboard focus in sync for accessibility
      if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
      window.setTimeout(() => target.focus({ preventScroll: true }), reduceMotion.matches ? 0 : 420);
    });
  });

  /* ---------- active section indicator ---------- */
  function updateActiveLink() {
    if (!sections.length) return;
    const probe = window.scrollY + headerOffset() + 80;
    let current = sections[0].id;
    for (const section of sections) {
      if (section.offsetTop <= probe) current = section.id;
    }
    if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 4) {
      current = sections[sections.length - 1].id;
    }
    navLinks.forEach(link => {
      const match = link.getAttribute('href') === `#${current}`;
      link.classList.toggle('is-active', match);
      if (match) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
    });
  }

  /* ---------- scroll reveals ---------- */
  const revealObserver = 'IntersectionObserver' in window
    ? new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            revealObserver.unobserve(entry.target);
          }
        });
      }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 })
    : null;

  function observeReveals(root = document) {
    const nodes = root.querySelectorAll('.reveal:not(.is-visible)');
    if (!revealObserver || reduceMotion.matches) {
      nodes.forEach(n => n.classList.add('is-visible'));
      return;
    }
    nodes.forEach((n, i) => {
      if (!n.style.getPropertyValue('--delay')) {
        n.style.setProperty('--delay', `${Math.min(i % 4, 3) * 70}ms`);
      }
      revealObserver.observe(n);
    });
  }
  window.observeReveals = observeReveals;

  /* ---------- animated achievement counters ---------- */
  function formatCount(value, decimals) {
    return value.toFixed(decimals);
  }

  function animateCounter(el) {
    const target = parseFloat(el.dataset.count);
    const decimals = parseInt(el.dataset.decimals || '0', 10);
    if (Number.isNaN(target)) return;
    if (reduceMotion.matches) {
      el.textContent = formatCount(target, decimals);
      return;
    }
    const duration = 1300;
    const start = performance.now();
    function frame(now) {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      el.textContent = formatCount(target * eased, decimals);
      if (t < 1) requestAnimationFrame(frame);
      else el.textContent = formatCount(target, decimals);
    }
    requestAnimationFrame(frame);
  }

  const counters = document.querySelectorAll('[data-count]');
  if (counters.length) {
    if ('IntersectionObserver' in window && !reduceMotion.matches) {
      const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            counterObserver.unobserve(entry.target);
          }
        });
      }, { threshold: 0.5 });
      counters.forEach(c => counterObserver.observe(c));
    } else {
      counters.forEach(c => {
        c.textContent = formatCount(parseFloat(c.dataset.count), parseInt(c.dataset.decimals || '0', 10));
      });
    }
  }

  /* ---------- back to top ---------- */
  toTop?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: reduceMotion.matches ? 'auto' : 'smooth' });
    document.querySelector('.brand')?.focus({ preventScroll: true });
  });

  /* ---------- current year ---------- */
  document.querySelectorAll('[data-year]').forEach(el => {
    el.textContent = String(new Date().getFullYear());
  });

  /* ---------- contact form ---------- */
  const form = document.getElementById('contact-form');
  const CONTACT_EMAIL = 'mriahlim@gmail.com';

  function setError(field, message) {
    const errorEl = document.getElementById(`${field.id}-error`);
    if (errorEl) errorEl.textContent = message || '';
    field.setAttribute('aria-invalid', message ? 'true' : 'false');
    field.closest('.field')?.classList.toggle('has-error', Boolean(message));
  }

  function validateField(field) {
    const value = field.value.trim();
    if (field.type === 'email') {
      if (!value) return setError(field, 'Please enter your email address.'), false;
      const ok = /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(value);
      return setError(field, ok ? '' : 'Please enter a valid email address.'), ok;
    }
    if (!value) return setError(field, 'This field is required.'), false;
    if (field.minLength > 0 && value.length < field.minLength) {
      return setError(field, `Please use at least ${field.minLength} characters.`), false;
    }
    return setError(field, ''), true;
  }

  if (form) {
    const fields = Array.from(
      form.querySelectorAll('input:not([type="hidden"]):not([name="_honey"]), textarea')
    );
    fields.forEach(field => {
      field.addEventListener('blur', () => {
        if (field.value.trim()) validateField(field);
      });
      field.addEventListener('input', () => {
        if (field.closest('.field')?.classList.contains('has-error')) validateField(field);
      });
    });

    form.addEventListener('submit', e => {
      e.preventDefault();
      const status = document.getElementById('form-status');
      const submitBtn = document.getElementById('form-submit');
      const label = submitBtn?.querySelector('[data-label]');
      const results = fields.map(validateField);
      const firstInvalid = fields[results.indexOf(false)];
      if (results.includes(false)) {
        firstInvalid?.focus();
        if (status) {
          status.textContent = 'Please correct the highlighted fields before continuing.';
          status.className = 'form-status is-error';
        }
        return;
      }
      const name = form.name.value.trim();
      const email = form.email.value.trim();
      const subject = form.subject.value.trim();
      const message = form.message.value.trim();

      const payload = {
        name,
        email,
        subject,
        message,
        _subject: `Portfolio enquiry — ${subject}`,
        _template: 'table',
        _captcha: 'false',
        _replyto: email
      };

      const mailto = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(`[Portfolio] ${subject}`)}&body=${encodeURIComponent(`${message}

—
${name}
${email}`)}`;

      if (submitBtn) submitBtn.disabled = true;
      if (label) label.textContent = 'Sending…';
      if (status) {
        status.className = 'form-status';
        status.textContent = 'Sending your message… (the form service can take up to 30 seconds).';
      }

      const controller = new AbortController();
      const timer = window.setTimeout(() => controller.abort(), 40000);

      fetch(form.action, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(payload),
        signal: controller.signal
      })
        .then(res => res.json().catch(() => ({})).then(data => ({ ok: res.ok, data })))
        .then(({ ok, data }) => {
          const message = String(data.message || '');
          const needsActivation = /activation/i.test(message);
          if (ok && String(data.success) !== 'false' && !needsActivation) {
            if (status) {
              status.className = 'form-status is-ok';
              status.textContent =
                'Message sent to mriahlim@gmail.com. You will usually get a reply within one working day.';
            }
            form.reset();
            fields.forEach(f => setError(f, ''));
            return;
          }
          throw new Error(needsActivation
            ? 'The form still needs its one-time activation. Check mriahlim@gmail.com for the activation email and click the link, then try again.'
            : (message || 'Delivery failed.'));
        })
        .catch(err => {
          if (!status) return;
          status.className = 'form-status is-error';
          status.textContent = (err.name === 'AbortError'
            ? 'The form service did not respond in time.'
            : err.message) + ' You can send it straight from your email app instead: ';
          const a = document.createElement('a');
          a.href = mailto;
          a.textContent = 'open the message in my email app';
          a.style.color = 'inherit';
          a.style.textDecoration = 'underline';
          status.appendChild(a);
        })
        .finally(() => {
          window.clearTimeout(timer);
          if (submitBtn) submitBtn.disabled = false;
          if (label) label.textContent = 'Send Message';
        });
    });
  }

  /* ---------- boot ---------- */
  document.addEventListener('DOMContentLoaded', () => {
    onScrollHeader();
    onScrollTopButton();
    updateActiveLink();
    observeReveals(document);
  });

  // scripts load deferred; run once immediately as well for the initial paint
  observeReveals(document);
  updateActiveLink();
  onScrollTopButton();

  reduceMotion.addEventListener?.('change', () => observeReveals(document));
})();
