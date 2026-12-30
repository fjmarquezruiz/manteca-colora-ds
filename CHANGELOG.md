# Registro de cambios

Cambios del sistema (Figma y código). La versión es la de `code/manteca-ui`; el paquete de tokens lleva la suya en npm.

Al publicar cambios: añade una entrada aquí y sube la versión (parche: correcciones; menor: componentes o variantes nuevas y cambios visibles; mayor: cambios que rompen la API).

## 4.2.0 · 2026-12-30

Plantillas más sobrias. Código, fichas y Figma. Sin componentes ni tokens nuevos.

- Datos de ejemplo: fuera «Más vendido», las valoraciones, el número de alumnos y los precios tachados del curso y el producto; opiniones y precios quedan marcados como ejemplo.
- Paneles: se quitan las filas de Stat Card. `dashboard` destaca las ventas y lista el resto, `dashboard-alert-rail` usa una lista y `dashboard-cohort-funnel` junta las tasas con el embudo.
- `documentation` cambia las ocho tarjetas por dos listas de enlaces; `contact-form` resume las tres ventajas en una línea.

## 4.1.0 · 2026-12-29

Las cinco portadas (con galería, a dos columnas, de alta, de búsqueda y con foto de fondo) pasan a ser carteles: foto a sangre, título de 72 px (`7xl/bold`, estilo ya existente), punto de marca y una sola acción. Código, fichas y Figma. Sin componentes ni tokens nuevos.

## 4.0.0 · 2026-12-29

Menos plantillas: de 74 a 55, para quitar las que repetían estructura. **Rompe la instalación** de las 19 que salen del registro; su código sigue en la versión 3.12.0.

Ahora son una opción, documentada en la ficha de otra:

- `header-hero-testimonial` → `header-hero-split`
- `header-hero-offer` → `header-hero-photo`
- `header-banner` → `header-simple`
- `footer-newsletter` → `footer-columns`
- `footer-cta` → `footer-simple`
- `login-sso` → `login-card`
- `dashboard-comparison` → `dashboard`
- `dashboard-scorecard` → `dashboard-progress`
- `table-collapsible` → `table-grouped`
- `form-wizard-vertical` → `form-wizard`
- `documentation-design` → `documentation-technical`

Se quitan: `centered-hero`, `header-hero-product`, `footer-dark`, `classic-gallery`, `side-gallery`, `dashboard-composition`, `table-tree` y `form-wizard-inline`.

«Conocer el taller» enlaza ahora a `mixed-gallery`.

## 3.12.0 · 2026-12-28

Radios un paso menores, para una interfaz más sobria: controles de 8 a 6 px (`lg` → `md`), Card, Dialog y demás contenedores grandes de 12 a 8 px (`xl` → `lg`) y botones dentro de un campo, filas de menú y piezas interiores de 6 a 4 px (`md` → `sm`). Tag, Avatar y lo redondo no cambian. La escala de tokens es la misma, sin tokens nuevos.

## 3.11.0 · 2026-12-28

Diez cabeceras (categoría «Secciones»): simple, con aviso y de tienda; con portada a dos columnas, de alta, de búsqueda, con foto de fondo, con vista de producto, con opinión y de campaña. Código, registro, fichas y pantallas en Figma a 1280 y 360 px. Sin componentes, iconos ni tokens nuevos. La foto de plantilla admite `width`.

## 3.10.0 · 2026-12-28

Cinco pies de página, en la categoría nueva «Secciones»: sencillo, en columnas, con suscripción, con llamada a la acción y oscuro. Código, registro, fichas y pantallas en Figma a 1280 y 360 px. Sin componentes ni tokens nuevos.

`page-parts` suma `FooterPage`, `FooterNav`, `FooterColumns`, `ColumnsFooter` y `SocialLinks`.

Iconos: `brand-instagram`, `brand-pinterest` y `brand-youtube`, nuevos.

## 3.9.0 · 2026-12-28

