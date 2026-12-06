(() => {
  const header = document.querySelector(".site-header");
  const navToggle = document.querySelector(".nav-toggle");
  const navLinks = document.querySelector(".nav-links");
  const navItems = [...document.querySelectorAll(".nav-links a[href^='#']")];
  const yearEl = document.getElementById("year");

  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // Sticky Header State
  if (header && !header.classList.contains("subpage-header")) {
    const syncHeader = () => {
      header.classList.toggle("scrolled", window.scrollY > 18);
    };
    syncHeader();
    window.addEventListener("scroll", syncHeader, { passive: true });
  }

  // Mobile Menu Toggle
  if (navToggle && navLinks) {
    const closeMenu = () => {
      navLinks.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
      navToggle.setAttribute("aria-label", "Open navigation menu");
    };

    navToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
      navToggle.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
    });

    navLinks.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMenu));

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && navLinks.classList.contains("open")) {
        closeMenu();
        navToggle.focus();
      }
    });

    document.addEventListener("click", (event) => {
      if (
        navLinks.classList.contains("open") &&
        !navLinks.contains(event.target) &&
        !navToggle.contains(event.target)
      ) {
        closeMenu();
      }
    });
  }

  // Deterministic Active Section Tracking (clears highlight cleanly at Hero top)
  const trackedSections = [...document.querySelectorAll("main section[id]")];
  const setActiveLink = (sectionId) => {
    navItems.forEach((item) => {
      item.classList.toggle("active", item.getAttribute("href") === `#${sectionId}`);
    });
  };

  if (trackedSections.length && navItems.length) {
    let targetLockId = null;
    let lockExpiresAt = 0;

    const syncActiveNav = () => {
      const scrollY = window.scrollY;
      if (targetLockId && Date.now() < lockExpiresAt) {
        if (scrollY < 120) {
          targetLockId = null;
        } else {
          setActiveLink(targetLockId);
          return;
        }
      }
      targetLockId = null;

      const nearBottom = window.innerHeight + scrollY >= document.documentElement.scrollHeight - 40;
      if (nearBottom) {
        setActiveLink(trackedSections[trackedSections.length - 1].id);
        return;
      }

      const probeY = scrollY + 150;
      let currentId = trackedSections[0].id;
      for (const section of trackedSections) {
        if (section.offsetTop <= probeY) {
          currentId = section.id;
        }
      }
      setActiveLink(currentId);
    };

    navItems.forEach((item) => {
      item.addEventListener("click", () => {
        const href = item.getAttribute("href") || "";
        if (href.startsWith("#")) {
          targetLockId = href.slice(1);
          lockExpiresAt = Date.now() + 650;
          setActiveLink(targetLockId);
        }
      });
    });

    syncActiveNav();
    window.addEventListener("scroll", syncActiveNav, { passive: true });
    window.addEventListener("hashchange", syncActiveNav);
  }

  // Scroll Reveal Animations with Instant Anchor-Jump & Viewport Sweep
  const revealNodes = [...document.querySelectorAll(".reveal")];
  if (revealNodes.length) {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const revealVisibleInViewport = () => {
      const limitY = window.innerHeight * 1.08;
      revealNodes.forEach((node) => {
        if (node.classList.contains("visible")) return;
        const rect = node.getBoundingClientRect();
        if (rect.top <= limitY) {
          node.classList.add("visible");
        }
      });
    };

    const revealTargetSection = (hash) => {
      if (!hash || !hash.startsWith("#")) return;
      const target = document.querySelector(hash);
      if (!target) return;
      target.querySelectorAll(".reveal").forEach((node) => node.classList.add("visible"));
      if (target.classList.contains("reveal")) {
        target.classList.add("visible");
      }
    };

    if (!reducedMotion && "IntersectionObserver" in window) {
      const revealObserver = new IntersectionObserver(
        (entries, observer) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          });
        },
        { threshold: 0.01, rootMargin: "60px 0px -20px 0px" }
      );
      revealNodes.forEach((node) => revealObserver.observe(node));

      window.addEventListener("scroll", revealVisibleInViewport, { passive: true });
      window.addEventListener("hashchange", () => {
        revealTargetSection(window.location.hash);
        window.setTimeout(revealVisibleInViewport, 250);
      });

      document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
        anchor.addEventListener("click", () => {
          revealTargetSection(anchor.getAttribute("href"));
          window.setTimeout(revealVisibleInViewport, 300);
          window.setTimeout(revealVisibleInViewport, 750);
        });
      });

      revealVisibleInViewport();
      if (window.location.hash) {
        revealTargetSection(window.location.hash);
      }
    } else {
      revealNodes.forEach((node) => node.classList.add("visible"));
    }
  }

  // Project Filter Bar
  const filterButtons = [...document.querySelectorAll(".filter-btn")];
  const projectItems = [...document.querySelectorAll("[data-categories]")];
  const projectGroups = [...document.querySelectorAll("[data-project-group]")];
  const comparisonGrid = document.getElementById("comparison-grid");
  const emptyNotice = document.getElementById("filter-empty");

  if (filterButtons.length && projectItems.length) {
    filterButtons.forEach((button) => {
      button.addEventListener("click", () => {
        const filter = button.dataset.filter || "all";

        filterButtons.forEach((btn) => {
          const active = btn === button;
          btn.classList.toggle("active", active);
          btn.setAttribute("aria-pressed", String(active));
        });

        let visibleTotal = 0;
        projectItems.forEach((item) => {
          const categories = (item.dataset.categories || "").split(/\s+/);
          const matches = filter === "all" || categories.includes(filter);
          item.classList.toggle("is-hidden", !matches);
          if (matches) {
            item.classList.add("visible");
            visibleTotal += 1;
          }
        });

        projectGroups.forEach((group) => {
          const visibleInGroup = group.querySelectorAll("[data-categories]:not(.is-hidden)").length;
          group.classList.toggle("is-hidden", visibleInGroup === 0);
        });

        if (comparisonGrid) {
          const visibleComp = comparisonGrid.querySelectorAll("[data-categories]:not(.is-hidden)").length;
          comparisonGrid.classList.toggle("single-match", visibleComp === 1);
        }

        if (emptyNotice) {
          emptyNotice.classList.toggle("is-hidden", visibleTotal > 0);
        }
      });
    });
  }

  // Copy Email Button
  const copyBtn = document.getElementById("copy-email-btn");
  const copyLabel = document.getElementById("copy-email-label");
  if (copyBtn && copyLabel) {
    copyBtn.addEventListener("click", async () => {
      const email = copyBtn.dataset.email || "";
      if (!email) return;
      try {
        if (navigator.clipboard) {
          await navigator.clipboard.writeText(email);
          const original = copyLabel.textContent;
          copyLabel.textContent = "Copied";
          window.setTimeout(() => {
            copyLabel.textContent = original;
          }, 2000);
        }
      } catch {
        copyLabel.textContent = "Copy";
      }
    });
  }

  // Case Study Interactive Gallery & Lightbox
  const mainFrame = document.getElementById("gallery-main-frame");
  const mainImage = document.getElementById("gallery-main-img");
  const mainCaption = document.getElementById("gallery-caption");
  const thumbButtons = [...document.querySelectorAll(".gallery-thumb")];
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxTitle = document.getElementById("lightbox-title");
  const lightboxClose = document.getElementById("lightbox-close");

  if (mainImage && mainCaption && thumbButtons.length) {
    thumbButtons.forEach((thumb) => {
      thumb.addEventListener("click", () => {
        const src = thumb.dataset.src;
        const alt = thumb.dataset.alt || "";
        const caption = thumb.dataset.caption || "";
        if (!src) return;

        mainImage.src = src;
        mainImage.alt = alt;
        mainCaption.textContent = caption;

        thumbButtons.forEach((btn) => {
          const isCurrent = btn === thumb;
          btn.classList.toggle("active", isCurrent);
          btn.setAttribute("aria-pressed", String(isCurrent));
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
      lightbox.classList.add("open");
      lightbox.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
      lightboxClose.focus();
    };

    const closeLightbox = () => {
      lightbox.classList.remove("open");
      lightbox.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
      if (lastFocus instanceof HTMLElement) {
        lastFocus.focus();
      }
    };

    mainFrame.addEventListener("click", openLightbox);
    mainFrame.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openLightbox();
      }
    });

    lightboxClose.addEventListener("click", closeLightbox);
    lightbox.addEventListener("click", (event) => {
      if (event.target === lightbox) {
        closeLightbox();
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && lightbox.classList.contains("open")) {
        closeLightbox();
      }
    });
  }
})();
