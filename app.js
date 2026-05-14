/* global gsap, ScrollTrigger, Lenis */
(() => {
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const hasGsap = typeof gsap !== "undefined" && typeof ScrollTrigger !== "undefined";

  const loader = document.querySelector("[data-loader]");
  const header = document.querySelector("[data-header]");
  const progress = document.querySelector("[data-progress]");
  const cursor = document.querySelector("[data-cursor]");
  const menuToggle = document.querySelector("[data-menu-toggle]");
  const nav = document.querySelector("[data-nav]");

  if (hasGsap) {
    gsap.registerPlugin(ScrollTrigger);
  }

  // Smooth scrolling is wired to ScrollTrigger so pinned scenes stay precise.
  if (hasGsap && !prefersReducedMotion && typeof Lenis !== "undefined") {
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true
    });

    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add((time) => lenis.raf(time * 1000));
    gsap.ticker.lagSmoothing(0);

    document.querySelectorAll('a[href^="#"]').forEach((link) => {
      link.addEventListener("click", (event) => {
        const target = document.querySelector(link.getAttribute("href"));
        if (!target) return;
        event.preventDefault();
        lenis.scrollTo(target, { offset: -70 });
        closeMenu();
      });
    });
  }

  window.addEventListener("load", () => {
    window.setTimeout(() => loader?.classList.add("is-hidden"), 450);
    initHero();
  });

  window.addEventListener("scroll", updateChrome, { passive: true });
  updateChrome();

  menuToggle?.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("is-open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  document.querySelectorAll("[data-nav] a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  function closeMenu() {
    nav?.classList.remove("is-open");
    menuToggle?.setAttribute("aria-expanded", "false");
  }

  function updateChrome() {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = max > 0 ? window.scrollY / max : 0;
    progress.style.transform = `scaleX(${Math.min(ratio, 1)})`;
    header?.classList.toggle("is-scrolled", window.scrollY > 24);
  }

  // Accessible custom cursor with magnetic feedback on interactive elements.
  if (hasGsap && cursor && !prefersReducedMotion && window.matchMedia("(pointer: fine)").matches) {
    window.addEventListener("pointermove", (event) => {
      gsap.to(cursor, {
        x: event.clientX,
        y: event.clientY,
        duration: 0.16,
        ease: "power2.out"
      });
    });

    document.querySelectorAll("a, button, .magnetic, [data-tilt]").forEach((item) => {
      item.addEventListener("pointerenter", () => cursor.classList.add("is-active"));
      item.addEventListener("pointerleave", () => cursor.classList.remove("is-active"));
    });
  }

  splitWords();
  initLightbox();
  initReviews();

  if (!hasGsap || prefersReducedMotion) {
    document.querySelectorAll(".reveal-up, .reveal-text, .specialty-card").forEach((item) => {
      item.style.opacity = 1;
      item.style.transform = "none";
    });
    return;
  }

  initScrollAnimations();
  initParallax();
  initHorizontalSpecialties();
  initCounters();
  initTiltCards();

  function splitWords() {
    document.querySelectorAll(".split-words").forEach((node) => {
      const words = node.textContent.trim().split(/\s+/);
      node.innerHTML = words.map((word) => `<span class="word"><span>${word}</span></span>`).join(" ");
    });
  }

  function initHero() {
    if (!hasGsap || prefersReducedMotion) return;

    const tl = gsap.timeline({ defaults: { ease: "power4.out" } });
    tl.from(".site-header", { y: -24, opacity: 0, duration: 0.7 })
      .from(".hero .word span", { yPercent: 105, duration: 1.05, stagger: 0.045 }, "-=0.2")
      .from(".hero .reveal-up", { y: 34, opacity: 0, duration: 0.8, stagger: 0.12 }, "-=0.65")
      .from(".scroll-cue", { opacity: 0, y: 18, duration: 0.55 }, "-=0.35");

    gsap.to(".hero__media img", {
      scale: 1.18,
      ease: "none",
      scrollTrigger: {
        trigger: ".hero",
        start: "top top",
        end: "bottom top",
        scrub: true
      }
    });
  }

  function initScrollAnimations() {
    gsap.utils.toArray(".reveal-up").forEach((item) => {
      gsap.from(item, {
        y: 46,
        opacity: 0,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: {
          trigger: item,
          start: "top 84%",
          once: true
        }
      });
    });

    gsap.utils.toArray(".reveal-text").forEach((item) => {
      const text = item.textContent;
      item.innerHTML = `<span class="split-line">${text}</span>`;
      gsap.from(item.querySelector(".split-line"), {
        yPercent: 105,
        opacity: 0,
        duration: 1,
        ease: "power4.out",
        scrollTrigger: {
          trigger: item,
          start: "top 82%",
          once: true
        }
      });
    });

    const aboutTl = gsap.timeline({
      scrollTrigger: {
        trigger: ".about",
        start: "top 70%",
        end: "center 35%",
        scrub: 1
      }
    });

    aboutTl
      .to("[data-image-mask]", { clipPath: "inset(0% 0% 0% 0%)", ease: "power2.out" }, 0)
      .to("[data-image-mask] img", { scale: 1, ease: "none" }, 0)
      .to("[data-rotate]", { rotate: 120, ease: "none" }, 0);

    gsap.from(".service-card", {
      y: 50,
      opacity: 0,
      stagger: 0.07,
      duration: 0.75,
      ease: "power3.out",
      scrollTrigger: {
        trigger: ".services__grid",
        start: "top 82%",
        once: true
      }
    });

    gsap.from(".masonry .gallery-item", {
      y: 60,
      opacity: 0,
      stagger: 0.08,
      duration: 0.85,
      ease: "power3.out",
      scrollTrigger: {
        trigger: ".masonry",
        start: "top 82%",
        once: true
      }
    });

    gsap.from(".footer", {
      y: 42,
      opacity: 0,
      duration: 0.9,
      ease: "power3.out",
      scrollTrigger: {
        trigger: ".footer",
        start: "top 90%",
        once: true
      }
    });

    gsap.to(".freshness__inner", {
      yPercent: -18,
      ease: "none",
      scrollTrigger: {
        trigger: ".freshness",
        start: "top bottom",
        end: "bottom top",
        scrub: true
      }
    });

    ScrollTrigger.create({
      trigger: ".freshness",
      start: "top top",
      end: "+=80%",
      pin: true,
      pinSpacing: true
    });
  }

  function initParallax() {
    gsap.utils.toArray("[data-parallax]").forEach((layer) => {
      const speed = Number(layer.dataset.speed || 0);
      gsap.to(layer, {
        yPercent: speed,
        ease: "none",
        scrollTrigger: {
          trigger: layer.closest("section") || layer,
          start: "top bottom",
          end: "bottom top",
          scrub: true
        }
      });
    });
  }

  function initHorizontalSpecialties() {
    const track = document.querySelector("[data-horizontal]");
    if (!track) return;

    const getDistance = () => Math.max(0, track.scrollWidth - window.innerWidth + 40);

    gsap.from(".specialty-card", {
      y: 70,
      opacity: 0,
      stagger: 0.08,
      duration: 0.9,
      ease: "power3.out",
      scrollTrigger: {
        trigger: ".specialties",
        start: "top 70%",
        once: true
      }
    });

    gsap.to(track, {
      x: () => -getDistance(),
      ease: "none",
      scrollTrigger: {
        trigger: ".specialties",
        start: "top top",
        end: () => `+=${getDistance()}`,
        pin: true,
        scrub: 1,
        invalidateOnRefresh: true
      }
    });
  }

  function initCounters() {
    document.querySelectorAll("[data-count]").forEach((counter) => {
      const target = Number(counter.dataset.count);
      const state = { value: 0 };
      gsap.to(state, {
        value: target,
        duration: 1.4,
        ease: "power2.out",
        onUpdate: () => {
          counter.textContent = Math.round(state.value).toLocaleString("fr-FR");
        },
        scrollTrigger: {
          trigger: counter,
          start: "top 86%",
          once: true
        }
      });
    });
  }

  function initTiltCards() {
    document.querySelectorAll("[data-tilt]").forEach((card) => {
      card.addEventListener("pointermove", (event) => {
        const rect = card.getBoundingClientRect();
        const px = (event.clientX - rect.left) / rect.width - 0.5;
        const py = (event.clientY - rect.top) / rect.height - 0.5;
        gsap.to(card, {
          rotateY: px * 7,
          rotateX: py * -7,
          y: -8,
          duration: 0.35,
          ease: "power2.out"
        });
      });

      card.addEventListener("pointerleave", () => {
        gsap.to(card, {
          rotateY: 0,
          rotateX: 0,
          y: 0,
          duration: 0.45,
          ease: "elastic.out(1, 0.55)"
        });
      });
    });
  }

  function initReviews() {
    const reviews = [...document.querySelectorAll(".review")];
    if (!reviews.length) return;
    let index = 0;

    window.setInterval(() => {
      reviews[index].classList.remove("active");
      index = (index + 1) % reviews.length;
      reviews[index].classList.add("active");
    }, 4200);
  }

  function initLightbox() {
    const lightbox = document.querySelector("[data-lightbox]");
    const image = lightbox?.querySelector("img");
    const closeButton = document.querySelector("[data-lightbox-close]");
    if (!lightbox || !image) return;

    document.querySelectorAll("[data-full]").forEach((item) => {
      item.addEventListener("click", () => {
        image.src = item.dataset.full;
        image.alt = item.querySelector("img")?.alt || "Image de la galerie";
        lightbox.classList.add("is-open");
        lightbox.setAttribute("aria-hidden", "false");
        document.body.classList.add("is-locked");
      });
    });

    const close = () => {
      lightbox.classList.remove("is-open");
      lightbox.setAttribute("aria-hidden", "true");
      document.body.classList.remove("is-locked");
      window.setTimeout(() => {
        image.src = "";
      }, 250);
    };

    closeButton?.addEventListener("click", close);
    lightbox.addEventListener("click", (event) => {
      if (event.target === lightbox) close();
    });
    window.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && lightbox.classList.contains("is-open")) close();
    });
  }
})();
