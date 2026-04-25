(() => {
  const header = document.getElementById("site-header");
  const nav = document.getElementById("main-nav");
  const menuButton = document.querySelector(".menu-toggle");
  const navLinks = document.querySelectorAll(".main-nav__link");
  const scrollTopButton = document.getElementById("scroll-top");

  const slides = Array.from(document.querySelectorAll(".hero-slide"));
  const dotsContainer = document.querySelector(".slider-dots");
  const prevControl = document.querySelector(".slider-control--prev");
  const nextControl = document.querySelector(".slider-control--next");

  const setScrolledState = () => {
    header.classList.toggle("is-scrolled", window.scrollY > 10);
    scrollTopButton.classList.toggle("is-visible", window.scrollY > 380);
  };

  const closeMenu = () => {
    menuButton.setAttribute("aria-expanded", "false");
    nav.classList.remove("is-open");
  };

  if (menuButton && nav) {
    menuButton.addEventListener("click", () => {
      const isOpen = menuButton.getAttribute("aria-expanded") === "true";
      menuButton.setAttribute("aria-expanded", String(!isOpen));
      nav.classList.toggle("is-open", !isOpen);
    });

    navLinks.forEach((link) => link.addEventListener("click", closeMenu));
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        closeMenu();
      }
    });
  }

  let activeIndex = 0;
  let sliderTimer = null;

  const renderDots = () => {
    if (!dotsContainer) return;
    dotsContainer.innerHTML = "";
    slides.forEach((_, index) => {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.className = "slider-dot";
      dot.setAttribute("aria-label", `Go to slide ${index + 1}`);
      dot.addEventListener("click", () => goToSlide(index));
      dotsContainer.append(dot);
    });
  };

  const goToSlide = (index) => {
    slides.forEach((slide, i) => slide.classList.toggle("is-active", i === index));
    dotsContainer?.querySelectorAll(".slider-dot").forEach((dot, i) => dot.classList.toggle("is-active", i === index));
    activeIndex = index;
  };

  const nextSlide = () => goToSlide((activeIndex + 1) % slides.length);
  const prevSlide = () => goToSlide((activeIndex - 1 + slides.length) % slides.length);

  const startSlider = () => {
    if (slides.length < 2) return;
    clearInterval(sliderTimer);
    sliderTimer = setInterval(nextSlide, 5200);
  };

  if (slides.length) {
    renderDots();
    goToSlide(0);
    startSlider();
    nextControl?.addEventListener("click", nextSlide);
    prevControl?.addEventListener("click", prevSlide);
  }

  const counters = document.querySelectorAll(".stat__number[data-count]");
  const countUp = (element) => {
    const target = Number(element.dataset.count || 0);
    const start = performance.now();
    const duration = 1300;

    const step = (now) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      element.textContent = Math.floor(target * eased).toLocaleString();
      if (progress < 1) requestAnimationFrame(step);
    };

    requestAnimationFrame(step);
  };

  const revealItems = document.querySelectorAll(".reveal");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          if (entry.target.matches(".stat__number")) {
            countUp(entry.target);
          }
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.25 }
  );

  revealItems.forEach((item) => observer.observe(item));
  counters.forEach((counter) => observer.observe(counter));

  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const activeId = entry.target.getAttribute("id");
        navLinks.forEach((link) => {
          const matches = link.getAttribute("href") === `#${activeId}`;
          link.classList.toggle("is-active", matches);
        });
      });
    },
    { rootMargin: "-45% 0px -40% 0px" }
  );

  document.querySelectorAll("main section[id]").forEach((section) => sectionObserver.observe(section));

  scrollTopButton?.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  window.addEventListener("scroll", setScrolledState, { passive: true });
  setScrolledState();
})();