Plantilla Precios: planes con uno recomendado, comparativa configurable y preguntas frecuentes. Código, registro, ficha y pantallas en Figma a 1280 y 360 px. Sin componentes, iconos ni tokens nuevos.

## 3.8.0 · 2026-12-28

Plantillas de la fase 4: seis dashboards y tres detalles. Código, registro, fichas y pantallas en Figma a 1280 y 360 px. Sin componentes ni tokens nuevos.

## 3.7.0 · 2026-12-28

Plantillas de la fase 3: tablas y formularios. Código, registro, fichas y pantallas en Figma a 1280 y 360 px.

- Tablas: básica, a página completa, agrupada, en árbol, desplegable, comparativa y bandeja de entrada. Son tablas en todos los anchos, con scroll horizontal si no caben.
- Formularios: contacto, dos columnas, pago, asistente en diálogo, en línea y vertical, y compra por pasos.

`app-shell` suma `MinimalHeader`, `useFormErrors` y el pedido de ejemplo (`OrderSummary`). Sin componentes, iconos ni tokens nuevos.

## 3.6.0 · 2026-12-28

Plantillas de la fase 6, de aplicaciones: chat de IA y su inicio, mensajería, editor, IDE, editor de lienzo, explorador de archivos, Kanban y consola de incidencias. Sin componentes ni tokens nuevos. Código, registro, fichas y pantallas en Figma a 1280 y 360 px.

Iconos: `hash`, `message`, `pencil-plus`, `pencil`, `adjustments`, `device-desktop`, `device-tablet`, `device-mobile`, `player-play`, `align-left`, `align-center`, `align-right`, `stack-2`, `chevron-left`, `list`, `columns-3`, `arrow-up-right`, `files`, `layout-grid`, `square`, `table`, `typography`, nuevos.

El índice de plantillas del catálogo carga cada vista previa al acercarse a la pantalla.

## 3.5.0 · 2026-12-28

Plantillas de la fase 5: documentación (3), muestrario de temas, galerías (5, con Biblioteca) y portadas (2). Código, registro, fichas y pantallas en Figma a 1280 y 360 px.

Siete fotos nuevas de Unsplash y `alt` en `Photo`.

## 3.4.0 · 2026-12-28

Ajustes en diálogo: nueve secciones en tres grupos y buscador. En móvil, la sección se elige en un Native Select.

Iconos: `world`, `keyboard` y `plug`, nuevos.

## 3.3.0 · 2026-12-28

Sidebar admite un segundo nivel: `SidebarSubmenu` y `SidebarSubItem`. Plegada, cada grupo conserva su icono y abre un menú al lado.

Corrige Navegación combinada: usaba Tree View en la barra y al plegarla se quedaba sin iconos.

Iconos: `bowl`, `plant` y `archive`, nuevos.

Fotos de Unsplash en Login a dos columnas y Navegación superior: `Photo` sustituye a los dibujos de `Piece`.

## 3.2.0 · 2026-12-28

Plantillas de la fase 2: acceso, ajustes y estructura. Código, registro, fichas y pantallas en Figma a 1280 y 360 px.

- Acceso: Login en tarjeta, Login a dos columnas y Login con SSO.
- Ajustes: con menú lateral y en diálogo.
- Estructura: Navegación superior, lateral y combinada, y Página en blanco.

Iconos: 14 nuevos de Tabler en el sistema (66 en total): `brand-google`, `brand-apple`, `shield-lock`, `shield-check`, `palette`, `building-store`, `truck`, `credit-card`, `lock`, `receipt`, `chart-bar`, `help`, `shopping-bag`, `layout-grid-add`.

`app-shell` suma `Piece`, un dibujo que ocupa el sitio de la foto de producto.

## 3.1.0 · 2026-12-27

Catálogo: índice de plantillas con vista previa de cada una, enlace a su página, botón para abrirla a pantalla completa y filtro por categorías.

Iconos: `external-link`, nuevo.

## 3.0.0 · 2026-12-27

