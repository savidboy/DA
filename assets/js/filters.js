// Botones de filtro del catálogo: marca el activo y avisa el cambio.

export function initFilters(onFilter) {
  const buttons = document.querySelectorAll(".galeria-filtro");
  if (!buttons.length) return;

  function setFilter(cat) {
    buttons.forEach((b) => {
      const active = b.dataset.filter === cat;
      b.classList.toggle("active", active);
      b.setAttribute("aria-pressed", active ? "true" : "false");
    });
    onFilter(cat);
  }

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => setFilter(btn.dataset.filter));
  });
}
