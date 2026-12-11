(() => {
  const yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  if (typeof window.replaceBrandIcons === 'function') {
    window.replaceBrandIcons(document);
  }
  if (window.lucide && typeof window.lucide.createIcons === 'function') {
    window.lucide.createIcons();
  }
  if (typeof window.replaceBrandIcons === 'function') {
    window.replaceBrandIcons(document);
  }

  // Theme Toggle (synced with index.html via localStorage 'theme')
  const themeToggle = document.getElementById('theme-toggle');
  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const isDark = document.documentElement.classList.toggle('dark');
      try {
        localStorage.setItem('theme', isDark ? 'dark' : 'light');
      } catch {
        // Ignore storage errors in restricted environments
      }
    });
  }

  // Mobile Menu Toggle
  const menuBtn = document.getElementById('menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  if (menuBtn && mobileMenu) {
    let menuOpen = false;
    const setMenuIcon = (open) => {
      menuBtn.innerHTML = open
        ? '<i data-lucide="x" style="width:26px;height:26px"></i>'
        : '<i data-lucide="menu" style="width:26px;height:26px"></i>';
      if (typeof window.replaceBrandIcons === 'function') {
        window.replaceBrandIcons(menuBtn);
      }
      if (window.lucide && typeof window.lucide.createIcons === 'function') {
        window.lucide.createIcons();
      }
    };

    const closeMenu = () => {
      if (!menuOpen) return;
      menuOpen = false;
      mobileMenu.style.maxHeight = '0px';
      menuBtn.setAttribute('aria-expanded', 'false');
      menuBtn.setAttribute('aria-label', 'Open menu');
      setMenuIcon(false);
    };

    menuBtn.addEventListener('click', () => {
      menuOpen = !menuOpen;
      mobileMenu.style.maxHeight = menuOpen ? mobileMenu.scrollHeight + 'px' : '0px';
      menuBtn.setAttribute('aria-expanded', String(menuOpen));
      menuBtn.setAttribute('aria-label', menuOpen ? 'Close menu' : 'Open menu');
      setMenuIcon(menuOpen);
    });

    mobileMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeMenu);
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && menuOpen) {
        closeMenu();
        menuBtn.focus();
      }
    });
  }

  // Scroll-to-Top Button
  const scrollTopBtn = document.getElementById('scroll-top');
  if (scrollTopBtn) {
    const syncScrollTop = () => {
      const on = window.scrollY > 360;
      scrollTopBtn.classList.toggle('opacity-0', !on);
      scrollTopBtn.classList.toggle('translate-y-10', !on);
      scrollTopBtn.classList.toggle('pointer-events-none', !on);
      scrollTopBtn.classList.toggle('opacity-100', on);
      scrollTopBtn.classList.toggle('translate-y-0', on);
    };
    syncScrollTop();
    window.addEventListener('scroll', syncScrollTop, { passive: true });
    scrollTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // Custom Cursor (matches index.html)
  const cursorWrap = document.getElementById('cursor-wrap');
  const cursorArrow = document.getElementById('cursor-arrow');
  if (cursorWrap && cursorArrow) {
    if (!window.matchMedia('(hover:hover) and (pointer:fine)').matches) {
      cursorWrap.remove();
    } else {
      window.addEventListener('mousemove', (e) => {
        cursorWrap.classList.add('ready');
        cursorArrow.style.transform = `translate(${e.clientX + 1}px, ${e.clientY + 1}px) rotate(-8deg)`;
      }, { passive: true });

      document.addEventListener('mouseover', (e) => {
        if (e.target.closest('[data-cursor-hover], a, button')) {
          cursorWrap.classList.add('hovering');
        }
      });

      document.addEventListener('mouseout', (e) => {
        if (e.target.closest('[data-cursor-hover], a, button')) {
          cursorWrap.classList.remove('hovering');
        }
      });
    }
  }

  // Scroll Reveal
  const revealNodes = [...document.querySelectorAll('.reveal')];
  if (revealNodes.length) {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!reducedMotion && 'IntersectionObserver' in window) {
      const io = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        });
      }, { threshold: 0.08, rootMargin: '40px 0px -10px 0px' });

      revealNodes.forEach((node) => io.observe(node));
    } else {
      revealNodes.forEach((node) => node.classList.add('visible'));
    }
  }

  // Case Study Gallery & Lightbox
  const mainFrame = document.getElementById('gallery-main-frame');
  const mainImage = document.getElementById('gallery-main-img');
  const mainCaption = document.getElementById('gallery-caption');
  const thumbButtons = [...document.querySelectorAll('.gallery-thumb')];
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxTitle = document.getElementById('lightbox-title');
  const lightboxClose = document.getElementById('lightbox-close');

  if (mainImage && mainCaption && thumbButtons.length) {
    thumbButtons.forEach((thumb) => {
      thumb.addEventListener('click', () => {
        const src = thumb.dataset.src;
        const alt = thumb.dataset.alt || '';
        const caption = thumb.dataset.caption || '';
        if (!src) return;

        mainImage.src = src;
        mainImage.alt = alt;
        mainCaption.textContent = caption;

        thumbButtons.forEach((btn) => {
          const isCurrent = btn === thumb;
          btn.classList.toggle('active', isCurrent);
          btn.setAttribute('aria-pressed', String(isCurrent));
        });
      });
    });
  }

  if (mainFrame && mainImage && lightbox && lightboxImg && lightboxClose) {
    let lastFocus = null;

    const openLightbox = () => {
      lastFocus = document.activeElement;
      lightboxImg.src = mainImage.src;
      lightboxImg.alt = mainImage.alt;
      if (lightboxTitle && mainCaption) {
        lightboxTitle.textContent = mainCaption.textContent;
      }
      lightbox.classList.remove('hidden');
      lightbox.classList.add('flex');
      lightbox.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
      lightboxClose.focus();
    };

    const closeLightbox = () => {
      lightbox.classList.add('hidden');
      lightbox.classList.remove('flex');
      lightbox.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
      if (lastFocus instanceof HTMLElement) {
        lastFocus.focus();
      }
    };

    mainFrame.addEventListener('click', openLightbox);
    mainFrame.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        openLightbox();
      }
    });

    lightboxClose.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', (event) => {
      if (event.target === lightbox) {
        closeLightbox();
      }
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && !lightbox.classList.contains('hidden')) {
        closeLightbox();
      }
    });
  }
})();
