# Dulce Aroma Floristería — Sitio web

Sitio estático de la floristería (8 páginas HTML, sin dependencias de
construcción). HTML + CSS + JavaScript nativos, listo para Vercel.

## Ejecutar en local

Cualquier servidor estático sirve; por ejemplo:

```bash
python -m http.server 4173
# luego abre http://127.0.0.1:4173/
```

No abras los archivos con `file://`: los módulos JS (`type="module"`)
los bloquean.

## Estructura

```
assets/
  css/
    base.css        tokens, reset y tipografía
    components.css  botones, cabecera, pie y WhatsApp flotante
    home.css        portada, catálogo, visor, ocasiones, nosotros, pedidos y FAQ
    landing.css     páginas por ocasión
  js/
    whatsapp.js     número único y construcción de enlaces
    products.js     datos del catálogo
    filters.js      botones de filtro
    gallery.js      render del catálogo y visor con navegación
    main.js         menú móvil y foto de Ocasiones
  img/
    branding/       logo
    hero/           imagen de portada / redes sociales
    products/       fotografías de productos
index.html          portada
<ocasion>.html      páginas secundarias (una por ocasión)
```

La portada carga `base + components + home`; las páginas secundarias
cargan `base + components + landing`.

## Agregar o editar un producto

1. Exporta la foto en WebP, en vertical 4:5 si es posible, con un nombre
   en minúsculas y guiones (ej.: `ramo-rosas-01.webp`), y guárdala en
   `assets/img/products/`.
2. Agrega la entrada en `assets/js/products.js`: `id`, `nombre`,
   `descripcion`, `categorias` (ramos, cajas, combos, desayunos, novias),
   `ocasiones` (cumpleanos, aniversarios, bodas), `imagen`, `alt`,
   `ancho`/`alto` reales y `precio` (déjalo en `null` si no se muestra).
3. Si la foto también va en Ocasiones, actualiza el `data-img` de la fila
   correspondiente en `index.html`.

El número de WhatsApp vive en `assets/js/whatsapp.js`. Los enlaces
estáticos de WhatsApp están escritos a mano en el HTML.

## Cambios de diseño

- Colores y tipografía: variables en `assets/css/base.css` (`:root`).
- Botones y cabecera/pie: `assets/css/components.css`.
- Secciones de la portada: `assets/css/home.css`.

## Despliegue

Vercel detecta el proyecto como sitio estático y sirve la raíz tal cual.
`vercel.json` solo redirige las URLs antiguas de imágenes (`/img/...`)
hacia su nueva ubicación (`/assets/img/...`).

Al publicar, verifica que `sitemap.xml` siga listando las 8 páginas.
