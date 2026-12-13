// Catálogo: renderiza las tarjetas y controla el visor de fotografías
// (anterior/siguiente, teclado, gestos táctiles, Escape y foco atrapado).

import { PRODUCTS, filterProducts } from "./products.js";
import { initFilters } from "./filters.js";
import { waLink, productMessage } from "./whatsapp.js";

const BADGES = {
  ramos: "Ramos",
  cajas: "Cajas florales",
  combos: "Combos",
  novias: "Bodas",
  desayunos: "Desayunos",
  cumpleanos: "Cumpleaños",
  aniversarios: "Aniversarios",
};
const badge = (c) => BADGES[c] || c;

const grid = document.getElementById("galeria-grid");
const empty = document.getElementById("galeria-empty");

if (grid) {
  const modal = document.getElementById("lightbox-modal");
  const modalImg = document.getElementById("lightbox-img");
  const modalTitle = document.getElementById("lightbox-title");
  const modalCat = document.getElementById("lightbox-cat");
  const modalWaBtn = document.getElementById("lightbox-wa-btn");
  const modalClose = document.getElementById("lightbox-close");
  const modalPrev = document.getElementById("lightbox-prev");
  const modalNext = document.getElementById("lightbox-next");

  let lastFocused = null;
  let currentList = PRODUCTS.slice();
  let currentIndex = 0;

  function showProduct(i) {
    currentIndex = (i + currentList.length) % currentList.length;
    const p = currentList[currentIndex];
    modalImg.src = p.imagen;
    modalImg.alt = p.alt;
    modalTitle.textContent = p.nombre;
    modalCat.textContent = badge(p.categorias[0]);
    modalWaBtn.href = waLink(productMessage(p.nombre));
  }

  function openLightbox(list, index, trigger) {
    currentList = list;
    lastFocused = trigger || document.activeElement;
    showProduct(index);
    modal.classList.add("active");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
    modalClose.focus();
  }

  function closeLightbox() {
    if (!modal.classList.contains("active")) return;
    modal.classList.remove("active");
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
    if (lastFocused && typeof lastFocused.focus === "function") lastFocused.focus();
    lastFocused = null;
  }

  modalClose.addEventListener("click", closeLightbox);
  modalPrev.addEventListener("click", () => showProduct(currentIndex - 1));
  modalNext.addEventListener("click", () => showProduct(currentIndex + 1));
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeLightbox();
  });

  let touchX = null;
  modal.addEventListener(
    "touchstart",
    (e) => {
      touchX = e.changedTouches[0].clientX;
    },
    { passive: true },
  );
  modal.addEventListener(
    "touchend",
    (e) => {
      if (touchX === null) return;
      const dx = e.changedTouches[0].clientX - touchX;
      if (Math.abs(dx) > 48) showProduct(currentIndex + (dx < 0 ? 1 : -1));
      touchX = null;
    },
    { passive: true },
  );

  document.addEventListener("keydown", (e) => {
    if (!modal.classList.contains("active")) return;
    if (e.key === "Escape") {
      closeLightbox();
      return;
    }
    if (e.key === "ArrowRight") {
      showProduct(currentIndex + 1);
      return;
    }
    if (e.key === "ArrowLeft") {
      showProduct(currentIndex - 1);
      return;
    }
    if (e.key !== "Tab") return;
    const focusables = modal.querySelectorAll(
      'button, a[href], [tabindex]:not([tabindex="-1"])',
    );
    if (!focusables.length) return;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  });

  function render(filter = "todos") {
    grid.innerHTML = "";
    const visibles = filterProducts(PRODUCTS, filter);
    empty.style.display = visibles.length ? "none" : "block";

    visibles.forEach((p, i) => {
      const card = document.createElement("figure");
      card.className = "galeria-card";
      card.innerHTML = `
        <button class="galeria-img-wrap" type="button" aria-label="Ampliar ${p.nombre}">
          <img src="${p.imagen}" alt="${p.alt}" width="${p.ancho}" height="${p.alto}" loading="lazy" decoding="async">
        </button>
        <figcaption>
          <strong>${p.nombre}</strong>
          <a class="card-cta" href="${waLink(productMessage(p.nombre))}" target="_blank" rel="noopener">Consultar por WhatsApp <span aria-hidden="true">↗</span></a>
        </figcaption>
      `;
      const trigger = card.querySelector(".galeria-img-wrap");
      trigger.addEventListener("click", () => openLightbox(visibles, i, trigger));
      grid.appendChild(card);
    });
  }

  initFilters(render);
  render();
}
