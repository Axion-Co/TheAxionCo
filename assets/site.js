const year = document.getElementById("year");
if (year) year.textContent = String(new Date().getFullYear());

const menu = document.querySelector(".menu");
const nav = document.querySelector(".header nav");
const closeMenu = () => {
  nav?.classList.remove("open");
  menu?.setAttribute("aria-expanded", "false");
  menu?.setAttribute("aria-label", "Open navigation");
};
menu?.addEventListener("click", () => {
  const isOpen = menu.getAttribute("aria-expanded") !== "true";
  menu.setAttribute("aria-expanded", String(isOpen));
  menu.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  nav?.classList.toggle("open", isOpen);
});
nav?.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", closeMenu);
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeMenu();
});
document.addEventListener("click", (event) => {
  if (!nav || !menu || !nav.classList.contains("open")) return;
  if (!nav.contains(event.target) && !menu.contains(event.target)) closeMenu();
});
