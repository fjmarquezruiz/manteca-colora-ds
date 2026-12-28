# Manteca Colora: instrucciones para agentes

<!-- Generado desde fjmarquezruiz/manteca-colora-ds con `npm run agents`. No editar a mano. -->

Este proyecto usa el sistema de diseño Manteca Colora (React, Tailwind v4 y shadcn/ui). Síguelo al crear o cambiar interfaces.

## Reglas

1. Antes de crear un componente, busca en las tablas de abajo. Si existe, instálalo y úsalo; no lo reescribas.
2. Lee su ficha antes de usarlo: `https://raw.githubusercontent.com/fjmarquezruiz/manteca-colora-ds/main/design/componentes/<ficha>.md`.
3. Colores solo con las clases de los tokens (`bg-background`, `bg-card`, `text-foreground`, `text-muted-foreground`, `bg-primary`, `border-border`…). Sin valores sueltos.
4. Inter en 400, 500 y 600. Iconos solo de Tabler (`@tabler/icons-react`); un botón de solo icono lleva nombre accesible.
5. El color nunca es la única señal.
6. `brand` y `brand-secondary` son de identidad: nunca en botones ni controles.
7. Todo funciona a 360 px, en claro y oscuro y con teclado, con contraste AA.
8. Textos claros y concretos; los botones dicen la acción.
9. Si falta un componente o un token, propónlo antes de crearlo.

## Layout

- Una tarea principal y una sola acción `primary` por vista. Antes de añadir una caja, una línea o un tamaño, prueba a quitar.
- Espaciado con la escala de Tailwind (4 px), con menos espacio dentro de un grupo que entre grupos. Primero espacio, luego filete, al final Card; nunca una Card dentro de otra.
- 4 columnas (gutter y margen de 16), 8 desde `md` y 12 desde `lg` (gutter y margen de 32). Se diseña primero a 360 px y no se pierden funciones al estrechar.
- Títulos, texto y campos comparten el borde izquierdo; las cifras de una tabla van a la derecha; las piezas de una fila usan el mismo `size`.
- Acciones a la izquierda, la principal primero. En la cabecera de página, a la derecha; en diálogos, a la derecha con la principal al final.
- Jerarquía: posición y espacio, después tamaño y peso, al final color. Máximo cuatro tamaños de texto por vista.
- Botones `md` dentro de Alert, Dialog, Sheet, Drawer y Card; `sm` solo en una Card `sm`.
- Las tablas siempre siguen siendo tablas: si no caben, scroll horizontal, sin ocultar columnas.
- Barras de scroll: solo las de Scroll Area (`default` y `soft`). El scroll nativo ya es `soft`; no estiles otra.
- Los saltos a un sitio (ancla, `scrollIntoView`, `scrollTo`) ya son suaves desde `globals.css`: no lo definas por componente. `behavior: "instant"` solo al cambiar de página o al seguir contenido que llega.

Completo: `https://raw.githubusercontent.com/fjmarquezruiz/manteca-colora-ds/main/design/layout.md`.

## Instalar

```bash
npx shadcn@latest add fjmarquezruiz/manteca-colora-ds/<nombre>
```

Preparación del proyecto y tokens: `https://raw.githubusercontent.com/fjmarquezruiz/manteca-colora-ds/main/design/usar-en-otros-proyectos.md`.

## Plantillas

Antes de montar una pantalla desde cero, mira si hay una plantilla.

