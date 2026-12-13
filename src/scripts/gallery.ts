const modal = document.querySelector<HTMLElement>("#lightbox-modal")!;
const cards = Array.from(
  document.querySelectorAll<HTMLElement>(".galeria-card"),
);
const buttons = Array.from(
  document.querySelectorAll<HTMLButtonElement>("[data-filter]"),
);
const photo = modal.querySelector("img")!;
const closeButton = modal.querySelector<HTMLButtonElement>("#lightbox-close")!;
let current: HTMLElement | undefined;
let trigger: HTMLAnchorElement | null = null;
document
  .querySelectorAll<HTMLAnchorElement>("[data-preview]")
  .forEach((link) => {
    link.onclick = (e) => {
      if (e.ctrlKey || e.metaKey || e.shiftKey) return;
      e.preventDefault();
      trigger = link;
      change("producto", link.dataset.preview);
    };
  });
let visible = cards;
function update() {
  const params = new URLSearchParams(location.search);
  const filter =
    buttons.find((b) => b.dataset.filter === params.get("categoria"))?.dataset
      .filter ?? "todos";
  for (const button of buttons) {
    const active = button.dataset.filter === filter;
    button.classList.toggle("active", active);
    button.setAttribute("aria-pressed", String(active));
  }
  visible = cards.filter((card) => {
    card.hidden =
      filter !== "todos" && !card.dataset.tags!.split(" ").includes(filter);
    return !card.hidden;
  });
  document.getElementById("galeria-empty")!.style.display = visible.length
    ? "none"
    : "block";
  const previous = current;
  current = visible.find((c) => c.dataset.slug === params.get("producto"));
  modal.classList.toggle("active", !!current);
  document.body.classList.toggle("modal-open", !!current);
  if (!current) {
    if (previous) (trigger ?? previous.querySelector("a"))?.focus();
    trigger = null;
    modal.setAttribute("aria-hidden", "true");
    return;
  }
  modal.setAttribute("aria-hidden", "false");
  const img = current.querySelector("img")!;
  photo.src = img.src;
  photo.alt = img.alt;
  modal.querySelector("#lightbox-title")!.textContent =
    current.querySelector("strong")!.textContent;
  modal.querySelector("#lightbox-cat")!.textContent = current.dataset.category!;
  modal.querySelector(".lightbox-note")!.textContent =
    current.dataset.description ?? "";
  modal.querySelector("a")!.href =
    current.querySelector<HTMLAnchorElement>(".card-cta")!.href;
  if (!previous) closeButton.focus();
}
function change(key: string, value?: string, replace = false) {
  const url = new URL(location.href);
  if (value) url.searchParams.set(key, value);
  else url.searchParams.delete(key);
  if (key === "categoria") url.searchParams.delete("producto");
  if (trigger?.dataset.preview) url.searchParams.delete("categoria");
  if (replace) history.replaceState(history.state, "", url);
  else history.pushState({ viewer: key === "producto" }, "", url);
  update();
}
buttons.forEach(
  (b) => (b.onclick = () => change("categoria", b.dataset.filter)),
);
cards.forEach(
  (card) =>
    (card.querySelector("a")!.onclick = (e) => {
      if (e.ctrlKey || e.metaKey || e.shiftKey) return;
      e.preventDefault();
      trigger = card.querySelector("a");
      change("producto", card.dataset.slug);
    }),
);
function closeViewer() {
  if (history.state?.viewer) history.back();
  else change("producto", undefined, true);
}
function move(step: number) {
  if (!current) return;
  const index =
    (visible.indexOf(current) + step + visible.length) % visible.length;
  change("producto", visible[index].dataset.slug, true);
}
closeButton.onclick = closeViewer;
modal.onclick = (e) => {
  if (e.target === modal) closeViewer();
};
document.getElementById("lightbox-prev")!.onclick = () => move(-1);
document.getElementById("lightbox-next")!.onclick = () => move(1);
modal.onkeydown = (e) => {
  if (e.key === "Escape") closeViewer();
  if (e.key === "ArrowRight") move(1);
  if (e.key === "ArrowLeft") move(-1);
  const last = modal.querySelector("a")!;
  if (
    e.key === "Tab" &&
    document.activeElement === (e.shiftKey ? closeButton : last)
  ) {
    e.preventDefault();
    (e.shiftKey ? last : closeButton).focus();
  }
};
let start: Touch | undefined;
modal.ontouchstart = (e) => {
  start = e.touches[0];
};
modal.ontouchend = (e) => {
  if (!start) return;
  const end = e.changedTouches[0];
  const dx = end.clientX - start.clientX;
  if (Math.abs(dx) > Math.max(48, Math.abs(end.clientY - start.clientY)))
    move(dx < 0 ? 1 : -1);
  start = undefined;
};
window.addEventListener("popstate", update);
document.querySelector(".galeria-filtros")!.classList.add("ready");
update();
