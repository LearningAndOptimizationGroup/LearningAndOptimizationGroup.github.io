const yearNode = document.getElementById("year");
if (yearNode) {
  yearNode.textContent = new Date().getFullYear();
}

const toggle = document.querySelector(".nav-toggle");
const nav = document.querySelector(".site-nav");

if (toggle && nav) {
  toggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(isOpen));
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
    });
  });
}

const reduceMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

if (!reduceMotionQuery.matches && "IntersectionObserver" in window) {
  const revealNodes = document.querySelectorAll(
    ".hero, .page-hero, .section, .card, .feature-project, .project-entry, .news-item, .person-card, .site-footer"
  );

  if (revealNodes.length > 0) {
    document.body.classList.add("has-reveal");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.16,
        rootMargin: "0px 0px -36px 0px",
      }
    );

    revealNodes.forEach((node, index) => {
      node.classList.add("reveal-target");
      node.style.setProperty("--reveal-delay", `${Math.min(index * 45, 280)}ms`);
      observer.observe(node);
    });
  }
}
