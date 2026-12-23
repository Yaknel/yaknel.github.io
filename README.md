# yaknel.github.io
Personal Website · yaknel.com

React 19 · TypeScript (strict) · Mantine 9 · React Router 8 · Vite · Vitest. Se despliega en GitHub Pages con GitHub Actions.

## Editar contenido (sin tocar código)

| Qué | Dónde |
| --- | --- |
| Textos de todas las páginas, menú y redes | `src/content/site.ts` |
| Talleres (con fechas) | `src/content/workshops.ts` |
| Testimonios (vacíos = no se muestran) | `src/content/testimonials.ts` |
| Fotos de cada sección | `src/content/photos.ts` (archivos en `public/images/`) |
| Productos de la tienda (/shop) | `src/content/products.ts` |
| Colores (paleta C001) | `palette` en `src/app/theme.ts` |
| Fuentes | Micky en `public/fonts/`; Alegreya Sans y Montserrat por npm |

Páginas: Home · Writing · Workshop · Work with me · Speaking · About · Contact (además de /newsletter y /shop, fuera del menú). Las URLs antiguas en español (/talleres, /contacto…) redirigen a las nuevas.

Las fechas de taller pasadas se ocultan solas.

## Puesta en marcha, paso a paso

1. **Formulario de contacto:** ya está conectado a Formspree (ID en `src/lib/config.ts`). Para usar otro formulario, copia su ID (las letras tras `/f/`).
2. En GitHub, ve a **Settings → Secrets and variables → Actions → Variables** y añade:
   - `VITE_FORMSPREE_ID` = el ID del otro formulario (opcional)
   - `VITE_SUBSTACK_URL` = `https://yaknel.substack.com`
3. **Settings → Pages → Source: GitHub Actions.**
4. Haz un push a `main`: la web se publica sola (pestaña **Actions** para ver el progreso).
5. **Tienda:** en Stripe crea un *Payment Link* por producto y pega la URL en `checkoutUrl` de `products.ts`.
6. **Dominio (último paso):** Settings → Pages → Custom domain → `yaknel.com`, y en tu proveedor de dominio apunta los registros DNS que indica GitHub. Marca *Enforce HTTPS*.

## Desarrollo local

```bash
npm install
cp .env.example .env.local   # rellena los valores
npm run dev                  # http://localhost:5173
npm test                     # tests
npm run lint && npm run typecheck
npm run build                # genera dist/
```

## Arquitectura

```
src/
  app/          providers, tema, router (rutas cargadas bajo demanda)
  components/   layout (header, menú móvil, footer) y UI compartida
  content/      datos tipados: lo único que hace falta editar para cambiar textos
  features/     newsletter, contact, workshops, shop (cada una con su lógica y estilos)
  lib/          utilidades puras y testeadas (fechas, urls, config)
  pages/        una página por ruta
```

- Contenido separado de la presentación, con tipos que avisan si falta un campo.
- Code splitting por ruta, CSS Modules y la API de estilos de Mantine.
- Accesibilidad: enlace "saltar al contenido", foco visible, `prefers-reduced-motion`, landmarks y labels.
- SEO: `<title>` y `<meta>` por página (React 19).
- Formulario de contacto con validación, honeypot anti-spam y sin mostrar tu correo.
- `404.html` = `index.html`, así las rutas funcionan en GitHub Pages.
  `masterclass.html` y `clase-abierta.html` son la misma copia, para que esas páginas respondan 200.

## Otros materiales del repo
- `content/paginas/` textos de la web antigua (Somatics, Portfolio, Talleres, políticas…)
- `content/blog/` artículos largos
- `assets/imagenes-urls.txt` lista de imágenes de la web antigua; `./descargar-imagenes.sh` las descarga en `assets/img/`
