# Dulce Aroma Floristería

Astro estático, TypeScript y CSS nativo. Requiere Node ≥22.23.4 y npm ≥9.6.5. Probado con Node 26 y Microsoft Edge.

```sh
npm ci
npm run dev
npm run check
npm run lint
npm run build
npm test
npm run preview
```

`npm test` inicia la vista previa de `dist/` en el puerto 4510 y usa Edge instalado. Para probar desarrollo en PowerShell: `$env:TEST_DEV='1'` antes de `npm test` (puerto 4511); luego `Remove-Item Env:TEST_DEV`. Las capturas quedan en `test-results/`. Usa `npm run format` para formatear.

## Mantenimiento

- **Productos:** añade una foto WebP en `public/assets/img/products/` y copia un registro de `src/data/products.ts`. Actualiza `id`, `slug`, ruta, dimensiones reales, nombre, texto alternativo, categorías y ocasiones. Precio en COP o `null`. `disponible` controla la visibilidad en el catálogo. Los destacados aparecen primero.
- **Fotos:** al sustituir o añadir una, reinicia `npm run dev`. `scripts/images.mjs` crea variantes y miniaturas en `public/thumb/` sin modificar originales. No edites `dist/`.
- **Filtros:** edita `filters` en `src/data/catalog.ts` y asigna la clave a los productos. Enlaces: `/?categoria=desayunos#catalogo` y `/?producto=combo-panda`.
- **Páginas:** añade una entrada en `src/data/pages.ts`, con `slug` sin extensión, `hero` por ID, filtro, referencias adicionales en `ideas`, contenido, FAQ y enlaces. Actualiza las rutas de las pruebas. `[slug].astro` genera el HTML, y el pie y el sitemap incorporan la ruta.
- **Negocio:** `src/data/business.ts` contiene dominio, WhatsApp con indicativo sin `+`, Facebook, cobertura y pagos. Revisa también cualquier mención editorial específica de esos datos.
- **Diseño:** `src/layouts/Layout.astro` comparte metadatos y estructura. Componentes en `src/components/`, estilos y variables en `src/styles/` e interacciones en `src/scripts/`.

## Vercel

Usa la raíz del repositorio, preset Astro, `npm ci`, `npm run build` y salida `dist/`. Elige una versión compatible de Node. Conserva `cleanUrls: false` y las redirecciones de imágenes en `vercel.json`. Comprueba las rutas `.html` en una vista previa antes de publicar.