Color y tokens: menos nombres para los mismos colores. De 128 variables a 85, y de 165 a 81 en la colección `color` de Figma. El paquete de tokens pasa a la 2.0.0.

**Rompe:** si usas alguno de los nombres de la tabla, cámbialo. Vale igual para la variable (`--field-disabled`) y para la clase (`bg-field-disabled`).

Qué se ve distinto:

- Texto secundario: un solo gris, `muted-foreground`. Antes había dos casi iguales.
- `danger`, familia nueva para los avisos de error: Alert, Banner, Tag, Timeline, Bubble y Toast. En claro solo cambia el hover, algo más suave; en oscuro, el fondo es más sobrio y deja de parecer un botón. `destructive` queda para las acciones que eliminan.
- Botón `destructive` en oscuro: al pulsar se oscurece, como al pasar el ratón. Antes se aclaraba.
- Stat Card: la línea va en gris. El color queda para la tendencia.

### Migración

| Antes | Ahora |
| --- | --- |
| `foreground-subtle`, `field-helper`, `field-foreground-secondary` | `muted-foreground` |
| `ghost-foreground`, `outline-foreground`, `field-foreground`, `ghost-foreground-hover`, `ghost-foreground-pressed`, `outline-foreground-hover`, `outline-foreground-pressed` | `foreground` |
| `primary-disabled`, `destructive-disabled`, `field-disabled`, `brand-disabled`, `brand-secondary-disabled` | `disabled` |
| `primary-foreground-disabled`, `destructive-foreground-disabled`, `ghost-foreground-disabled`, `outline-foreground-disabled`, `link-disabled`, `danger-link-disabled`, `field-foreground-disabled`, `field-helper-disabled`, `brand-foreground-disabled`, `brand-secondary-foreground-disabled` | `disabled-foreground` |
| `outline-border-disabled`, `field-border-disabled` | `border` |
| `outline-hover` | `accent` |
| `outline-pressed` | `accent-pressed` |
| `field-readonly` | `muted` |
| `field-border-focus` | `ring` |
| `field-border-error` | `danger-border` |
| `field-border-success` | `success-border` |
| `field-border-warning` | `warning-border` |
| `field-helper-error` | `foreground-danger` |
| `primary-foreground-hover`, `primary-foreground-pressed` | `primary-foreground` |
| `brand-foreground-hover` | `brand-foreground` |
| `brand-secondary-foreground-hover` | `brand-secondary-foreground` |
| `destructive` en avisos (no en botones ni menús) | `danger`, `danger-foreground`, `danger-border` |
| `layer-01` | `background` |
| `inverse-layer-01…05`, `brand-pressed`, `brand-foreground-pressed`, `brand-secondary-pressed`, `brand-secondary-foreground-pressed` | Se borran: no se usaban |

En Figma:

- `background/danger/*` y `text/danger/*` de los botones pasan a llamarse `background/destructive/*` y `text/destructive/*`. `danger` es ahora el estado.
- Se borran los `icon/*`: el icono usa el color de su texto.

## 2.6.0 · 2026-12-27

Guías y catálogo. No cambia ningún componente.

- Layout: las reglas viven solo en `design/layout.md`. `AGENTS.md` y la skill copian su resumen con `npm run agents`, y `check:docs` avisa si se separan.
- Inventario: sin historial ni columnas Estado y Prioridad, también en Figma. Todo existe ya.
- Fichas: «Anatomía» solo en piezas compuestas. Se quita de 29 simples, también en Figma.
- Catálogo:
  - Los ejemplos van agrupados y con rótulo: «Variantes», «Tamaños», «Estados»…
  - Colores enseña primero los diez de cada día; el resto, plegado por tipo.
  - En móvil, los nombres de token ya no se parten a mitad de palabra.
  - Los iconos `eye` y `eye-off`, que faltaban.
  - Sobre cada ejemplo, el selector de ancho y el botón de abrir aparte pasan a `sm`.
- Se borran las páginas de prueba `App.tsx` y `AppP1.tsx` (`?inicio` y `?p1`).

