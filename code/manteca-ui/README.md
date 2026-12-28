# Manteca Colora UI

React + Tailwind v4 + Radix (patrón shadcn). Los componentes, en el [inventario](../../inventario/componentes.md).

```bash
npm install
npm run dev   # abre el catálogo
```

## Catálogo

App para ver el sistema: tokens, componentes y documentación, hecha con los propios componentes (`src/docs/`).

- Índice de plantillas (`#/plantillas`): vista previa de cada una, con enlace a su página y filtro por categorías (varias a la vez). Las plantillas salen de la tabla de `design.md` y las categorías, del [plan](../../inventario/plantillas.md): no se edita a mano.
- La documentación se lee de `design.md`, `design/`, `inventario/` y este archivo. No hay copias: al editarlos, cambia el catálogo.
- Cada componente muestra su demo de `src/demos/` en un marco, con ancho completo, de 768 o de 360 px, y su código de uso (el archivo sin el player).
- La ficha de cada componente se reparte en tres pestañas: «Resumen» (demo, uso y ejemplo), «Propiedades» (variantes, props y tokens) y «Accesibilidad». La tabla de props se lee de los tipos del componente (`scripts/props.mjs`): la descripción sale del comentario JSDoc de cada prop.
- Todas las pestañas que navegan por el catálogo (fichas y Colores) usan `Tabs` con `variant="line"` y `size="sm"`.
- Todos los componentes empiezan con un player (`Playground`): cambia sus props y copia el código. Debajo, ejemplos agrupados y con rótulo (`Example`).
- Colores enseña primero los diez de cada día; el resto, plegado por tipo.
- La portada es un índice numerado por grupos, con un formulario que funciona y sin menú lateral en escritorio. El color de marca solo aparece como punto: en el logotipo de la cabecera y en la página actual del menú.
- Ctrl K (o Cmd K) busca componentes, guías y tokens de color.
- Las direcciones usan `#/`, así que `dist` funciona en la raíz de cualquier servidor estático. No está publicado.
- Páginas sueltas: `?c=<nombre>` una demo, `?t=<nombre>` una plantilla, `&dark` el modo oscuro.

## Proyecto

- Para usarlo en otro proyecto: [Usar en otros proyectos](../../design/usar-en-otros-proyectos.md).
- Tokens: `src/styles/globals.css`, el único archivo. `../globals.css` solo lo importa.
- Fuentes: Inter y Google Sans Code vienen de `@fontsource` y se cargan desde `globals.css`.
- Base: Radix, salvo Drawer, que usa Base UI.
- Variantes de Button: solo los nombres de Figma (`primary`, `secondary`, `ghost`, `link`, `destructive`).
- Comprobaciones, también en cada PR (`.github/workflows/checks.yml`):
  - `npm run build`: tipos y compilación.
  - `npm run check:registry`: `registry.json` al día (se regenera con `npm run registry`).
  - `npm run check:tokens`: colores de `globals.css` contra `../tokens.figma.json` y colores sueltos en componentes.
  - `npm run check:contrast`: contraste WCAG de cada par de tokens en reposo, hover y pressed, en claro y oscuro.
  - `npm run check:docs`: tokens de `design.md` al día, secciones de cada ficha y ejemplos compilados.
  - `npm run design:tokens`: regenera el YAML de `design.md` desde `globals.css`.
  - `npm run check:a11y`: axe en claro y oscuro, avisos de consola y desbordamiento a 360 px en cada demo y en las páginas principales del catálogo. También falla si una ficha no tiene demo o una demo no tiene player. Necesita la compilación; `-- field toast` revisa solo esas demos y `-- catalogo`, el catálogo.
- Iconos: Tabler (`@tabler/icons-react`).
- Los componentes se adaptaron del registro `new-york-v4` de shadcn; no se instalaron con su CLI.