| Plantilla | Instalar | Qué es |
| --- | --- | --- |
| Login | `login` | Panel de marca, formulario y validación con error de acceso. |
| Ajustes | `settings` | Menú de secciones; cada una es un formulario o ajustes que se aplican al momento. |
| Dashboard | `dashboard` | Cifras clave con tendencia, visitas del día, de dónde vienen y lo más vendido. |
| Tabla con filtros | `table-filter` | Listado de pedidos con búsqueda, filtros, selección, detalle lateral y acciones en lote. |
| Detalle de registro | `detail-page` | Un pedido con artículos, envío, factura y actividad. Al lado, su contexto: cliente, notas, pedidos anteriores y documentos. |
| Asistente paso a paso | `form-wizard` | Alta de una tienda en cuatro pasos, a pantalla completa. |
| Login en tarjeta | `login-card` | Acceso en una tarjeta centrada, con Google o Apple, o con correo y contraseña. |
| Login a dos columnas | `login-split` | Acceso sin contraseña, con un enlace por correo, junto a una novedad de la tienda. |
| Login con SSO | `login-sso` | Acceso de empresa: primero el correo y, según su dominio, inicio único o contraseña. |
| Ajustes con menú lateral | `settings-sidebar` | Secciones en una barra lateral, datos que se editan en su sitio y opciones que se aplican al momento. |
| Ajustes en diálogo | `settings-dialog` | Ajustes en un diálogo, con buscador y secciones por grupos, sin salir de la página. |
| Navegación superior | `shell-top-nav` | Cabecera con paneles, búsqueda y cesta sobre la portada de una tienda. |
| Navegación lateral | `shell-side-nav` | Barra lateral plegable con la lista de pedidos. |
| Navegación combinada | `shell-nav` | Cabecera, barra lateral con submenús y paleta de comandos para catálogos grandes. |
| Página en blanco | `blank` | Punto de partida: cabecera, título y la rejilla lista para rellenar. |
| Tabla básica | `table` | Equipo de una tienda, con orden por columna y acciones por fila. |
| Tabla a página completa | `table-page` | Una factura: sus datos, sus líneas y el total. |
| Tabla agrupada | `table-grouped` | Tareas por grupos que se pliegan, con agrupación a elegir. |
| Tabla en árbol | `table-tree` | Recetario por carpetas, con su último cambio. |
| Tabla desplegable | `table-collapsible` | Presupuesto por grupos, con sus partidas al abrirlos. |
| Tabla comparativa | `table-comparison` | Comparación de hasta tres hornos. |
| Bandeja de entrada | `table-inbox` | Mensajes de clientes en una tabla, con el mensaje abierto al lado. |
| Contacto | `contact-form` | Formulario de encargos con lo que se ofrece encima. |
| Formulario a dos columnas | `form-two-column` | Reserva de un taller, con foto y contacto al lado. |
| Pago | `payment-form` | Pago en una página con el resumen del pedido. |
| Asistente en diálogo | `form-wizard-dialog` | Programar un informe en tres pasos sin salir de la página. |
| Asistente en línea | `form-wizard-inline` | Activar la venta en línea en cuatro pasos, uno debajo de otro. |
| Asistente vertical | `form-wizard-vertical` | Dar de alta un producto, con los pasos a un lado. |
| Compra por pasos | `checkout-wizard` | Cesta, envío, pago y confirmación. |
| Alertas | `dashboard-alert-rail` | Estado de la tienda: cifras y gráficas, con los avisos siempre a la vista. |
| Embudo por cohortes | `dashboard-cohort-funnel` | Embudo de compra, conversión por semana y cuánta gente vuelve. |
| Comparativa | `dashboard-comparison` | Ocho cifras frente al día, la semana, el mes o el año anteriores, dispositivos, público y canales. |
| Composición | `dashboard-composition` | De dónde salen los ingresos y qué productos se mueven hoy. |
| Progreso | `dashboard-progress` | Seguimiento de un lanzamiento: avance, bloqueos, hitos y líneas de trabajo. |
| Scorecard | `dashboard-scorecard` | Revisión semanal: indicadores, objetivos, tendencias y qué ha cambiado. |
| Producto | `product-detail` | Ficha de producto con fotos, opciones, cantidad y compra. |
| Curso | `course-detail` | Ficha de curso con temario, quién enseña, opiniones y matrícula. |
| Tarea | `work-item-detail` | Detalle de una tarea: descripción, subtareas, archivos, actividad y sus datos. |
| Documentación | `documentation` | Índice de un centro de ayuda: presentación, búsqueda y temas en tarjetas pulsables. |
| Documentación de diseño | `documentation-design` | Ficha de un componente de un sistema de diseño: muestra, normas, variantes y accesibilidad. |
| Documentación técnica | `documentation-technical` | Guía paso a paso de una API, con código, un aviso y una respuesta larga. |
| Muestrario de temas | `theme-showcase` | Casi todo el sistema en una tienda, para ver de un vistazo cómo queda un cambio de tokens. |
| Galería clásica | `classic-gallery` | Galería con título centrado, categorías en pestañas y una rejilla uniforme. |
| Galería mixta | `mixed-gallery` | Galería editorial con fotos de una y dos columnas. |
| Galería lateral | `side-gallery` | Presentación con texto y cifras a un lado y una rejilla de fotos al otro. |
| Galería de producto | `product-gallery` | Escaparate con presentación partida y productos con precio. |
| Portada con galería | `gallery-hero` | Portada con un mensaje, dos acciones y tres fotos. |
| Portada centrada | `centered-hero` | Portada con un mensaje, dos acciones y una foto grande. |
| Biblioteca | `library` | Biblioteca de recursos con búsqueda, filtro, orden y tarjetas agrupadas. |
| Chat de IA | `ai-chat` | Conversación con un asistente y el documento que genera, lado a lado. |
| Inicio de chat de IA | `ai-chat-landing` | Saludo, cuadro para escribir, sugerencias y conversaciones recientes. |
| Mensajería | `messaging-shell` | Canales y personas, conversación e hilo de respuestas. |
| Editor | `editor` | Editor de páginas por bloques, con capas y vista previa. |
| IDE | `ide` | Árbol de archivos, código, terminal y datos del archivo. |
| Editor de lienzo | `canvas-editor` | Capas, mesa de trabajo y propiedades de la pieza elegida. |
| Explorador de archivos | `file-explorer` | Carpetas en columnas o en lista, con los datos de lo elegido. |
| Kanban | `kanban-board` | Tablero de tareas por columnas, con búsqueda y filtro por responsable. |
| Consola de incidencias | `incident-console` | Lista de incidencias por estado y detalle con su cronología. |
| Precios | `pricing` | Planes con uno recomendado, comparativa configurable y preguntas frecuentes. |
| Pie sencillo | `footer-simple` | Marca, enlaces, aviso legal y redes en dos filas. Para productos con pocas páginas. |
| Pie en columnas | `footer-columns` | Marca con redes y tres grupos de enlaces. Para tiendas y sitios con muchas páginas. |
| Pie con suscripción | `footer-newsletter` | Alta en el boletín junto a los grupos de enlaces. |
| Pie con llamada a la acción | `footer-cta` | Una última invitación a actuar antes de los enlaces. Para portadas y páginas de venta. |
| Pie oscuro | `footer-dark` | El pie en columnas, oscuro también en modo claro. Para separar el final de la página sin añadir piezas. |
| Cabecera simple | `header-simple` | Marca, tres enlaces y las acciones de cuenta. Cabecera sin portada. |
| Cabecera con aviso | `header-banner` | Un anuncio que se puede cerrar sobre la navegación con paneles. Cabecera sin portada. |
| Cabecera de tienda | `header-store` | Búsqueda, cesta, cuenta y una fila de categorías. Cabecera sin portada. |
| Cabecera con portada a dos columnas | `header-hero-split` | Mensaje y dos acciones junto a una foto. Cabecera con portada. |
| Cabecera con portada de alta | `header-hero-signup` | Mensaje centrado y el correo para empezar. Cabecera con portada. |
| Cabecera con portada de búsqueda | `header-hero-search` | Para un centro de ayuda o una documentación. Cabecera con portada. |
| Cabecera con foto de fondo | `header-hero-photo` | Foto a todo el ancho y el mensaje en un panel opaco. Cabecera con portada. |
| Cabecera con vista de producto | `header-hero-product` | Titular, dos acciones y el producto hecho con componentes. Cabecera con portada. |
| Cabecera con opinión de cliente | `header-hero-testimonial` | Mensaje, una acción, la voz de un cliente y una foto. Cabecera con portada. |
| Cabecera de campaña | `header-hero-offer` | Una oferta sobre foto y tres garantías. Cabecera con portada. |

