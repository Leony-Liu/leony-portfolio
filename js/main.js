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

const imageViewer = document.querySelector("[data-image-viewer]");

if (imageViewer) {
  const viewerImage = document.createElement("img");
  imageViewer.append(viewerImage);

  document.querySelectorAll("[data-image-preview]").forEach((link) => {
    link.addEventListener("click", (event) => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      viewerImage.src = link.href;
      viewerImage.alt = link.querySelector("img").alt;
      imageViewer.showModal();
    });
  });

  imageViewer.addEventListener("click", (event) => {
    if (event.target === imageViewer) imageViewer.close();
  });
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
    if (visible && !imageViewer?.open) {
      timer = setTimeout(() => {
        if (!imageViewer?.open) showSlide(current + 1);
      }, 6000);
    }
  }

  function showSlide(index) {
    current = (index + slides.length) % slides.length;
    slides.forEach((slide, slideIndex) => {
      const active = slideIndex === current;
      slide.inert = !active;
      slide.setAttribute("aria-hidden", String(!active));
      dots[slideIndex].setAttribute("aria-current", String(active));
    });
    scheduleNext();
  }

  controls.querySelectorAll("[data-carousel-step]").forEach((button) => {
    button.addEventListener("click", () => showSlide(current + Number(button.dataset.carouselStep)));
  });

  showSlide(current);
  carousel.setAttribute("data-carousel-ready", "");
  controls.hidden = false;
  imageViewer?.addEventListener("close", scheduleNext);

  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.intersectionRatio >= 0.25;
    scheduleNext();
  }, { threshold: 0.25 });
  observer.observe(carousel);
});

const siteFooter = document.querySelector(".site-footer");

if (siteFooter) {
  const notice = document.createElement("dialog");
  notice.className = "rights-notice";
  notice.setAttribute("aria-labelledby", "rights-notice-title");
  notice.innerHTML = `
    <div class="rights-notice-header">
      <h2 id="rights-notice-title">内容权益与使用说明</h2>
      <form method="dialog">
        <button class="rights-notice-close" type="submit" aria-label="关闭内容权益与使用说明" autofocus>×</button>
      </form>
    </div>
    <p>本网站为刘弘懿的个人作品集，用于展示本人独立完成或参与的项目，以及本人在其中承担的工作。合作项目中的图片、视频、设计稿与演示片段等素材，其权利归属依创作情况、合作约定及相关授权确定。第三方素材的相关权利由相应权利人享有。</p>
    <p>本站公开展示素材，仅供浏览与作品交流。除法律另有规定或素材已明确标注适用许可外，未经相应权利人事先许可，请勿将本站素材复制、转载、剪辑、改编、重新发布，或用于个人作品集、宣传、投稿及商业用途。请保留原有署名、来源标注和水印。</p>
    <p>如需申请使用素材，或对署名、来源及授权范围有疑问，请联系 <a href="mailto:L.hongyi@outlook.com">L.hongyi@outlook.com</a>，并注明项目名称和相关素材。</p>
  `;
  document.body.append(notice);

  const trigger = document.createElement("button");
  trigger.type = "button";
  trigger.className = "rights-notice-trigger";
  trigger.textContent = "内容权益与使用说明";
  trigger.setAttribute("aria-haspopup", "dialog");
  trigger.addEventListener("click", () => notice.showModal());
  siteFooter.append(trigger);
}
