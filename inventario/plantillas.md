# Manteca Colora · Plan de plantillas

Objetivo: tener las 58 páginas que ofrece [Astryx](https://astryx.atmeta.com/), hechas con nuestros componentes y tokens. Astryx sirve de lista y de referencia; no se copia su código ni su estilo.

## Estado

Están hechas las fases 1 y 2 (15 plantillas). Las fases 3 a 6 (43 plantillas) quedan planificadas y sin fecha: no se empiezan sin pedirlo.

## Antes de dar una plantilla por buena

La primera versión de la fase 1 usaba bien los componentes, pero quedó visualmente pobre porque no se comparó con la referencia. Para que no se repita, ninguna plantilla se enseña ni se sube sin estos pasos:

1. **Ver la referencia.** Renderizar y capturar su equivalente de Astryx (paquetes `@astryxdesign/core` y `@astryxdesign/cli` de npm) a 1280 y 360 px. Solo para mirar: no se copia código ni estilo.
2. **Anotar qué la hace buena.** Jerarquía, densidad, variedad de piezas, datos de ejemplo, gráficas, columnas y acciones.
3. **Diseñar para igualar o superar esa calidad** con nuestros componentes: contenido realista y suficiente, una acción principal clara y ninguna zona vacía o a medio hacer.
4. **Comparar lado a lado** las capturas propias y las de referencia. Si la nuestra se ve más pobre, se corrige antes de entregar.
5. **Entregar las dos capturas** en el PR o en el hilo, con las diferencias que se dejan a propósito.
6. **Llevar el mismo diseño a Figma** en el mismo cambio y comprobarlo con capturas.

## Cada plantilla se entrega con

- Código en `code/manteca-ui/src/templates/<id>.tsx`, con datos de ejemplo en español.
- Entrada en `registry.json` (bloque de shadcn) para instalarla en otro proyecto.
- Vista en el catálogo y ficha en `design/plantillas/<id>.md`.
- Pantalla en Figma (página «Plantillas»), con instancias del sistema y documentación en español.
- Revisión a 360, 768 y 1280 px, en claro y oscuro, con teclado y contraste.

Reglas: solo componentes y tokens existentes, siguiendo [design/layout.md](../design/layout.md). Si falta una pieza, se propone antes de crearla. Un PR por plantilla; la primera monta la carpeta, el catálogo y el registro.

«Falta» sale de comparar con nuestro inventario lo que importa cada plantilla de Astryx. Hay que confirmarlo al diseñarla.

## Fase 1 (aprobada)

Hechas: código, registro, catálogo, fichas y pantallas en Figma a 1280 y 360 px.

| Plantilla | Id | Piezas principales | Falta |
| --- | --- | --- | --- |
| Login | `login` | Field, Input, Password Input, Button, Link, Alert | — |
| Ajustes | `settings` | App Header, Page Header, Form Section, Field, Textarea, Settings Row, Switch, Select, Avatar, Alert Dialog | — |
| Dashboard | `dashboard` | App Header, Page Header, Stat Card, Chart, Table, Progress | — |
| Tabla con filtros | `table-filter` | Page Header, Filter Bar, Select, Data Table, Avatar, Tag, Sheet, Drawer | — |
| Detalle de registro | `detail-page` | Page Header, Tabs, Item, Description List, Timeline, Field, Textarea, Tag, Alert Dialog | — |
| Asistente paso a paso | `form-wizard` | Stepper, Field, Select, Choice Card, Radio Group, Description List, Toast | — |

## Fase 2. Acceso, ajustes y estructura

Hechas: código, registro, catálogo, fichas y pantallas en Figma a 1280 y 360 px.

| Plantilla | Id | Piezas principales | Falta |
| --- | --- | --- | --- |
| Login en tarjeta | `login-card` | Card, Field, Separator | — |
| Login a dos columnas | `login-split` | Field, Aspect Ratio, Empty | — |
| Login con SSO | `login-sso` | Card, Button, Avatar | — |
| Ajustes con menú lateral | `settings-sidebar` | Sidebar, Settings Row, Form Section | — |
| Ajustes en diálogo | `settings-dialog` | Dialog, Tabs, Settings Row, Choice Card | — |
| Navegación superior | `shell-top-nav` | App Header, Navigation Menu, User Menu | — |
| Navegación lateral | `shell-side-nav` | Sidebar, User Menu | — |
| Navegación combinada | `shell-nav` | App Header, Sidebar, Command | — |
| Página en blanco | `blank` | Rejilla de layout | — |

## Fase 3. Tablas y formularios

| Plantilla | Id | Piezas principales | Falta |
| --- | --- | --- | --- |
| Tabla básica | `table` | Table, Dropdown Menu, Tag | — |
| Tabla a página completa | `table-page` | Data Table, Filter Bar, Hover Card | Búsqueda avanzada |
| Tabla agrupada | `table-grouped` | Data Table, Popover, Dialog | Búsqueda avanzada |
| Tabla en árbol | `table-tree` | Table, Tree View, Breadcrumb | Render de Markdown |
| Tabla desplegable | `table-collapsible` | Table, Collapsible, Progress | — |
| Tabla comparativa | `table-comparison` | Table, Switch, Tooltip | — |
| Bandeja de entrada | `table-inbox` | Table, Resizable, Attachment, Drawer | Lightbox |
| Contacto | `contact-form` | Field, Textarea, Checkbox | — |
| Formulario a dos columnas | `form-two-column` | Form Section, Field, Aspect Ratio | — |
| Pago | `payment-form` | Field, Radio Group, Collapsible | — |
| Asistente en diálogo | `form-wizard-dialog` | Dialog, Stepper, Date Picker | — |
| Asistente en línea | `form-wizard-inline` | Stepper, Collapsible, Spinner | — |
| Asistente vertical | `form-wizard-vertical` | Stepper, File Upload, Progress | — |
| Compra por pasos | `checkout-wizard` | Stepper, Number Input, Banner | — |

## Fase 4. Dashboards y detalle

| Plantilla | Id | Piezas principales | Falta |
| --- | --- | --- | --- |
| Alertas | `dashboard-alert-rail` | Card, Item, Toggle Group, Empty | Punto de estado |
| Embudo por cohortes | `dashboard-cohort-funnel` | Card, Table, Select | — |
| Comparativa | `dashboard-comparison` | Card, Table, Progress | — |
| Composición | `dashboard-composition` | Card, Chart, Table | — |
| Progreso | `dashboard-progress` | Progress, Hover Card, Table | — |
| Scorecard | `dashboard-scorecard` | Stat Card, Progress, Avatar | — |
| Producto | `product-detail` | Carousel, Number Input, Toggle Group | Tarjeta seleccionable |
| Curso | `course-detail` | Progress, Collapsible, Radio Group | — |
| Tarea | `work-item-detail` | Description List, Avatar, Multi Select | Punto de estado |

## Fase 5. Documentación, galerías y portadas

| Plantilla | Id | Piezas principales | Falta |
| --- | --- | --- | --- |
| Documentación | `documentation` | Card, Link | Tarjeta pulsable |
| Documentación de diseño | `documentation-design` | Code Block, Tabs, Table | Índice «En esta página» |
| Documentación técnica | `documentation-technical` | Code Block, Scroll Area | Índice «En esta página» |
| Muestrario de temas | `theme-showcase` | Casi todo el sistema | — |
| Galería clásica | `classic-gallery` | Aspect Ratio, Tabs | — |
| Galería mixta | `mixed-gallery` | Aspect Ratio | — |
| Galería lateral | `side-gallery` | Aspect Ratio, Separator | — |
| Galería de producto | `product-gallery` | Card, Aspect Ratio | — |
| Portada con galería | `gallery-hero` | Aspect Ratio, Button | — |
| Portada centrada | `centered-hero` | Button, Aspect Ratio | — |
| Biblioteca | `library` | Search Field, Toggle Group, Card | — |

## Fase 6. Aplicaciones

| Plantilla | Id | Piezas principales | Falta |
| --- | --- | --- | --- |
| Chat de IA | `ai-chat` | Message Scroller, Chat Composer, Bubble, Code Block | Render de Markdown |
| Inicio de chat de IA | `ai-chat-landing` | Chat Composer, Card | Tarjeta pulsable |
| Mensajería | `messaging-shell` | Sidebar, Message, Chat Composer | Punto de estado |
| Editor | `editor` | Toolbar, Textarea, Table | — |
| IDE | `ide` | Resizable, Tree View, Code Block | — |
| Editor de lienzo | `canvas-editor` | Toolbar, Resizable, Slider | Lienzo |
| Explorador de archivos | `file-explorer` | Tree View, Item, Description List | — |
| Kanban | `kanban-board` | Card, Tag, Dropdown Menu | Arrastrar y soltar, punto de estado |
| Consola de incidencias | `incident-console` | Resizable, Item, Drawer | Búsqueda avanzada, punto de estado |