## Componentes

### Acciones

| Componente | Instalar | Para qué | Ficha |
| --- | --- | --- | --- |
| Button | `button` | Ejecutar una acción | `button` |
| IconButton | `button` | Acción solo con icono | `icon-button` |
| Button Group | `button-group` | Agrupar acciones relacionadas | `button-group` |
| Link | `link` | Navegar dentro del texto | `link` |
| Toggle | `toggle` | Activar o desactivar una opción | `toggle` |
| Toggle Group | `toggle-group` | Elegir entre opciones visibles | `toggle-group` |
| Toolbar | `toolbar` | Agrupar acciones de un contenido | `toolbar` |

### Formularios

| Componente | Instalar | Para qué | Ficha |
| --- | --- | --- | --- |
| Input | `input` | Texto de una línea | `input` |
| Textarea | `textarea` | Texto largo | `textarea` |
| Field | `field` | Etiqueta, ayuda y error | `field` |
| Label | `label` | Nombrar un control | `label` |
| Input Group | `input-group` | Input con prefijos o acciones | `input-group` |
| Checkbox | `checkbox` | Selección múltiple | `checkbox` |
| Radio Group | `radio-group` | Selección única | `radio-group` |
| Switch | `switch` | Ajuste de efecto inmediato | `switch` |
| Select | `select` | Elegir de una lista | `select` |
| Native Select | `native-select` | Select nativo del sistema | `native-select` |
| Combobox | `combobox` | Lista con búsqueda | `combobox` |
| Multi Select | `multi-select` | Elegir varios de una lista | `multi-select` |
| Search Field | `search-field` | Buscar contenido | `search-field` |
| Number Input | `number-input` | Cantidades | `number-input` |
| Password Input | `password-input` | Contraseña con mostrar y ocultar | `password-input` |
| Slider | `slider` | Valor dentro de un rango | `slider` |
| Input OTP | `input-otp` | Código de verificación | `input-otp` |
| Calendar | `calendar` | Seleccionar fechas | `calendar` |
| Date Picker | `date-picker` | Fecha en un campo | `date-picker` |
| Time Picker | `time-picker` | Seleccionar hora | `time-picker` |
| File Upload | `file-upload` | Subir archivos | `file-upload` |

