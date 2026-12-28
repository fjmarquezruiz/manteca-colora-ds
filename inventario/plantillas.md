# Manteca Colora · Plan de plantillas

Objetivo: tener las 58 páginas que ofrece [Astryx](https://astryx.atmeta.com/), hechas con nuestros componentes y tokens. Astryx sirve de lista y de referencia; no se copia su código ni su estilo.

## Estado

Están hechas las seis fases (58 plantillas) y, fuera de la lista de Astryx, Precios, cinco pies de página y diez cabeceras (fase 7).

## Antes de dar una plantilla por buena

La primera versión de la fase 1 usaba bien los componentes, pero quedó visualmente pobre porque no se comparó con la referencia. Para que no se repita, ninguna plantilla se enseña ni se sube sin estos pasos:

1. **Ver la referencia.** Renderizar y capturar su equivalente de Astryx (paquetes `@astryxdesign/core` y `@astryxdesign/cli` de npm) a 1280 y 360 px. Solo para mirar: no se copia código ni estilo.
2. **Anotar qué la hace buena.** Jerarquía, densidad, variedad de piezas, datos de ejemplo, gráficas, columnas y acciones.
3. **Diseñar para igualar o superar esa calidad** con nuestros componentes: contenido realista y suficiente, una acción principal clara y ninguna zona vacía o a medio hacer.
4. **Comparar lado a lado** las capturas propias y las de referencia. Si la nuestra se ve más pobre, se corrige antes de entregar.
5. **Entregar las dos capturas** en el PR o en el hilo, con las diferencias que se dejan a propósito.
6. **Llevar el mismo diseño a Figma** en el mismo cambio y comprobarlo con capturas.

## Imágenes

Cuando una plantilla necesite imágenes, son fotos de [Unsplash](https://unsplash.com):

- Estilo minimalista: fondo limpio, un solo motivo y aire alrededor.
- Acordes con nuestro estilo, con el naranja como único color de acento.
- Mismo encuadre y misma luz dentro de una plantilla.
- Con texto alternativo, o `alt=""` si solo decoran.
- La ficha de la plantilla enlaza cada foto y nombra a su autor.

## Cada plantilla se entrega con

- Código en `code/manteca-ui/src/templates/<id>.tsx`, con datos de ejemplo en español.
- Entrada en `registry.json` (bloque de shadcn) para instalarla en otro proyecto.
- Vista en el catálogo y ficha en `design/plantillas/<id>.md`.
- Categoría en la tabla de su fase: con ella el [índice de plantillas](../code/manteca-ui/README.md#catálogo) la filtra. Aparece allí sola.
- Pantalla en Figma (página «Plantillas»), con instancias del sistema y documentación en español.
- Revisión a 360, 768 y 1280 px, en claro y oscuro, con teclado y contraste.

Reglas: solo componentes y tokens existentes, siguiendo [design/layout.md](../design/layout.md). Si falta una pieza, se propone antes de crearla. Un PR por plantilla; la primera monta la carpeta, el catálogo y el registro.

«Falta» sale de comparar con nuestro inventario lo que importa cada plantilla de Astryx. Hay que confirmarlo al diseñarla.

## Fase 1 (aprobada)

Hechas: código, registro, catálogo, fichas y pantallas en Figma a 1280 y 360 px.

| Plantilla | Id | Categoría | Piezas principales | Falta |
| --- | --- | --- | --- | --- |
| Login | `login` | Acceso | Field, Input, Password Input, Button, Link, Alert | — |
| Ajustes | `settings` | Ajustes | App Header, Page Header, Form Section, Field, Textarea, Settings Row, Switch, Select, Avatar, Alert Dialog | — |
| Dashboard | `dashboard` | Dashboards | App Header, Page Header, Stat Card, Chart, Table, Progress | — |
| Tabla con filtros | `table-filter` | Tablas | Page Header, Filter Bar, Select, Data Table, Avatar, Tag, Sheet, Drawer | — |
| Detalle de registro | `detail-page` | Detalle | Page Header, Tabs, Item, Description List, Timeline, Field, Textarea, Tag, Alert Dialog | — |
| Asistente paso a paso | `form-wizard` | Formularios | Stepper, Field, Select, Choice Card, Radio Group, Description List, Toast | — |

## Fase 2. Acceso, ajustes y estructura

Hechas: código, registro, catálogo, fichas y pantallas en Figma a 1280 y 360 px.

| Plantilla | Id | Categoría | Piezas principales | Falta |
| --- | --- | --- | --- | --- |
| Login en tarjeta | `login-card` | Acceso | Card, Field, Separator | — |
| Login a dos columnas | `login-split` | Acceso | Field, Aspect Ratio, Empty | — |
| Login con SSO | `login-sso` | Acceso | Card, Button, Avatar | — |
| Ajustes con menú lateral | `settings-sidebar` | Ajustes | Sidebar, Settings Row, Form Section | — |
| Ajustes en diálogo | `settings-dialog` | Ajustes | Dialog, Search Field, Settings Row, Choice Card | — |
| Navegación superior | `shell-top-nav` | Estructura | App Header, Navigation Menu, User Menu | — |
| Navegación lateral | `shell-side-nav` | Estructura | Sidebar, User Menu | — |
| Navegación combinada | `shell-nav` | Estructura | App Header, Sidebar, Command | — |
| Página en blanco | `blank` | Estructura | Rejilla de layout | — |

## Fase 3. Tablas y formularios

Hechas: código, registro, catálogo, fichas y pantallas en Figma a 1280 y 360 px. «Búsqueda avanzada», «Render de Markdown» y «Lightbox» se resuelven con Search Field, texto y Dialog: no hay piezas nuevas. Si la tabla no cabe, se desplaza en horizontal.

| Plantilla | Id | Categoría | Piezas principales | Falta |
| --- | --- | --- | --- | --- |
| Tabla básica | `table` | Tablas | Table, Dropdown Menu, Tag | — |
| Tabla a página completa | `table-page` | Tablas | Data Table, Filter Bar, Hover Card | Búsqueda avanzada |
| Tabla agrupada | `table-grouped` | Tablas | Data Table, Popover, Dialog | Búsqueda avanzada |
| Tabla en árbol | `table-tree` | Tablas | Table, Tree View, Breadcrumb | Render de Markdown |
| Tabla desplegable | `table-collapsible` | Tablas | Table, Collapsible, Progress | — |
| Tabla comparativa | `table-comparison` | Tablas | Table, Switch, Tooltip | — |
| Bandeja de entrada | `table-inbox` | Tablas | Table, Resizable, Attachment, Drawer | Lightbox |
| Contacto | `contact-form` | Formularios | Field, Textarea, Checkbox | — |
| Formulario a dos columnas | `form-two-column` | Formularios | Form Section, Field, Aspect Ratio | — |
| Pago | `payment-form` | Formularios | Field, Radio Group, Collapsible | — |
| Asistente en diálogo | `form-wizard-dialog` | Formularios | Dialog, Stepper, Date Picker | — |
| Asistente en línea | `form-wizard-inline` | Formularios | Stepper, Collapsible, Spinner | — |
| Asistente vertical | `form-wizard-vertical` | Formularios | Stepper, File Upload, Progress | — |
| Compra por pasos | `checkout-wizard` | Formularios | Stepper, Number Input, Banner | — |

## Fase 4. Dashboards y detalle

Hechas: código, registro, catálogo, fichas y pantallas en Figma a 1280 y 360 px. «Punto de estado» se resuelve con Tag con texto y «tarjeta seleccionable» con Toggle Group: no hizo falta ningún componente nuevo.

| Plantilla | Id | Categoría | Piezas principales | Falta |
| --- | --- | --- | --- | --- |
| Alertas | `dashboard-alert-rail` | Dashboards | Card, Item, Toggle Group, Empty | — |
| Embudo por cohortes | `dashboard-cohort-funnel` | Dashboards | Card, Table, Select | — |
| Comparativa | `dashboard-comparison` | Dashboards | Card, Table, Progress | — |
| Composición | `dashboard-composition` | Dashboards | Card, Chart, Table | — |
| Progreso | `dashboard-progress` | Dashboards | Progress, Hover Card, Table | — |
| Scorecard | `dashboard-scorecard` | Dashboards | Stat Card, Progress, Avatar | — |
| Producto | `product-detail` | Detalle | Carousel, Number Input, Toggle Group | — |
| Curso | `course-detail` | Detalle | Progress, Collapsible, Radio Group | — |
| Tarea | `work-item-detail` | Detalle | Description List, Avatar, Multi Select | — |

## Fase 5. Documentación, galerías y portadas

Hechas: código, registro, catálogo, fichas y pantallas en Figma a 1280 y 360 px. La «tarjeta pulsable» es Card sobre un enlace y el índice «En esta página» se compone con enlaces: no hizo falta ningún componente nuevo.

| Plantilla | Id | Categoría | Piezas principales | Falta |
| --- | --- | --- | --- | --- |
| Documentación | `documentation` | Documentación | Card, Link | — |
| Documentación de diseño | `documentation-design` | Documentación | Code Block, Tabs, Table | — |
| Documentación técnica | `documentation-technical` | Documentación | Code Block, Scroll Area | — |
| Muestrario de temas | `theme-showcase` | Documentación | Casi todo el sistema | — |
| Galería clásica | `classic-gallery` | Galerías | Aspect Ratio, Tabs | — |
| Galería mixta | `mixed-gallery` | Galerías | Aspect Ratio | — |
| Galería lateral | `side-gallery` | Galerías | Aspect Ratio, Separator | — |
| Galería de producto | `product-gallery` | Galerías | Card, Aspect Ratio | — |
| Portada con galería | `gallery-hero` | Portadas | Aspect Ratio, Button | — |
| Portada centrada | `centered-hero` | Portadas | Button, Aspect Ratio | — |
| Biblioteca | `library` | Galerías | Search Field, Toggle Group, Card | — |

## Fase 6. Aplicaciones

Hechas: código, registro, catálogo, fichas y pantallas en Figma a 1280 y 360 px. Lo que figuraba en «Falta» se resuelve sin piezas nuevas: el estado va en texto o en Tag, las tarjetas pulsables son Card sobre un enlace y en Kanban se arrastra o se mueve desde el menú. Quedan fuera el Markdown con formato, la búsqueda avanzada y la posición libre en el lienzo.

| Plantilla | Id | Categoría | Piezas principales | Falta |
| --- | --- | --- | --- | --- |
| Chat de IA | `ai-chat` | Aplicaciones | Message Scroller, Chat Composer, Bubble, Code Block | — |
| Inicio de chat de IA | `ai-chat-landing` | Aplicaciones | Chat Composer, Card | — |
| Mensajería | `messaging-shell` | Aplicaciones | Sidebar, Message, Chat Composer | — |
| Editor | `editor` | Aplicaciones | Toolbar, Textarea, Table | — |
| IDE | `ide` | Aplicaciones | Resizable, Tree View, Code Block | — |
| Editor de lienzo | `canvas-editor` | Aplicaciones | Toolbar, Resizable, Slider | — |
| Explorador de archivos | `file-explorer` | Aplicaciones | Tree View, Item, Description List | — |
| Kanban | `kanban-board` | Aplicaciones | Card, Tag, Dropdown Menu | — |
| Consola de incidencias | `incident-console` | Aplicaciones | Resizable, Item, Drawer | — |

## Fuera de la lista de Astryx

Páginas que Astryx no tiene y se han pedido aparte.

| Plantilla | Id | Categoría | Piezas principales | Falta |
| --- | --- | --- | --- | --- |
| Precios | `pricing` | Portadas | Card, Table, Toggle Group, Accordion | — |

## Fase 7. Secciones

Piezas de página que se combinan con las demás plantillas. Hechas: código, registro, catálogo, fichas y pantallas en Figma a 1280 y 360 px. Sin componentes ni tokens nuevos. En las cabeceras, el hueco «Contenido de la página» marca dónde empieza lo tuyo.

| Plantilla | Id | Categoría | Piezas principales | Falta |
| --- | --- | --- | --- | --- |
| Pie sencillo | `footer-simple` | Secciones | Link, IconButton | — |
| Pie en columnas | `footer-columns` | Secciones | Link, IconButton, Separator | — |
| Pie con suscripción | `footer-newsletter` | Secciones | Field, Input, Button, Link | — |
| Pie con llamada a la acción | `footer-cta` | Secciones | Button, Link, IconButton | — |
| Pie oscuro | `footer-dark` | Secciones | Link, IconButton, Separator | — |
| Cabecera simple | `header-simple` | Secciones | App Header, Button | — |
| Cabecera con aviso | `header-banner` | Secciones | Banner, App Header, Navigation Menu | — |
| Cabecera de tienda | `header-store` | Secciones | App Header, Search Field, Navigation Menu | — |
| Cabecera con portada a dos columnas | `header-hero-split` | Secciones | App Header, Button, Aspect Ratio | — |
| Cabecera con portada de alta | `header-hero-signup` | Secciones | App Header, Field, Input, Button | — |
| Cabecera con portada de búsqueda | `header-hero-search` | Secciones | App Header, Search Field, Link | — |
| Cabecera con foto de fondo | `header-hero-photo` | Secciones | App Header, Card, Button | — |
| Cabecera con vista de producto | `header-hero-product` | Secciones | App Header, Badge, Stat Card, Chart | — |
| Cabecera con opinión de cliente | `header-hero-testimonial` | Secciones | App Header, Avatar, Separator, Aspect Ratio | — |
| Cabecera de campaña | `header-hero-offer` | Secciones | App Header, Card, Button | — |
