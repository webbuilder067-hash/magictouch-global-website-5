document.addEventListener("DOMContentLoaded", function () {
  const button = document.getElementById("menu-toggle");
  const nav = document.getElementById("main-nav");
  if (button && nav) {
    const closeMenu = function () {
      nav.classList.remove("is-open"); button.classList.remove("is-active");
      button.setAttribute("aria-expanded", "false"); button.setAttribute("aria-label", "Open navigation");
    };
    button.addEventListener("click", function () {
      const opened = nav.classList.toggle("is-open"); button.classList.toggle("is-active", opened);
      button.setAttribute("aria-expanded", String(opened)); button.setAttribute("aria-label", opened ? "Close navigation" : "Open navigation");
    });
    nav.querySelectorAll("a").forEach(link => link.addEventListener("click", closeMenu));
    document.addEventListener("keydown", event => { if (event.key === "Escape") closeMenu(); });
    window.addEventListener("resize", () => { if (window.innerWidth > 760) closeMenu(); });
  }
  const year = document.getElementById("current-year"); if (year) year.textContent = new Date().getFullYear();
  // One shared Supabase manager serves index, about, services, how-it-works and contact.
  if (!document.querySelector('script[data-mt-site-manager="true"]')) {
    const manager = document.createElement("script"); manager.src = "js/site-manager.js"; manager.dataset.mtSiteManager = "true"; manager.defer = true; document.head.appendChild(manager);
  }
});