## 2.5.0 · 2026-12-27

- Password Input, componente nuevo: contraseña con un botón para mostrarla u ocultarla. Al enviar el formulario se oculta sola. Ya está en Login y Ajustes.
- Data Table:
  - Las casillas salen solo si sirven para algo: con `bulkActions` u `onSelectionChange`. Si las tenías sin usarlas, desaparecen.
  - `empty` para cuando no hay datos; «Sin resultados» queda solo para la búsqueda.
  - `error` y `onRetry` para cuando no se pueden cargar.
  - `server` para pedir los datos por páginas.
  - La flecha de orden se ve en la columna ordenada; en las demás, al señalar o enfocar (en táctil, siempre).
- Chart: `showLabel` enseña el título y `format` escribe las cifras. Ejes, ayuda y tabla llevan ya separador de miles.
- Iconos `eye` y `eye-off` en Figma.

## 2.4.0 · 2026-12-27

Mismas soluciones para los mismos casos. No cambia ninguna prop.

- Foco: una sola técnica, `outline`, en todas las piezas. Se ve igual (2 px, por fuera, separado 2), pero el hueco es transparente: ya no hay cerco negro en paneles oscuros. Si cambiabas el foco con `focus-visible:ring-*`, usa ahora `focus-visible:outline-*`.
- Drawer: textos a la izquierda también en móvil. En escritorio, el contenido mide como mucho 672 px y va centrado; el panel sigue ocupando todo el ancho.
- Dialog `xl`: 768 px (antes 576). En Figma también.
- Stepper: pasa a vertical según su hueco (menos de 512 px), no según la ventana. Necesita un contenedor con ancho propio. `className` va ahora en ese contenedor.
- Select: la lista hereda el tamaño del control. Las filas pasan de 32 a 40 px en `md` y `lg`; en `sm` siguen en 32. `size` en `SelectItem` lo cambia.
- Sidebar: en móvil abre el menú con el mismo icono que App Header (`menu-2`).
- Choice Card: se desactiva sola con su control o su grupo; ya no hace falta `aria-disabled`.

## 2.3.0 · 2026-12-27

Las seis plantillas, rehechas en código y Figma: menos piezas, una acción principal y mejor lectura en móvil. Si ya las copiaste a tu proyecto, no cambian solas.

- Mismo negocio de ejemplo (una tienda de cerámica) y misma navegación en todas: Resumen, Pedidos y Ajustes.
- Dashboard: cifras clave primero y sin menú lateral. Todas las cifras de visitas cuadran.
- Tabla con filtros: la tabla es la misma en todos los anchos y se desplaza en horizontal con la barra `soft` si no cabe. Columna «Entrega» nueva, porque se puede filtrar por ella. En móvil, filtros en un Drawer.
- Detalle de registro: envío, pedidos anteriores, documentos y notas para el equipo. Importes a la derecha, total al final y actividad de lo último a lo primero. El envío se puede deshacer.
- Ajustes: seis secciones (Perfil, Tienda, Equipo, Seguridad, Avisos y Facturación), con el título a un lado y los campos al otro en escritorio. Los Switch se aplican al momento y cada formulario dice qué guarda.
- Asistente: Choice Card para elegir y, en móvil, una línea en lugar del Stepper vertical.
- Naranja de marca (`brand`) en las plantillas, solo como identidad: un punto junto al nombre en la cabecera y un panel en Login, que deja de usar Card. Los botones siguen en negro.
- App Header en Figma: `showMark` enseña ese punto. En código va dentro de `brand`.
- Regla escrita en la guía de layout: una tabla que no cabe se desplaza; nunca se cambia por una lista o tarjetas.
- Stat Card en Figma: la línea puede subir o bajar, para que acompañe a la tendencia.

## 2.2.0 · 2026-12-27

Formularios nativos: cada campo envía su valor.

