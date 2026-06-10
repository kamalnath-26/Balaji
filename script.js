document.addEventListener("DOMContentLoaded", () => {
  const preloader = document.getElementById("preloader");
  const navToggle = document.getElementById("navToggle");
  const mainNav = document.getElementById("mainNav");
  const year = document.getElementById("year");
  const header = document.querySelector(".site-header");
  const profilePhoto = document.querySelector(".profile-photo img, .about-photo-orbit img");
  const testimonialTrack = document.getElementById("testimonialTrack");
  const typingWord = document.getElementById("typingWord");
  const portfolioFilters = document.querySelectorAll(".filter-row button[data-filter]");
  const portfolioCards = document.querySelectorAll(".poster-card[data-category]");
  const posterImageCards = document.querySelectorAll(".poster-image-card");
  const statNumbers = document.querySelectorAll(".stat-number[data-count]");
  const imageLightbox = document.getElementById("imageLightbox");
  const imageLightboxImg = document.getElementById("imageLightboxImg");
  const imageLightboxCloseButtons = document.querySelectorAll("[data-image-lightbox-close]");
  const projectModal = document.getElementById("projectModal");
  const projectModalOpen = document.getElementById("projectModalOpen");
  const projectForm = document.getElementById("projectForm");
  const projectModalCloseButtons = document.querySelectorAll("[data-modal-close]");

  const hidePreloader = () => {
    if (!preloader) return;
    preloader.classList.add("is-hidden");
    document.body.classList.remove("preloader-active");

    window.setTimeout(() => {
      preloader.remove();
    }, 260);
  };

  window.addEventListener("load", () => {
    window.setTimeout(hidePreloader, 650);
  });

  window.setTimeout(hidePreloader, 1100);

  if (year) {
    year.textContent = new Date().getFullYear();
  }

  if (typingWord) {
    const words = ["Digital Marketing", "Content Writing", "Google Ads", "Analytics"];
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion) {
      typingWord.textContent = words[1];
    } else {
      let wordIndex = 0;
      let letterIndex = words[wordIndex].length;
      let isDeleting = true;

      const typeLoop = () => {
        const currentWord = words[wordIndex];
        typingWord.textContent = currentWord.slice(0, letterIndex);

        if (isDeleting) {
          letterIndex -= 1;

          if (letterIndex < 0) {
            isDeleting = false;
            wordIndex = (wordIndex + 1) % words.length;
            letterIndex = 0;
          }
        } else {
          letterIndex += 1;

          if (letterIndex > words[wordIndex].length) {
            isDeleting = true;
            window.setTimeout(typeLoop, 1200);
            return;
          }
        }

        window.setTimeout(typeLoop, isDeleting ? 58 : 92);
      };

      window.setTimeout(typeLoop, 900);
    }
  }

  let lastTrailTime = 0;
  const canShowCursorTrail =
    window.matchMedia("(pointer: fine)").matches &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (canShowCursorTrail) {
    document.addEventListener(
      "mousemove",
      (event) => {
        const now = Date.now();
        if (now - lastTrailTime < 28) return;
        lastTrailTime = now;

        const dot = document.createElement("span");
        dot.className = "cursor-trail";
        dot.style.left = `${event.pageX}px`;
        dot.style.top = `${event.pageY}px`;
        document.body.appendChild(dot);

        window.setTimeout(() => {
          dot.remove();
        }, 560);
      },
      { passive: true }
    );
  }

  profilePhoto?.addEventListener("error", () => {
    profilePhoto.style.display = "none";
  });

  if (testimonialTrack) {
    const testimonials = Array.from(testimonialTrack.children);
    let testimonialIndex = 0;

    const getVisibleCount = () => (window.matchMedia("(max-width: 820px)").matches ? 1 : 3);
    const getMaxIndex = () => Math.max(testimonials.length - getVisibleCount(), 0);

    const updateTestimonials = () => {
      testimonialIndex = Math.min(testimonialIndex, getMaxIndex());
      const firstCard = testimonials[0];
      const gap = parseFloat(window.getComputedStyle(testimonialTrack).gap) || 0;
      const slideWidth = firstCard.getBoundingClientRect().width + gap;

      testimonialTrack.style.transform = `translateX(-${testimonialIndex * slideWidth}px)`;
    };

    const moveTestimonials = () => {
      const maxIndex = getMaxIndex();
      testimonialIndex = testimonialIndex >= maxIndex ? 0 : testimonialIndex + 1;

      updateTestimonials();
    };

    window.addEventListener("resize", () => {
      updateTestimonials();
    });

    updateTestimonials();
    window.setInterval(moveTestimonials, 3000);
  }

  if (portfolioFilters.length && portfolioCards.length) {
    const showPortfolioCategory = (category) => {
      portfolioFilters.forEach((button) => {
        const isActive = button.dataset.filter === category;
        button.classList.toggle("is-active", isActive);
        button.setAttribute("aria-pressed", String(isActive));
      });

      portfolioCards.forEach((card) => {
        card.classList.toggle("is-hidden", card.dataset.category !== category);
      });
    };

    portfolioFilters.forEach((button) => {
      button.addEventListener("click", () => {
        showPortfolioCategory(button.dataset.filter);
      });
    });

    showPortfolioCategory("branding");
  }

  if (statNumbers.length) {
    const animateStatNumber = (number) => {
      if (number.dataset.counted === "true") return;
      number.dataset.counted = "true";

      const target = Number(number.dataset.count || 0);
      const suffix = number.dataset.suffix || "";
      const duration = 2400;
      const startTime = performance.now();

      const updateNumber = (currentTime) => {
        const progress = Math.min((currentTime - startTime) / duration, 1);
        const easedProgress = 1 - Math.pow(1 - progress, 3);
        const currentValue = Math.round(target * easedProgress);

        number.textContent = `${currentValue}${suffix}`;

        if (progress < 1) {
          requestAnimationFrame(updateNumber);
        } else {
          number.textContent = `${target}${suffix}`;
        }
      };

      requestAnimationFrame(updateNumber);
    };

    if ("IntersectionObserver" in window) {
      const statsObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              animateStatNumber(entry.target);
              statsObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.5 }
      );

      statNumbers.forEach((number) => statsObserver.observe(number));
    } else {
      statNumbers.forEach(animateStatNumber);
    }
  }

  const closeNav = () => {
    document.body.classList.remove("nav-open");
    navToggle?.setAttribute("aria-expanded", "false");
    navToggle?.setAttribute("aria-label", "Open navigation");
  };

  const openProjectModal = () => {
    if (!projectModal) return;
    projectModal.classList.add("is-open");
    projectModal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
    projectModal.querySelector(".project-form input")?.focus();
  };

  const closeProjectModal = () => {
    if (!projectModal) return;
    projectModal.classList.remove("is-open");
    projectModal.setAttribute("aria-hidden", "true");
    if (!imageLightbox?.classList.contains("is-open")) {
      document.body.classList.remove("modal-open");
    }
    projectModalOpen?.focus();
  };

  const openImageLightbox = (image) => {
    if (!imageLightbox || !imageLightboxImg || !image) return;
    imageLightboxImg.src = image.currentSrc || image.src;
    imageLightboxImg.alt = image.alt || "Poster preview";
    imageLightbox.classList.add("is-open");
    imageLightbox.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
    imageLightbox.querySelector(".image-lightbox-close")?.focus();
  };

  const closeImageLightbox = () => {
    if (!imageLightbox || !imageLightboxImg) return;
    imageLightbox.classList.remove("is-open");
    imageLightbox.setAttribute("aria-hidden", "true");
    imageLightboxImg.src = "";
    imageLightboxImg.alt = "";
    if (!projectModal?.classList.contains("is-open")) {
      document.body.classList.remove("modal-open");
    }
  };

  navToggle?.addEventListener("click", () => {
    const isOpen = document.body.classList.toggle("nav-open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
    navToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  });

  mainNav?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeNav);
  });

  projectModalOpen?.addEventListener("click", openProjectModal);

  projectModalCloseButtons.forEach((button) => {
    button.addEventListener("click", closeProjectModal);
  });

  posterImageCards.forEach((card) => {
    const image = card.querySelector("img");

    card.addEventListener("click", () => {
      openImageLightbox(image);
    });

    card.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openImageLightbox(image);
      }
    });
  });

  imageLightboxCloseButtons.forEach((button) => {
    button.addEventListener("click", closeImageLightbox);
  });

  projectForm?.addEventListener("submit", (event) => {
    event.preventDefault();

    const formData = new FormData(projectForm);
    const name = formData.get("name") || "";
    const email = formData.get("email") || "";
    const phone = formData.get("phone") || "";
    const projectSubject = formData.get("subject") || "";
    const message = formData.get("message") || "";
    const subject = encodeURIComponent(projectSubject || `New project enquiry from ${name}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nPhone: ${phone}\nSubject: ${projectSubject}\n\nMessage:\n${message}`
    );

    window.location.href = `mailto:rameshbalaji1206@gmail.com?subject=${subject}&body=${body}`;
    projectForm.reset();
    closeProjectModal();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeNav();
      closeImageLightbox();
      closeProjectModal();
    }
  });

  const updateHeader = () => {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 16);
  };

  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });

  const timeline = document.querySelector(".about-timeline");
  const revealItems = document.querySelectorAll(".reveal:not(.about-timeline)");

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.16 }
    );

    revealItems.forEach((item) => observer.observe(item));

    if (timeline) {
      const timelineObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              timelineObserver.unobserve(entry.target);
            }
          });
        },
        {
          rootMargin: "0px 0px -35% 0px",
          threshold: 0.24,
        }
      );

      timelineObserver.observe(timeline);
    }
  } else {
    revealItems.forEach((item) => item.classList.add("is-visible"));
    if (timeline) {
      timeline.classList.add("is-visible");
    }
  }
});
