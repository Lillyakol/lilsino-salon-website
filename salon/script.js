const nav = document.getElementById("site-nav");
const toggle = document.querySelector(".nav-toggle");

function setNav(open) {
  if (!nav || !toggle) return;
  nav.classList.toggle("open", open);
  toggle.setAttribute("aria-expanded", String(open));
  toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
}

if (toggle && nav) {
  toggle.addEventListener("click", () => {
    setNav(!nav.classList.contains("open"));
  });

  nav.addEventListener("click", (event) => {
    if (event.target instanceof HTMLAnchorElement) setNav(false);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") setNav(false);
  });
}

const year = document.getElementById("year");
if (year) year.textContent = `© ${new Date().getFullYear()} lilsino's salon`;