### Feedback

| Componente | Instalar | Para qué | Ficha |
| --- | --- | --- | --- |
| Alert | `alert` | Mensaje en contexto | `alert` |
| Toast | `toast` | Aviso temporal | `toast` |
| Banner | `banner` | Aviso global | `banner` |
| Spinner | `spinner` | Carga breve | `spinner` |
| Skeleton | `skeleton` | Carga de contenido | `skeleton` |
| Progress | `progress` | Avance de una tarea | `progress` |
| Empty | `empty` | Estado sin contenido | `empty` |

### Overlays

| Componente | Instalar | Para qué | Ficha |
| --- | --- | --- | --- |
| Dialog | `dialog` | Tarea o información modal | `dialog` |
| Alert Dialog | `alert-dialog` | Confirmar acciones críticas | `alert-dialog` |
| Tooltip | `tooltip` | Ayuda breve | `tooltip` |
| Popover | `popover` | Contenido flotante | `popover` |
| Dropdown Menu | `dropdown-menu` | Menú de acciones | `dropdown-menu` |
| Sheet | `sheet` | Panel lateral | `sheet` |
| Drawer | `drawer` | Panel inferior en móvil | `drawer` |
| Context Menu | `context-menu` | Menú con clic derecho | `context-menu` |
| Hover Card | `hover-card` | Vista previa al pasar | `hover-card` |
| Command | `command` | Paleta de comandos | `command` |

