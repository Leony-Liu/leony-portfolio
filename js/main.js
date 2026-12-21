const navToggle = document.querySelector(".nav-toggle");
const topnav = document.querySelector(".topnav");
const anchorLinks = document.querySelectorAll('a[href^="#"]');
const navLinks = document.querySelectorAll(".topnav a[href^='#'], .rail-dot[href^='#'], .detail-toc a[href^='#']");

if (navToggle && topnav) {
  navToggle.addEventListener("click", () => {
    const isOpen = topnav.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  topnav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      topnav.classList.remove("is-open");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });
}

anchorLinks.forEach((link) => {
  link.addEventListener("click", (event) => {
    const targetId = link.getAttribute("href");
    if (!targetId || targetId === "#") return;

    const target = document.querySelector(targetId);
    if (!target) return;

    event.preventDefault();
    target.scrollIntoView({ behavior: "smooth", block: "start" });
    history.pushState(null, "", targetId);
  });
});

const navTargets = new Set(Array.from(navLinks, (link) => link.hash));
const navSections = Array.from(document.querySelectorAll("section[id]"))
  .filter((section) => navTargets.has(`#${section.id}`));

if (navSections.length) {
  let activeId;

  function updateActiveSection() {
    const scroller = document.scrollingElement;
    const atBottom = scroller.scrollTop > 0 &&
      scroller.scrollHeight - scroller.clientHeight - scroller.scrollTop <= 1;
    const currentSection = atBottom ? navSections.at(-1) : navSections.findLast((section) => {
      const scrollMargin = parseFloat(getComputedStyle(section).scrollMarginTop);
      return section.getBoundingClientRect().top <= scrollMargin + 1;
    }) || navSections[0];
    const id = `#${currentSection.id}`;

    if (id === activeId) return;
    activeId = id;
    navLinks.forEach((link) => {
      const isActive = link.hash === id;
      link.classList.toggle("active", isActive);
      if (isActive) {
        link.setAttribute("aria-current", "location");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }

  window.addEventListener("scroll", updateActiveSection, { passive: true });
  window.addEventListener("resize", updateActiveSection);
  window.addEventListener("pageshow", updateActiveSection);
  updateActiveSection();
}

document.querySelectorAll("[data-image-carousel]").forEach((carousel) => {
  const slides = Array.from(carousel.querySelectorAll("[data-carousel-slide]"));
  const controls = carousel.querySelector("[data-carousel-controls]");
  const pagination = carousel.querySelector("[data-carousel-dots]");
  if (slides.length < 2) return;

  let current = 0;
  let timer;
  let visible = false;
  const dots = slides.map((_, index) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = "image-carousel-dot";
    dot.setAttribute("aria-label", `查看第 ${index + 1} 张图片`);
    dot.addEventListener("click", () => showSlide(index));
    pagination.append(dot);
    return dot;
  });

  function scheduleNext() {
    clearTimeout(timer);
    if (visible) timer = setTimeout(() => showSlide(current + 1), 6000);
  }

  function showSlide(index) {
    current = (index + slides.length) % slides.length;
    slides.forEach((slide, slideIndex) => {
      slide.setAttribute("aria-hidden", String(slideIndex !== current));
      dots[slideIndex].setAttribute("aria-current", String(slideIndex === current));
    });
    scheduleNext();
  }

  controls.querySelectorAll("[data-carousel-step]").forEach((button) => {
    button.addEventListener("click", () => showSlide(current + Number(button.dataset.carouselStep)));
  });

  showSlide(current);
  carousel.setAttribute("data-carousel-ready", "");
  controls.hidden = false;

  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.intersectionRatio >= 0.25;
    scheduleNext();
  }, { threshold: 0.25 });
  observer.observe(carousel);
});