- Combobox y Date Picker: con `name`, envían su valor (antes no llegaba nada). La fecha va como `2026-12-27`; un intervalo, como dos valores con el mismo nombre.
- Number Input: envía el número sin formato (`1234.5`, antes «1234,5»). `allowEmpty` permite dejarlo vacío (`null`).
- Search Field: ya no crea un `<form>`, así que puede ir dentro de otro. Con `onSearch`, Enter busca; sin ella, envía el formulario que lo contenga, como un Input. Si usabas `className` o selectores sobre ese `form`, ahora es un `div`.
- Input Group `lg`, y con él Search Field y Time Picker: margen lateral de 16 px, como Input `lg`. También en Figma.

## 2.1.1 · 2026-12-27

- Dialog y Alert Dialog: los botones son `md` también en `size="sm"`, que solo cambia el ancho.

## 2.1.0 · 2026-12-27

- Botones en Alert, Alert Dialog, Dialog, Sheet, Drawer y Card: `md`; `sm` solo cuando el contenedor es `sm`. Alert Dialog los elige solo según su `size`; en el resto, deja el Button sin `size`.
- Empty: más aire entre icono, texto y botón (16 px en `sm`, 24 en `md`).
- Alert: el botón de cerrar queda centrado con el icono y el título.

## 2.0.0 · 2026-12-27

Texto de 14 px en producto y 16 px en páginas editoriales, con la escala 12 / 14 / 16 en `sm` / `md` / `lg`. No cambia la API, pero cambian medidas visibles: revisa tus pantallas al actualizar.

- Texto base de 14 px: `body` usa `text-sm`. El catálogo, editorial, sigue en 16.
- Acciones (Button, Link, Toggle, Toggle Group, Toolbar): texto de 12, 14 y 16 px en sm, md y lg. Icono junto a texto en `md`, de 16 px. Link `lg` en Figma pasa el icono a 20, como el código.
- Formularios, menús y Command: texto de 12, 14 y 16 px. En pantallas táctiles los campos usan 16 px en todos los tamaños, así que iOS ya no hace zoom. Texto de ayuda y error, 14 px. Las filas de menú y de Select van a 14 px en sm y md.
- Feedback: Banner usa 12 y 14 px; Empty, título de 14 y 16 px y descripción de 12 y 14. Alert, Toast y Progress ya iban a 14.
- Overlays: los títulos de Dialog, Alert Dialog, Sheet y Drawer pasan de 18 a 16 px.
- Navegación: Tabs, Breadcrumb y Pagination usan 12 / 14 px; Menubar, 12 / 14 / 16; Stepper, 12 / 14. Navigation Menu y Sidebar ya iban a 14.
- Datos y contenido: Choice Card, Item, Description List y Timeline usan 12 / 14 px; Card, título de 14 / 16; Collapsible `lg`, 16. Las filas de Accordion, Table y Tree View siguen en 14.
- Moléculas: App Header, Form Section, Page Header, Settings Row y Chat Composer a la escala; User Menu y Notification Center, filas a 14.
- Plantillas: los títulos de sección pasan de 18 a 16 px.
- Iconos junto a texto en Button, Toggle y Link: 14 / 16 / 20 px. Los de solo icono no cambian.
- Catálogo: texto corrido a 16 px y controles a 14.

## 1.7.1 · 2026-12-26

- El desplazamiento a un sitio (índice «En esta página», anclas, «Ir al final») es suave en todo el sistema, salvo con movimiento reducido.

## 1.7.0 · 2026-12-26

- Componente nuevo, Choice Card: una tarjeta que es una opción, con Radio o Checkbox dentro. Código y Figma.
- Catálogo y editor: todas las props tienen descripción en español. La tabla de props la muestra junto al nombre y los tipos largos (`ReactNode`, objetos de Calendar) se leen por su nombre. `check:docs` falla si una prop se queda sin descripción.
- Catálogo: índice «En esta página» en las fichas, fijo a la derecha en pantallas anchas y arriba en el resto.

## 1.6.5 · 2026-12-26

- Catálogo: las pestañas de Colores pasan a la variante `line` `sm`, como las de las fichas.