### Navegación

| Componente | Instalar | Para qué | Ficha |
| --- | --- | --- | --- |
| Tabs | `tabs` | Cambiar de vista | `tabs` |
| Breadcrumb | `breadcrumb` | Ubicación jerárquica | `breadcrumb` |
| Pagination | `pagination` | Recorrer páginas | `pagination` |
| Navigation Menu | `navigation-menu` | Navegación principal | `navigation-menu` |
| Sidebar | `sidebar` | Navegación lateral, con submenús de un nivel | `sidebar` |
| Menubar | `menubar` | Barra de menús | `menubar` |
| Stepper | `stepper` | Pasos de un proceso | `stepper` |

### Datos y contenido

| Componente | Instalar | Para qué | Ficha |
| --- | --- | --- | --- |
| Accordion | `accordion` | Contenido plegable | `accordion` |
| Tag | `badge` | Etiquetar y clasificar | `tag` |
| Avatar | `avatar` | Identidad de persona | `avatar` |
| Card | `card` | Agrupar contenido | `card` |
| Choice Card | `choice-card` | Opción en tarjeta | `choice-card` |
| Separator | `separator` | Dividir secciones | `separator` |
| Table | `table` | Datos tabulares | `table` |
| Data Table | `data-table` | Tabla con orden y filtros | `data-table` |
| Item | `item` | Fila de lista | `item` |
| Description List | `description-list` | Pares de dato y valor | `description-list` |
| Collapsible | `collapsible` | Mostrar u ocultar un bloque | `collapsible` |
| Chart | `chart` | Gráficos | `chart` |
| Carousel | `carousel` | Secuencia deslizable | `carousel` |
| Kbd | `kbd` | Atajos de teclado | `kbd` |
| Tree View | `tree-view` | Jerarquías, con o sin ramas | `tree-view` |
| Timeline | `timeline` | Historial de actividad | `timeline` |

### Layout

| Componente | Instalar | Para qué | Ficha |
| --- | --- | --- | --- |
| Aspect Ratio | `aspect-ratio` | Mantener proporción | `aspect-ratio` |
| Resizable | `resizable` | Paneles redimensionables | `resizable` |
| Scroll Area | `scroll-area` | Scroll personalizado | `scroll-area` |

### Chat e IA

| Componente | Instalar | Para qué | Ficha |
| --- | --- | --- | --- |
| Message | `message` | Mensaje de conversación | `message` |
| Bubble | `bubble` | Burbuja de texto | `bubble` |
| Message Scroller | `message-scroller` | Lista de mensajes | `message-scroller` |
| Attachment | `attachment` | Archivo adjunto | `attachment` |
| Marker | `marker` | Marca de estado o separador | `marker` |
| Questionnaire | `questionnaire` | Preguntas guiadas | `questionnaire` |
| Code Block | `code-block` | Mostrar código | `code-block` |
| Trace | `trace` | Pasos de un agente | `trace` |

### Moléculas

| Componente | Instalar | Para qué | Ficha |
| --- | --- | --- | --- |
| App Header | `app-header` | Cabecera de la aplicación | `app-header` |
| Bulk Action Bar | `bulk-action-bar` | Acciones sobre varios elementos | `bulk-action-bar` |
| Chat Composer | `chat-composer` | Escribir y enviar un mensaje | `chat-composer` |
| Filter Bar | `filter-bar` | Buscar y filtrar una lista | `filter-bar` |
| Form Section | `form-section` | Agrupar campos y resumir errores | `form-section` |
| Notification Center | `notification-center` | Consultar los avisos | `notification-center` |
| Page Header | `page-header` | Título y acciones de una página | `page-header` |
| Settings Row | `settings-row` | Un ajuste con su control | `settings-row` |
| Stat Card | `stat-card` | Cifra clave con su cambio | `stat-card` |
| User Menu | `user-menu` | Cuenta y cierre de sesión | `user-menu` |
