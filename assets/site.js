document.documentElement.classList.add("js");
document.addEventListener("DOMContentLoaded", () => {
  const cfg = window.CONTEXTIKA || {};
  const menu = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".site-nav");
  const closeMenu = () => {
    if (!menu || !nav) return;
    menu.setAttribute("aria-expanded", "false");
    menu.textContent = "Menu";
    nav.classList.remove("is-open");
  };
  if (menu && nav) {
    menu.addEventListener("click", () => {
      const open = menu.getAttribute("aria-expanded") !== "true";
      menu.setAttribute("aria-expanded", String(open));
      menu.textContent = open ? "Close" : "Menu";
      nav.classList.toggle("is-open", open);
    });
    document.addEventListener("keydown", e => {
      if (e.key === "Escape" && menu.getAttribute("aria-expanded") === "true") {
        closeMenu(); menu.focus();
      }
    });
    nav.addEventListener("click", e => { if (e.target.closest("a")) closeMenu(); });
    window.matchMedia("(min-width: 851px)").addEventListener("change", e => { if(e.matches) closeMenu(); });
  }
  document.querySelectorAll("[data-year]").forEach(el => el.textContent = new Date().getFullYear());
  const email = "contextika@gmail.com";
  document.querySelectorAll("[data-contact-email]").forEach(el => {
    el.textContent = email;
    el.href = "mailto:" + email;
  });
});
