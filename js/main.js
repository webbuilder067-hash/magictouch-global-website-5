document.addEventListener("DOMContentLoaded", function () {
  const button = document.getElementById("menu-toggle");
  const nav = document.getElementById("main-nav");

  if (button && nav) {
    const closeMenu = function () {
      nav.classList.remove("is-open");
      button.classList.remove("is-active");
      button.setAttribute("aria-expanded", "false");
      button.setAttribute("aria-label", "Open navigation");
    };

    button.addEventListener("click", function () {
      const opened = nav.classList.toggle("is-open");
      button.classList.toggle("is-active", opened);
      button.setAttribute("aria-expanded", String(opened));
      button.setAttribute("aria-label", opened ? "Close navigation" : "Open navigation");
    });

    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") closeMenu();
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 760) closeMenu();
    });
  }

  const year = document.getElementById("current-year");
  if (year) year.textContent = new Date().getFullYear();

  // Load the shared public content/image manager on every page.
  const manager = document.createElement("script");
  manager.src = "js/site-manager.js";
  manager.defer = true;
  document.head.appendChild(manager);
});
