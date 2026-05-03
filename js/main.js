/* =====================================================
   DIVA DELUXE — interactions
   ===================================================== */

(() => {
  'use strict';

  const $  = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  /* -------------------------------------------------
   * Year in footer
   * ------------------------------------------------- */
  const yearEl = $('#year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* -------------------------------------------------
   * Header scrolled state
   * ------------------------------------------------- */
  const header = $('#siteHeader');
  const onScroll = () => {
    if (!header) return;
    header.classList.toggle('scrolled', window.scrollY > 24);
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* -------------------------------------------------
   * Mobile menu
   * ------------------------------------------------- */
  const toggle  = $('.menu-toggle');
  const menu    = $('#mobileMenu');
  const setMenu = (open) => {
    if (!toggle || !menu) return;
    toggle.setAttribute('aria-expanded', String(open));
    menu.setAttribute('aria-hidden', String(!open));
    document.body.classList.toggle('menu-open', open);
  };
  if (toggle && menu) {
    toggle.addEventListener('click', () => {
      const isOpen = toggle.getAttribute('aria-expanded') === 'true';
      setMenu(!isOpen);
    });
    $$('.mobile-menu a').forEach(a => a.addEventListener('click', () => setMenu(false)));
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') setMenu(false);
    });
  }

  /* -------------------------------------------------
   * Smooth-scroll for anchor links (with header offset)
   * ------------------------------------------------- */
  const headerOffset = () => (header ? header.offsetHeight + 12 : 0);

  $$('a[href^="#"]').forEach(link => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href');
      if (!href || href === '#' || href.length < 2) return;
      const target = document.querySelector(href);
      if (!target) return;
      e.preventDefault();
      const top = target.getBoundingClientRect().top + window.pageYOffset - headerOffset();
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });

  /* -------------------------------------------------
   * Reveal-on-scroll (IntersectionObserver)
   * ------------------------------------------------- */
  const reveals = $$('.reveal, .reveal-word');
  if ('IntersectionObserver' in window && reveals.length) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
    reveals.forEach(el => io.observe(el));
  } else {
    reveals.forEach(el => el.classList.add('is-in'));
  }

  /* -------------------------------------------------
   * Hero word stagger (snappier than the global reveal)
   * ------------------------------------------------- */
  $$('.hero-title .word').forEach((w, i) => {
    const inner = w.querySelector('i');
    if (inner) inner.style.transitionDelay = (120 + i * 90) + 'ms';
  });
  // trigger on load
  window.addEventListener('load', () => {
    $$('.hero-title .word').forEach(w => w.classList.add('is-in'));
  });

  /* -------------------------------------------------
   * Stat counters (animate on first reveal)
   * ------------------------------------------------- */
  const counters = $$('.why-stat');
  if ('IntersectionObserver' in window && counters.length) {
    const cIO = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const stat   = entry.target;
        const target = parseInt(stat.dataset.target || '0', 10);
        const node   = stat.querySelector('.counter');
        if (!node) return;
        const dur = 1600;
        const start = performance.now();
        const tick = (now) => {
          const p = Math.min(1, (now - start) / dur);
          const ease = 1 - Math.pow(1 - p, 3); // easeOutCubic
          node.textContent = Math.round(target * ease).toLocaleString('he-IL');
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
        cIO.unobserve(stat);
      });
    }, { threshold: 0.4 });
    counters.forEach(c => cIO.observe(c));
  }

  /* -------------------------------------------------
   * Parallax — orbs follow scroll subtly (skips on reduced motion)
   * ------------------------------------------------- */
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reducedMotion) {
    const orbs = $$('.bg-decor .orb');
    let raf = null;
    const onParallax = () => {
      const y = window.scrollY;
      orbs.forEach((o, i) => {
        const speed = (i + 1) * 0.05;
        o.style.transform = `translate3d(${(i % 2 ? 1 : -1) * y * speed}px, ${y * speed * 0.6}px, 0)`;
      });
      raf = null;
    };
    window.addEventListener('scroll', () => {
      if (raf === null) raf = requestAnimationFrame(onParallax);
    }, { passive: true });

    /* Hero orb subtle mouse-tilt */
    const hero    = $('.hero');
    const heroOrb = $('.hero-orb');
    if (hero && heroOrb) {
      hero.addEventListener('mousemove', (e) => {
        const r = hero.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width  - 0.5;
        const y = (e.clientY - r.top)  / r.height - 0.5;
        heroOrb.style.transform = `translate(calc(-50% + ${x * 30}px), calc(-50% + ${y * 30}px)) rotate(${x * 10}deg)`;
      });
      hero.addEventListener('mouseleave', () => {
        heroOrb.style.transform = '';
      });
    }
  }

  /* -------------------------------------------------
   * Contact form (no backend; show graceful success)
   * ------------------------------------------------- */
  const form    = $('#contactForm');
  const success = $('#formSuccess');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const data = Object.fromEntries(new FormData(form).entries());
      // Open WhatsApp pre-filled with form data so the lead really lands
      const msg = `שלום, נרשמתי דרך האתר.%0A` +
        `שם: ${encodeURIComponent(data.name || '')}%0A` +
        `טלפון: ${encodeURIComponent(data.phone || '')}%0A` +
        `טיפול: ${encodeURIComponent(data.service || '')}%0A` +
        (data.message ? `הודעה: ${encodeURIComponent(data.message)}` : '');
      window.open(`https://wa.me/972500000000?text=${msg}`, '_blank', 'noopener');
      form.reset();
      if (success) {
        success.hidden = false;
        success.scrollIntoView({ behavior: 'smooth', block: 'center' });
        setTimeout(() => { success.hidden = true; }, 6000);
      }
    });
  }

  /* -------------------------------------------------
   * Gallery lightbox (lightweight)
   * ------------------------------------------------- */
  const gItems = $$('.g-item img');
  if (gItems.length) {
    const lb = document.createElement('div');
    lb.className = 'lightbox';
    lb.setAttribute('aria-hidden', 'true');
    lb.innerHTML = '<button class="lb-close" aria-label="סגרי">&times;</button><img alt="">';
    document.body.appendChild(lb);

    const lbImg   = lb.querySelector('img');
    const lbClose = lb.querySelector('.lb-close');
    const open  = (src, alt) => {
      lbImg.src = src; lbImg.alt = alt || '';
      lb.classList.add('is-open');
      lb.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    };
    const close = () => {
      lb.classList.remove('is-open');
      lb.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    };

    gItems.forEach(img => {
      img.addEventListener('click', () => open(img.currentSrc || img.src, img.alt));
    });
    lb.addEventListener('click', (e) => { if (e.target === lb || e.target === lbClose) close(); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });

    // Inject minimal lightbox styles once
    const css = `
      .lightbox{position:fixed;inset:0;z-index:200;background:rgba(26,20,20,.92);display:none;align-items:center;justify-content:center;padding:2rem;}
      .lightbox.is-open{display:flex;animation:lbIn .25s ease-out;}
      .lightbox img{max-width:min(1100px,92vw);max-height:88vh;border-radius:18px;box-shadow:0 30px 80px rgba(0,0,0,.6);}
      .lb-close{position:absolute;inset-block-start:1.2rem;inset-inline-end:1.2rem;width:44px;height:44px;border-radius:50%;background:rgba(255,255,255,.12);color:#fff;font-size:1.6rem;display:grid;place-items:center;backdrop-filter:blur(8px);}
      .lb-close:hover{background:rgba(255,255,255,.22);}
      @keyframes lbIn{from{opacity:0;}to{opacity:1;}}`;
    const styleTag = document.createElement('style');
    styleTag.textContent = css;
    document.head.appendChild(styleTag);
  }

  /* -------------------------------------------------
   * Tilt effect on service cards (subtle 3D)
   * ------------------------------------------------- */
  if (!reducedMotion && window.matchMedia('(hover:hover)').matches) {
    $$('.service-card').forEach(card => {
      card.addEventListener('mousemove', (e) => {
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width  - 0.5;
        const y = (e.clientY - r.top)  / r.height - 0.5;
        card.style.transform = `translateY(-6px) perspective(800px) rotateX(${ -y * 4 }deg) rotateY(${ x * 4 }deg)`;
      });
      card.addEventListener('mouseleave', () => { card.style.transform = ''; });
    });
  }
})();
