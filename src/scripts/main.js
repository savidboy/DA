// Navegación móvil y fotografía de la sección Ocasiones.
// Cada bloque se activa solo si sus elementos existen en la página.

(function initNav() {
  const toggle = document.getElementById("nav-toggle");
  const menu = document.getElementById("nav-menu");
  if (!toggle || !menu) return;

  toggle.classList.add("ready");
  function setOpen(open) {
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    toggle.setAttribute(
      "aria-label",
      open ? "Cerrar menú de navegación" : "Abrir menú de navegación",
    );
    menu.classList.toggle("open", open);
  }

  toggle.addEventListener("click", () => {
    setOpen(toggle.getAttribute("aria-expanded") !== "true");
  });
  menu.addEventListener("click", (e) => {
    if (e.target.closest("a")) setOpen(false);
  });
  menu.addEventListener("focusout", (event) => {
    if (!menu.contains(event.relatedTarget) && event.relatedTarget !== toggle)
      setOpen(false);
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
      setOpen(false);
      toggle.focus();
    }
  });
  window.addEventListener("resize", () => {
    if (window.innerWidth > 940) setOpen(false);
  });
})();

// Al pasar el cursor o enfocar cada ocasión, la fotografía cambia con un
// fundido breve. En móvil la lista funciona sin hover porque son enlaces.
(function initOccasions() {
  const img = document.getElementById("ocasion-img");
  if (!img) return;
  const rows = document.querySelectorAll(".ocasion-row[data-img]");
  let timer = null;

  function show(row) {
    if (img.getAttribute("src") === row.dataset.img) return;
    if (timer) clearTimeout(timer);
    img.classList.add("is-fading");
    timer = setTimeout(() => {
      img.removeAttribute("srcset");
      img.src = row.dataset.img;
      img.alt = row.dataset.alt || "";
      img.classList.remove("is-fading");
    }, 160);
  }

  rows.forEach((row) => {
    row.addEventListener("mouseenter", () => show(row));
    row.addEventListener("focusin", () => show(row));
  });
})();
