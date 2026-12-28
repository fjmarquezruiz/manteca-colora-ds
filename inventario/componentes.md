# Manteca Colora · Inventario de componentes

Actualizado: 2026-12-27. Stack: React, Tailwind, shadcn/ui.
Figma: [página Inventario](https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2030-1459)

90 componentes, todos en código y Figma, y 26 plantillas de 58 planificadas ([abajo](#plantillas)). Direction y Typography de shadcn no se listan: son utilidad y estilos de texto.

Al añadir o quitar un componente, actualiza este archivo y la página Inventario de Figma. Los cambios de cada versión, en el [registro de cambios](../CHANGELOG.md).

## Acciones

| Componente | Para qué | shadcn/ui | Qué mirar en otros sistemas |
| --- | --- | --- | --- |
| Button | Ejecutar una acción | [Button](https://ui.shadcn.com/docs/components/button) | Primer: jerarquía y estado de carga |
| IconButton | Acción solo con icono | [Button (icon)](https://ui.shadcn.com/docs/components/button) | Carbon: tooltip obligatorio en botones de icono |
| Button Group | Agrupar acciones relacionadas | [Button Group](https://ui.shadcn.com/docs/components/button-group) | Atlassian: agrupación y separación |
| Link | Navegar dentro del texto | — | GOV.UK: estilos de enlace y foco visible |
| Toggle | Activar o desactivar una opción | [Toggle](https://ui.shadcn.com/docs/components/toggle) | Spectrum: estado seleccionado |
| Toggle Group | Elegir entre opciones visibles | [Toggle Group](https://ui.shadcn.com/docs/components/toggle-group) | Material: segmented buttons, selección única y múltiple |
| Toolbar | Agrupar acciones de un contenido | — | Radix Toolbar: teclado y grupos |

## Formularios

| Componente | Para qué | shadcn/ui | Qué mirar en otros sistemas |
| --- | --- | --- | --- |
| Input | Texto de una línea | [Input](https://ui.shadcn.com/docs/components/input) | GOV.UK: anchura según el dato esperado y errores |
| Textarea | Texto largo | [Textarea](https://ui.shadcn.com/docs/components/textarea) | GOV.UK: contador de caracteres |
| Field | Etiqueta, ayuda y error | [Field](https://ui.shadcn.com/docs/components/field) | GOV.UK: orden etiqueta, ayuda, error y redacción |
| Label | Nombrar un control | [Label](https://ui.shadcn.com/docs/components/label) | GOV.UK: marcar lo opcional en vez de lo obligatorio |
| Input Group | Input con prefijos o acciones | [Input Group](https://ui.shadcn.com/docs/components/input-group) | Ant: prefijos, sufijos y acciones |
| Checkbox | Selección múltiple | [Checkbox](https://ui.shadcn.com/docs/components/checkbox) | Carbon: estado indeterminado y grupos |
| Radio Group | Selección única | [Radio Group](https://ui.shadcn.com/docs/components/radio-group) | GOV.UK: cuándo usarlo y opciones con ayuda |
| Switch | Ajuste de efecto inmediato | [Switch](https://ui.shadcn.com/docs/components/switch) | Material: estados del control y área táctil |
| Select | Elegir de una lista | [Select](https://ui.shadcn.com/docs/components/select) | Spectrum: teclado y comportamiento de la lista |
| Native Select | Select nativo del sistema | [Native Select](https://ui.shadcn.com/docs/components/native-select) | GOV.UK: cuándo evitar un select |
| Combobox | Lista con búsqueda | [Combobox](https://ui.shadcn.com/docs/components/combobox) | Spectrum: filtrado, teclado y sin resultados |
| Multi Select | Elegir varios de una lista | — | Spectrum: tags y teclado |
| Search Field | Buscar contenido | — | Spectrum: limpiar y enviar |
| Number Input | Cantidades | — | Spectrum: incrementos, límites y formato local |
| Password Input | Contraseña con mostrar y ocultar | — | GOV.UK: se oculta al enviar y el botón dice qué hace |
| Slider | Valor dentro de un rango | [Slider](https://ui.shadcn.com/docs/components/slider) | Spectrum: rango, teclado y valor visible |
| Input OTP | Código de verificación | [Input OTP](https://ui.shadcn.com/docs/components/input-otp) | GOV.UK: redacción de códigos de confirmación |
| Calendar | Seleccionar fechas | [Calendar](https://ui.shadcn.com/docs/components/calendar) | Spectrum: navegación por teclado y localización |
| Date Picker | Fecha en un campo | [Date Picker](https://ui.shadcn.com/docs/components/date-picker) | Spectrum: entrada por segmentos y calendario |
| Time Picker | Seleccionar hora | — | Spectrum: campo de hora por segmentos |
| File Upload | Subir archivos | — | Carbon: lista de archivos, progreso y error |

## Feedback

| Componente | Para qué | shadcn/ui | Qué mirar en otros sistemas |
| --- | --- | --- | --- |
| Alert | Mensaje en contexto | [Alert](https://ui.shadcn.com/docs/components/alert) | Carbon: variantes de notificación y cuándo usar cada una |
| Toast | Aviso temporal | [Toast](https://ui.shadcn.com/docs/components/toast) | Atlassian: duración, apilado y una acción |
| Banner | Aviso global | — | Atlassian: avisos de sistema a todo el ancho |
| Spinner | Carga breve | [Spinner](https://ui.shadcn.com/docs/components/spinner) | Atlassian: tamaños y cuándo mostrarlo |
| Skeleton | Carga de contenido | [Skeleton](https://ui.shadcn.com/docs/components/skeleton) | Carbon: patrones de carga |
| Progress | Avance de una tarea | [Progress](https://ui.shadcn.com/docs/components/progress) | Material: determinado e indeterminado |
| Empty | Estado sin contenido | [Empty](https://ui.shadcn.com/docs/components/empty) | Atlassian: empty state con título, texto y acción |

## Overlays

| Componente | Para qué | shadcn/ui | Qué mirar en otros sistemas |
| --- | --- | --- | --- |
| Dialog | Tarea o información modal | [Dialog](https://ui.shadcn.com/docs/components/dialog) | Atlassian: tamaños, scroll y jerarquía de acciones |
| Alert Dialog | Confirmar acciones críticas | [Alert Dialog](https://ui.shadcn.com/docs/components/alert-dialog) | GOV.UK y Atlassian: confirmar acciones destructivas |
| Tooltip | Ayuda breve | [Tooltip](https://ui.shadcn.com/docs/components/tooltip) | Carbon: cuándo usar tooltip o toggletip |
| Popover | Contenido flotante | [Popover](https://ui.shadcn.com/docs/components/popover) | Spectrum: posicionamiento y gestión del foco |
| Dropdown Menu | Menú de acciones | [Dropdown Menu](https://ui.shadcn.com/docs/components/dropdown-menu) | Fluent: submenús, atajos y teclado |
| Sheet | Panel lateral | [Sheet](https://ui.shadcn.com/docs/components/sheet) | Material: side sheets |
| Drawer | Panel inferior en móvil | [Drawer](https://ui.shadcn.com/docs/components/drawer) | Material: bottom sheets y gesto de cierre |
| Context Menu | Menú con clic derecho | [Context Menu](https://ui.shadcn.com/docs/components/context-menu) | Fluent: acciones y atajos |
| Hover Card | Vista previa al pasar | [Hover Card](https://ui.shadcn.com/docs/components/hover-card) | Primer: vista previa sin contenido crítico |
| Command | Paleta de comandos | [Command](https://ui.shadcn.com/docs/components/command) | Primer: action list y búsqueda |

## Navegación

| Componente | Para qué | shadcn/ui | Qué mirar en otros sistemas |
| --- | --- | --- | --- |
| Tabs | Cambiar de vista | [Tabs](https://ui.shadcn.com/docs/components/tabs) | Carbon: variantes y desbordamiento |
| Breadcrumb | Ubicación jerárquica | [Breadcrumb](https://ui.shadcn.com/docs/components/breadcrumb) | GOV.UK: cuándo usarlo y colapso en móvil |
| Pagination | Recorrer páginas | [Pagination](https://ui.shadcn.com/docs/components/pagination) | GOV.UK: anterior, siguiente y numeración |
| Navigation Menu | Navegación principal | [Navigation Menu](https://ui.shadcn.com/docs/components/navigation-menu) | Primer: patrones de navegación |
| Sidebar | Navegación lateral, con submenús de un nivel | [Sidebar](https://ui.shadcn.com/docs/components/sidebar) | Atlassian: navegación lateral colapsable |
| Menubar | Barra de menús | [Menubar](https://ui.shadcn.com/docs/components/menubar) | Fluent: menú de aplicación y teclado |
| Stepper | Pasos de un proceso | — | Carbon: progress indicator |

## Datos y contenido

| Componente | Para qué | shadcn/ui | Qué mirar en otros sistemas |
| --- | --- | --- | --- |
| Accordion | Contenido plegable | [Accordion](https://ui.shadcn.com/docs/components/accordion) | GOV.UK: títulos claros y abrir todo |
| Tag / Badge | Etiquetar y clasificar | [Badge](https://ui.shadcn.com/docs/components/badge) | Carbon: tags eliminables y seleccionables |
| Icon | Iconografía (47 iconos) | — | Carbon: rejilla y tamaños de iconos |
| Avatar | Identidad de persona | [Avatar](https://ui.shadcn.com/docs/components/avatar) | Primer: tamaños y grupos |
| Card | Agrupar contenido | [Card](https://ui.shadcn.com/docs/components/card) | Material: variantes y card clicable |
| Choice Card | Opción en tarjeta | [Field](https://ui.shadcn.com/docs/components/field) | shadcn: choice card con Radio Group y Checkbox |
| Separator | Dividir secciones | [Separator](https://ui.shadcn.com/docs/components/separator) | Fluent: divider con etiqueta |
| Table | Datos tabulares | [Table](https://ui.shadcn.com/docs/components/table) | Carbon: densidad, alineación y orden |
| Data Table | Tabla con orden y filtros | [Data Table](https://ui.shadcn.com/docs/components/data-table) | Ant: filtros, selección, paginación y columnas fijas |
| Item | Fila de lista | [Item](https://ui.shadcn.com/docs/components/item) | Primer: action list con texto secundario |
| Description List | Pares de dato y valor | — | GOV.UK: summary list con acciones |
| Collapsible | Mostrar u ocultar un bloque | [Collapsible](https://ui.shadcn.com/docs/components/collapsible) | Primer: disclosure |
| Chart | Gráficos | [Chart](https://ui.shadcn.com/docs/components/chart) | Carbon: color y accesibilidad en gráficos |
| Carousel | Secuencia deslizable | [Carousel](https://ui.shadcn.com/docs/components/carousel) | Material: carousel |
| Kbd | Atajos de teclado | [Kbd](https://ui.shadcn.com/docs/components/kbd) | Primer: atajos de teclado |
| Tree View | Jerarquías, con o sin ramas | — | Primer: tree view, teclado y carga diferida |
| Timeline | Historial de actividad | — | Primer: timeline |

## Layout

| Componente | Para qué | shadcn/ui | Qué mirar en otros sistemas |
| --- | --- | --- | --- |
| Aspect Ratio | Mantener proporción | [Aspect Ratio](https://ui.shadcn.com/docs/components/aspect-ratio) | shadcn: tal cual |
| Resizable | Paneles redimensionables | [Resizable](https://ui.shadcn.com/docs/components/resizable) | shadcn: tal cual, revisando el teclado |
| Scroll Area | Scroll personalizado | [Scroll Area](https://ui.shadcn.com/docs/components/scroll-area) | shadcn: tal cual |

## Chat e IA

| Componente | Para qué | shadcn/ui | Qué mirar en otros sistemas |
| --- | --- | --- | --- |
| Message | Mensaje de conversación | [Message](https://ui.shadcn.com/docs/components/message) | shadcn: tal cual |
| Bubble | Burbuja de texto | [Bubble](https://ui.shadcn.com/docs/components/bubble) | shadcn: tal cual |
| Message Scroller | Lista de mensajes | [Message Scroller](https://ui.shadcn.com/docs/components/message-scroller) | shadcn: tal cual |
| Attachment | Archivo adjunto | [Attachment](https://ui.shadcn.com/docs/components/attachment) | shadcn: tal cual |
| Marker | Marca de estado o separador | [Marker](https://ui.shadcn.com/docs/components/marker) | shadcn: tal cual |
| Questionnaire | Preguntas guiadas | [Questionnaire](https://ui.shadcn.com/docs/components/questionnaire) | shadcn: tal cual |
| Code Block | Mostrar código | [Code Block](https://ui.shadcn.com/docs/components/code-block) | shadcn: tal cual |
| Trace | Pasos de un agente | [Trace](https://ui.shadcn.com/docs/components/trace) | shadcn: tal cual |

## Moléculas

| Componente | Para qué | shadcn/ui | Qué mirar en otros sistemas |
| --- | --- | --- | --- |
| App Header | Cabecera de la aplicación | — | Primer: enlace para saltar al contenido |
| Bulk Action Bar | Acciones sobre varios elementos | — | Carbon: acciones por lotes en tablas |
| Chat Composer | Escribir y enviar un mensaje | — | shadcn: Input Group con acciones |
| Filter Bar | Buscar y filtrar una lista | — | Carbon: filtros aplicados como tags |
| Form Section | Agrupar campos y resumir errores | — | GOV.UK: resumen de errores |
| Notification Center | Consultar los avisos | — | Atlassian: insignia y lista |
| Page Header | Título y acciones de una página | — | Atlassian: page header |
| Settings Row | Un ajuste con su control | — | Material: filas de ajustes |
| Stat Card | Cifra clave con su cambio | — | Ant: estadística y tendencia |
| User Menu | Cuenta y cierre de sesión | — | shadcn: bloque de Sidebar |

## Plantillas

Páginas completas hechas con los componentes. Las 32 pendientes están en el [plan de plantillas](plantillas.md).

| Plantilla | Ficha | Código |
| --- | --- | --- |
| Login | [login.md](../design/plantillas/login.md) | `login.tsx` |
| Ajustes | [settings.md](../design/plantillas/settings.md) | `settings.tsx` |
| Dashboard | [dashboard.md](../design/plantillas/dashboard.md) | `dashboard.tsx` |
| Tabla con filtros | [table-filter.md](../design/plantillas/table-filter.md) | `table-filter.tsx` |
| Detalle de registro | [detail-page.md](../design/plantillas/detail-page.md) | `detail-page.tsx` |
| Asistente paso a paso | [form-wizard.md](../design/plantillas/form-wizard.md) | `form-wizard.tsx` |
| Login en tarjeta | [login-card.md](../design/plantillas/login-card.md) | `login-card.tsx` |
| Login a dos columnas | [login-split.md](../design/plantillas/login-split.md) | `login-split.tsx` |
| Login con SSO | [login-sso.md](../design/plantillas/login-sso.md) | `login-sso.tsx` |
| Ajustes con menú lateral | [settings-sidebar.md](../design/plantillas/settings-sidebar.md) | `settings-sidebar.tsx` |
| Ajustes en diálogo | [settings-dialog.md](../design/plantillas/settings-dialog.md) | `settings-dialog.tsx` |
| Navegación superior | [shell-top-nav.md](../design/plantillas/shell-top-nav.md) | `shell-top-nav.tsx` |
| Navegación lateral | [shell-side-nav.md](../design/plantillas/shell-side-nav.md) | `shell-side-nav.tsx` |
| Navegación combinada | [shell-nav.md](../design/plantillas/shell-nav.md) | `shell-nav.tsx` |
| Página en blanco | [blank.md](../design/plantillas/blank.md) | `blank.tsx` |
| Documentación | [documentation.md](../design/plantillas/documentation.md) | `documentation.tsx` |
| Documentación de diseño | [documentation-design.md](../design/plantillas/documentation-design.md) | `documentation-design.tsx` |
| Documentación técnica | [documentation-technical.md](../design/plantillas/documentation-technical.md) | `documentation-technical.tsx` |
| Muestrario de temas | [theme-showcase.md](../design/plantillas/theme-showcase.md) | `theme-showcase.tsx` |
| Galería clásica | [classic-gallery.md](../design/plantillas/classic-gallery.md) | `classic-gallery.tsx` |
| Galería mixta | [mixed-gallery.md](../design/plantillas/mixed-gallery.md) | `mixed-gallery.tsx` |
| Galería lateral | [side-gallery.md](../design/plantillas/side-gallery.md) | `side-gallery.tsx` |
| Galería de producto | [product-gallery.md](../design/plantillas/product-gallery.md) | `product-gallery.tsx` |
| Portada con galería | [gallery-hero.md](../design/plantillas/gallery-hero.md) | `gallery-hero.tsx` |
| Portada centrada | [centered-hero.md](../design/plantillas/centered-hero.md) | `centered-hero.tsx` |
| Biblioteca | [library.md](../design/plantillas/library.md) | `library.tsx` |

## Dónde consultar cada referencia

| Sistema | Enlace | Úsalo para |
| --- | --- | --- |
| shadcn/ui | https://ui.shadcn.com/docs/components | Base: anatomía, props y código |
| Carbon | https://carbondesignsystem.com/components/overview/components/ | Documentación, datos y carga |
| Atlassian | https://atlassian.design/components | Tokens, overlays y avisos |
| GOV.UK | https://github.com/alphagov/govuk-frontend | Accesibilidad, errores y textos |
| Spectrum | https://react-spectrum.adobe.com/releases/ | Teclado, inputs y fechas |
| Material 3 | https://m3.material.io/get-started | Estados, táctil y móvil |
| Fluent 2 | https://fluent2.microsoft.design/components/web/react | Menús y densidad |
| Primer | https://github.com/primer/react | Listas y navegación |
| Ant Design | https://github.com/ant-design/ant-design | Tablas y formularios complejos |

## Cómo usarlo al crear un componente

1. Partir de shadcn/ui (Radix) para anatomía y nombres de props.
2. Tomar de la referencia solo el comportamiento o criterio indicado, no su estilo visual.
3. Aplicar tokens, estilos y variables de Manteca Colora; variantes y documentación como Button.
4. La columna de referencia es una recomendación: comprobar la página del sistema antes de diseñar.