## 1.6.4 · 2026-12-26

- Catálogo: páginas nuevas de Agentes (AGENTS.md y skill), Plan de plantillas y Registro de cambios. El inventario incluye las plantillas.

## 1.6.3 · 2026-12-26

- Scroll: solo existen las dos barras de Scroll Area. Todo scroll nativo usa la `soft`, definida una vez en `globals.css`; Table deja de tener la suya y ya no aparece una barra vertical. La regla queda escrita y `check:docs` la comprueba.
- Figma: Progress elige su valor (`indicator` → `value`), Chart tiene `showData`, iconos `photo` y `package`, y las plantillas igualan al código.

## 1.6.2 · 2026-12-26

- Button, IconButton, Accordion y Tag: «Buenas prácticas» se unifica con «Sí y no» y «Comportamiento y accesibilidad», en Figma y en las fichas.

## 1.6.1 · 2026-12-26

- Table y Data Table: si las columnas no caben, la barra de scroll horizontal queda visible (antes macOS la ocultaba). Tabla con filtros pasa a 8 filas por página.

## 1.6.0 · 2026-12-26

- `AGENTS.md` para proyectos que usan el sistema: reglas, componentes y plantillas, generado desde la documentación (`npx shadcn@latest add fjmarquezruiz/manteca-colora-ds/agents`).

## 1.5.0 · 2026-12-26

- Seis plantillas de página: Login, Ajustes, Dashboard, Tabla con filtros, Detalle de registro y Asistente paso a paso. En código, en el registro (`npx shadcn@latest add fjmarquezruiz/manteca-colora-ds/login`) y en el catálogo.
- Data Table: nuevas props `showSearch` (quita su buscador) y `getRowId` (conserva la selección al filtrar desde fuera).

## 1.4.0 · 2026-12-26

- Toggle y Toggle Group usan el mismo padding lateral que Button: 12, 16 y 20 px (antes 8, 12 y 16).
- Toggle gana los tamaños `icon-sm`, `icon-md` e `icon-lg`, cuadrados, para los que solo llevan icono. Toolbar los usa.
- Figma: mismo padding en el set Toggle y opciones solo con icono cuadradas en Toggle, Toggle Group y Toolbar.

## 1.3.1 · 2026-12-26

Revisión de coherencia visual del catálogo y de Figma.

- Input OTP: si no cabe, las casillas se estrechan (a 360 px `lg` se salía).
- Catálogo a 360 px: ya no se cortan los ejemplos de Button Group ni las muestras de tipografía.
- Figma: textos de Containers, Grids y Breakpoints alineados con la guía de Layout; corregidos solapes en Progress, Multi Select y la portada.

## 1.3.0 · 2026-12-26

- Nueva guía de Layout en Figma y en el catálogo: principios, espacio en blanco, escala de espaciado, cuadrícula, alineación, jerarquía y puntos de corte.
- La cuadrícula de 12 columnas empieza en `lg` (1024), no en 1152.
- Skill `manteca-colora-diseno` en `.claude/skills`, con las reglas de layout y la revisión visual.

## 1.2.0 · 2026-12-26

- La tipografía pasa de Geist a Inter, en Figma, código, registro y paquete de tokens (1.1.0).
- El peso bold baja de 700 a 600.

## 1.1.0 · 2026-12-26

- Anillo de foco siempre por fuera y separado 2 px, también en grupos, listas y campos. En campos el borde ya no cambia de color.
- Cada PR compara variantes y medidas con Figma, prueba teclado y foco y genera capturas de comparación.
- Cada componente de Figma enlaza con su ficha del repositorio.
- Code Connect: Dev Mode muestra el código de componentes e iconos.
- Borradas las versiones antiguas de la página `_temporal` de Figma.
- Command en línea sin sombra; licencia MIT; tokens 1.0.1 en npm.

## 1.0.0 · 2026-12-25

- Primera versión: componentes en React con Tailwind y shadcn, registro shadcn y paquete de tokens.
