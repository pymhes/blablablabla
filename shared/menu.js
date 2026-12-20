// design-explorations ortak mobil menü davranışı (bağımlılıksız, vanilla)
document.querySelectorAll("[data-menu-toggle]").forEach((btn) => {
  const nav = document.getElementById(btn.getAttribute("aria-controls"));
  if (!nav) return;
  const close = () => {
    nav.hidden = true;
    btn.setAttribute("aria-expanded", "false");
    btn.textContent = "Menu";
  };
  btn.addEventListener("click", () => {
    const open = nav.hidden;
    nav.hidden = !open;
    btn.setAttribute("aria-expanded", String(open));
    btn.textContent = open ? "Close" : "Menu";
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !nav.hidden) {
      close();
      btn.focus();
    }
  });
  nav.addEventListener("click", (e) => {
    if (e.target.closest("a")) close();
  });
});