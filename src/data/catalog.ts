import { existsSync } from "node:fs";
import { products } from "./products";
import { pages } from "./pages";
export const filters = {
  todos: "Todos",
  ramos: "Ramos",
  cajas: "Cajas",
  floreros: "Floreros",
  combos: "Combos",
  desayunos: "Desayunos",
  rosas: "Rosas",
  cumpleanos: "Cumpleaños",
  aniversarios: "Aniversarios",
  bodas: "Bodas",
  condolencias: "Condolencias",
};
export interface Product {
  id: string;
  slug: string;
  nombre: string;
  descripcion?: string;
  imagen: string;
  alt: string;
  ancho: number;
  alto: number;
  categorias: (keyof typeof filters)[];
  ocasiones: (keyof typeof filters)[];
  precio?: number | null;
  orden: number;
  disponible: boolean;
  destacado: boolean;
}
export function product(id: string) {
  const p = products.find((p) => p.id === id);
  if (!p) throw Error(`Producto inexistente: ${id}`);
  return p;
}
export const tags = (p: Product) => [...p.categorias, ...p.ocasiones];
for (const list of [
  products.map((p) => p.id),
  products.map((p) => p.slug),
  pages.map((p) => p.slug),
]) {
  if (
    new Set(list).size !== list.length ||
    list.some((key) => !key?.match(/^[a-z0-9-]+$/))
  )
    throw Error(`Identificador inválido o repetido: ${list}`);
}
for (const p of products) {
  if (
    !p.nombre?.trim() ||
    !p.alt?.trim() ||
    !p.categorias.length ||
    !p.ancho ||
    !p.alto ||
    !existsSync(`public${p.imagen}`) ||
    tags(p).some((k) => !Object.hasOwn(filters, k))
  )
    throw Error(`Datos o fotografía inválidos: ${p.id}`);
}
for (const page of pages) {
  product(page.hero);
  page.ideas.forEach(product);
  if (!Object.hasOwn(filters, page.filter))
    throw Error(`Filtro inválido: ${page.filter}`);
}
export const catalog = products
  .filter((p) => p.disponible)
  .sort(
    (a, b) => Number(b.destacado) - Number(a.destacado) || a.orden - b.orden,
  );
