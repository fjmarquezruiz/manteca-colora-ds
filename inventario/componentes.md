# Manteca Colora · Inventario de componentes

Actualizado: 2026-12-27. Stack: React, Tailwind, shadcn/ui.
Figma: [página Inventario](https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2030-1459)

Componentes: 90 en total, 90 existen y faltan 0. Plantillas de página: 6 hechas de 58 planificadas ([abajo](#plantillas)).

Prioridad: P1 imprescindible, P2 habitual, P3 según producto. `—` en prioridad = ya existe.
Si cambia el estado de un componente, actualizar este archivo y la página Inventario de Figma.

## Acciones

| Componente | Estado | Prioridad | shadcn/ui | Para qué | Copiar de (además de la base) |
| --- | --- | --- | --- | --- | --- |
| Button | Existe | — | [Button](https://ui.shadcn.com/docs/components/button) | Ejecutar una acción | Primer: jerarquía y estado de carga |
| IconButton | Existe | — | [Button (icon)](https://ui.shadcn.com/docs/components/button) | Acción solo con icono | Carbon: tooltip obligatorio en botones de icono |
| Button Group | Existe | — | [Button Group](https://ui.shadcn.com/docs/components/button-group) | Agrupar acciones relacionadas | Atlassian: agrupación y separación |
| Link | Existe | — | — | Navegar dentro del texto | GOV.UK: estilos de enlace y foco visible |
| Toggle | Existe | — | [Toggle](https://ui.shadcn.com/docs/components/toggle) | Activar o desactivar una opción | Spectrum: estado seleccionado |
| Toggle Group | Existe | — | [Toggle Group](https://ui.shadcn.com/docs/components/toggle-group) | Elegir entre opciones visibles | Material: segmented buttons, selección única y múltiple |
| Toolbar | Existe | — | — | Agrupar acciones de un contenido | Radix Toolbar: teclado y grupos |

## Formularios

| Componente | Estado | Prioridad | shadcn/ui | Para qué | Copiar de (además de la base) |
| --- | --- | --- | --- | --- | --- |
| Input | Existe | — | [Input](https://ui.shadcn.com/docs/components/input) | Texto de una línea | GOV.UK: anchura según el dato esperado y errores |
| Textarea | Existe | — | [Textarea](https://ui.shadcn.com/docs/components/textarea) | Texto largo | GOV.UK: contador de caracteres |
| Field | Existe | — | [Field](https://ui.shadcn.com/docs/components/field) | Etiqueta, ayuda y error | GOV.UK: orden etiqueta, ayuda, error y redacción |
| Label | Existe | — | [Label](https://ui.shadcn.com/docs/components/label) | Nombrar un control | GOV.UK: marcar lo opcional en vez de lo obligatorio |
| Input Group | Existe | — | [Input Group](https://ui.shadcn.com/docs/components/input-group) | Input con prefijos o acciones | Ant: prefijos, sufijos y acciones |
| Checkbox | Existe | — | [Checkbox](https://ui.shadcn.com/docs/components/checkbox) | Selección múltiple | Carbon: estado indeterminado y grupos |
| Radio Group | Existe | — | [Radio Group](https://ui.shadcn.com/docs/components/radio-group) | Selección única | GOV.UK: cuándo usarlo y opciones con ayuda |
| Switch | Existe | — | [Switch](https://ui.shadcn.com/docs/components/switch) | Ajuste de efecto inmediato | Material: estados del control y área táctil |
| Select | Existe | — | [Select](https://ui.shadcn.com/docs/components/select) | Elegir de una lista | Spectrum: teclado y comportamiento de la lista |
| Native Select | Existe | — | [Native Select](https://ui.shadcn.com/docs/components/native-select) | Select nativo del sistema | GOV.UK: cuándo evitar un select |
| Combobox | Existe | — | [Combobox](https://ui.shadcn.com/docs/components/combobox) | Lista con búsqueda | Spectrum: filtrado, teclado y sin resultados |
| Multi Select | Existe | — | — | Elegir varios de una lista | Spectrum: tags y teclado |
| Search Field | Existe | — | — | Buscar contenido | Spectrum: limpiar y enviar |
| Number Input | Existe | — | — | Cantidades | Spectrum: incrementos, límites y formato local |
| Password Input | Existe | — | — | Contraseña con mostrar y ocultar | GOV.UK: se oculta al enviar y el botón dice qué hace |
| Slider | Existe | — | [Slider](https://ui.shadcn.com/docs/components/slider) | Valor dentro de un rango | Spectrum: rango, teclado y valor visible |
| Input OTP | Existe | — | [Input OTP](https://ui.shadcn.com/docs/components/input-otp) | Código de verificación | GOV.UK: redacción de códigos de confirmación |
| Calendar | Existe | — | [Calendar](https://ui.shadcn.com/docs/components/calendar) | Seleccionar fechas | Spectrum: navegación por teclado y localización |
| Date Picker | Existe | — | [Date Picker](https://ui.shadcn.com/docs/components/date-picker) | Fecha en un campo | Spectrum: entrada por segmentos y calendario |
| Time Picker | Existe | — | — | Seleccionar hora | Spectrum: campo de hora por segmentos |
| File Upload | Existe | — | — | Subir archivos | Carbon: lista de archivos, progreso y error |

## Feedback

| Componente | Estado | Prioridad | shadcn/ui | Para qué | Copiar de (además de la base) |
| --- | --- | --- | --- | --- | --- |
| Alert | Existe | — | [Alert](https://ui.shadcn.com/docs/components/alert) | Mensaje en contexto | Carbon: variantes de notificación y cuándo usar cada una |
| Toast | Existe | — | [Toast](https://ui.shadcn.com/docs/components/toast) | Aviso temporal | Atlassian: duración, apilado y una acción |
| Banner | Existe | — | — | Aviso global | Atlassian: avisos de sistema a todo el ancho |
| Spinner | Existe | — | [Spinner](https://ui.shadcn.com/docs/components/spinner) | Carga breve | Atlassian: tamaños y cuándo mostrarlo |
| Skeleton | Existe | — | [Skeleton](https://ui.shadcn.com/docs/components/skeleton) | Carga de contenido | Carbon: patrones de carga |
| Progress | Existe | — | [Progress](https://ui.shadcn.com/docs/components/progress) | Avance de una tarea | Material: determinado e indeterminado |
| Empty | Existe | — | [Empty](https://ui.shadcn.com/docs/components/empty) | Estado sin contenido | Atlassian: empty state con título, texto y acción |

## Overlays

| Componente | Estado | Prioridad | shadcn/ui | Para qué | Copiar de (además de la base) |
| --- | --- | --- | --- | --- | --- |
| Dialog | Existe | — | [Dialog](https://ui.shadcn.com/docs/components/dialog) | Tarea o información modal | Atlassian: tamaños, scroll y jerarquía de acciones |
| Alert Dialog | Existe | — | [Alert Dialog](https://ui.shadcn.com/docs/components/alert-dialog) | Confirmar acciones críticas | GOV.UK y Atlassian: confirmar acciones destructivas |
| Tooltip | Existe | — | [Tooltip](https://ui.shadcn.com/docs/components/tooltip) | Ayuda breve | Carbon: cuándo usar tooltip o toggletip |
| Popover | Existe | — | [Popover](https://ui.shadcn.com/docs/components/popover) | Contenido flotante | Spectrum: posicionamiento y gestión del foco |
| Dropdown Menu | Existe | — | [Dropdown Menu](https://ui.shadcn.com/docs/components/dropdown-menu) | Menú de acciones | Fluent: submenús, atajos y teclado |
| Sheet | Existe | — | [Sheet](https://ui.shadcn.com/docs/components/sheet) | Panel lateral | Material: side sheets |
| Drawer | Existe | — | [Drawer](https://ui.shadcn.com/docs/components/drawer) | Panel inferior en móvil | Material: bottom sheets y gesto de cierre |
| Context Menu | Existe | — | [Context Menu](https://ui.shadcn.com/docs/components/context-menu) | Menú con clic derecho | Fluent: acciones y atajos |
| Hover Card | Existe | — | [Hover Card](https://ui.shadcn.com/docs/components/hover-card) | Vista previa al pasar | Primer: vista previa sin contenido crítico |
| Command | Existe | — | [Command](https://ui.shadcn.com/docs/components/command) | Paleta de comandos | Primer: action list y búsqueda |

## Navegación

| Componente | Estado | Prioridad | shadcn/ui | Para qué | Copiar de (además de la base) |
| --- | --- | --- | --- | --- | --- |
| Tabs | Existe | — | [Tabs](https://ui.shadcn.com/docs/components/tabs) | Cambiar de vista | Carbon: variantes y desbordamiento |
| Breadcrumb | Existe | — | [Breadcrumb](https://ui.shadcn.com/docs/components/breadcrumb) | Ubicación jerárquica | GOV.UK: cuándo usarlo y colapso en móvil |
| Pagination | Existe | — | [Pagination](https://ui.shadcn.com/docs/components/pagination) | Recorrer páginas | GOV.UK: anterior, siguiente y numeración |
| Navigation Menu | Existe | — | [Navigation Menu](https://ui.shadcn.com/docs/components/navigation-menu) | Navegación principal | Primer: patrones de navegación |
| Sidebar | Existe | — | [Sidebar](https://ui.shadcn.com/docs/components/sidebar) | Navegación lateral | Atlassian: navegación lateral colapsable |
| Menubar | Existe | — | [Menubar](https://ui.shadcn.com/docs/components/menubar) | Barra de menús | Fluent: menú de aplicación y teclado |
| Stepper | Existe | — | — | Pasos de un proceso | Carbon: progress indicator |

## Datos y contenido

| Componente | Estado | Prioridad | shadcn/ui | Para qué | Copiar de (además de la base) |
| --- | --- | --- | --- | --- | --- |
| Accordion | Existe | — | [Accordion](https://ui.shadcn.com/docs/components/accordion) | Contenido plegable | GOV.UK: títulos claros y abrir todo |
| Tag / Badge | Existe | — | [Badge](https://ui.shadcn.com/docs/components/badge) | Etiquetar y clasificar | Carbon: tags eliminables y seleccionables |
| Icon | Existe | — | — | Iconografía (47 iconos) | Carbon: rejilla y tamaños de iconos |
| Avatar | Existe | — | [Avatar](https://ui.shadcn.com/docs/components/avatar) | Identidad de persona | Primer: tamaños y grupos |
| Card | Existe | — | [Card](https://ui.shadcn.com/docs/components/card) | Agrupar contenido | Material: variantes y card clicable |
| Choice Card | Existe | — | [Field](https://ui.shadcn.com/docs/components/field) | Opción en tarjeta | shadcn: choice card con Radio Group y Checkbox |
| Separator | Existe | — | [Separator](https://ui.shadcn.com/docs/components/separator) | Dividir secciones | Fluent: divider con etiqueta |
| Table | Existe | — | [Table](https://ui.shadcn.com/docs/components/table) | Datos tabulares | Carbon: densidad, alineación y orden |
| Data Table | Existe | — | [Data Table](https://ui.shadcn.com/docs/components/data-table) | Tabla con orden y filtros | Ant: filtros, selección, paginación y columnas fijas |
| Item | Existe | — | [Item](https://ui.shadcn.com/docs/components/item) | Fila de lista | Primer: action list con texto secundario |
| Description List | Existe | — | — | Pares de dato y valor | GOV.UK: summary list con acciones |
| Collapsible | Existe | — | [Collapsible](https://ui.shadcn.com/docs/components/collapsible) | Mostrar u ocultar un bloque | Primer: disclosure |
| Chart | Existe | — | [Chart](https://ui.shadcn.com/docs/components/chart) | Gráficos | Carbon: color y accesibilidad en gráficos |
| Carousel | Existe | — | [Carousel](https://ui.shadcn.com/docs/components/carousel) | Secuencia deslizable | Material: carousel |
| Kbd | Existe | — | [Kbd](https://ui.shadcn.com/docs/components/kbd) | Atajos de teclado | Primer: atajos de teclado |
| Tree View | Existe | — | — | Jerarquías, con o sin ramas | Primer: tree view, teclado y carga diferida |
| Timeline | Existe | — | — | Historial de actividad | Primer: timeline |

## Layout

| Componente | Estado | Prioridad | shadcn/ui | Para qué | Copiar de (además de la base) |
| --- | --- | --- | --- | --- | --- |
| Aspect Ratio | Existe | — | [Aspect Ratio](https://ui.shadcn.com/docs/components/aspect-ratio) | Mantener proporción | shadcn: tal cual |
| Resizable | Existe | — | [Resizable](https://ui.shadcn.com/docs/components/resizable) | Paneles redimensionables | shadcn: tal cual, revisando el teclado |
| Scroll Area | Existe | — | [Scroll Area](https://ui.shadcn.com/docs/components/scroll-area) | Scroll personalizado | shadcn: tal cual |

## Chat e IA (solo si se necesita)

| Componente | Estado | Prioridad | shadcn/ui | Para qué | Copiar de (además de la base) |
| --- | --- | --- | --- | --- | --- |
| Message | Existe | — | [Message](https://ui.shadcn.com/docs/components/message) | Mensaje de conversación | shadcn: tal cual |
| Bubble | Existe | — | [Bubble](https://ui.shadcn.com/docs/components/bubble) | Burbuja de texto | shadcn: tal cual |
| Message Scroller | Existe | — | [Message Scroller](https://ui.shadcn.com/docs/components/message-scroller) | Lista de mensajes | shadcn: tal cual |
| Attachment | Existe | — | [Attachment](https://ui.shadcn.com/docs/components/attachment) | Archivo adjunto | shadcn: tal cual |
| Marker | Existe | — | [Marker](https://ui.shadcn.com/docs/components/marker) | Marca de estado o separador | shadcn: tal cual |
| Questionnaire | Existe | — | [Questionnaire](https://ui.shadcn.com/docs/components/questionnaire) | Preguntas guiadas | shadcn: tal cual |
| Code Block | Existe | — | [Code Block](https://ui.shadcn.com/docs/components/code-block) | Mostrar código | shadcn: tal cual |
| Trace | Existe | — | [Trace](https://ui.shadcn.com/docs/components/trace) | Pasos de un agente | shadcn: tal cual |

## Moléculas

| Componente | Estado | Prioridad | shadcn/ui | Para qué | Copiar de (además de la base) |
| --- | --- | --- | --- | --- | --- |
| App Header | Existe | — | — | Cabecera de la aplicación | Primer: enlace para saltar al contenido |
| Bulk Action Bar | Existe | — | — | Acciones sobre varios elementos | Carbon: acciones por lotes en tablas |
| Chat Composer | Existe | — | — | Escribir y enviar un mensaje | shadcn: Input Group con acciones |
| Filter Bar | Existe | — | — | Buscar y filtrar una lista | Carbon: filtros aplicados como tags |
| Form Section | Existe | — | — | Agrupar campos y resumir errores | GOV.UK: resumen de errores |
| Notification Center | Existe | — | — | Consultar los avisos | Atlassian: insignia y lista |
| Page Header | Existe | — | — | Título y acciones de una página | Atlassian: page header |
| Settings Row | Existe | — | — | Un ajuste con su control | Material: filas de ajustes |
| Stat Card | Existe | — | — | Cifra clave con su cambio | Ant: estadística y tendencia |
| User Menu | Existe | — | — | Cuenta y cierre de sesión | shadcn: bloque de Sidebar |

## Plantillas

Páginas completas hechas con los componentes. Las 52 pendientes están en el [plan de plantillas](plantillas.md).

| Plantilla | Ficha | Código |
| --- | --- | --- |
| Login | [login.md](../design/plantillas/login.md) | `login.tsx` |
| Ajustes | [settings.md](../design/plantillas/settings.md) | `settings.tsx` |
| Dashboard | [dashboard.md](../design/plantillas/dashboard.md) | `dashboard.tsx` |
| Tabla con filtros | [table-filter.md](../design/plantillas/table-filter.md) | `table-filter.tsx` |
| Detalle de registro | [detail-page.md](../design/plantillas/detail-page.md) | `detail-page.tsx` |
| Asistente paso a paso | [form-wizard.md](../design/plantillas/form-wizard.md) | `form-wizard.tsx` |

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
## Notas

Los cambios de cada versión se apuntan en el [registro de cambios](../CHANGELOG.md). Lo de abajo es el historial anterior.

- 2026-12-27: versión 2.1.1, botones `md` en Dialog y Alert Dialog `sm`.
- 2026-12-27: versión 2.1.0, botones `md` en contenedores, más aire en Empty y cierre de Alert alineado.
- 2026-12-27: versión 2.0.0, texto base de 14 px y escala 12 / 14 / 16 en código y Figma.
- 2026-12-26: Choice Card (tarjeta seleccionable) en código y Figma. El total pasa a 89.
- 2026-12-26: Code Connect para 94 componentes y 48 iconos (`code/manteca-ui/figma/`).
- 2026-12-26: versión 1.1.0 y `CHANGELOG.md`; los componentes de Figma enlazan con su ficha.
- 2026-12-26: foco unificado, siempre por fuera y separado 2 px (piezas sueltas, grupos, listas y campos). Solo las zonas con scroll lo llevan por dentro. Regla en `design.md`. Código y Figma.
- 2026-12-26: el foco sobre relleno `primary` (Button, IconButton, Toggle, Calendar, Time Picker) deja un hueco de 2 px; Command en línea pierde la sombra en Figma. Código y Figma.
- 2026-12-25: Calendar gana `showWeekNumber` en Figma; Toolbar oculta en código el separador suelto al saltar de línea.
- 2026-12-25: revisión de Button Group, Toolbar, Field, Select y Native Select en código: estados desactivados de Field, Label y Select igualados a Figma, y alineación vertical corregida. Figma sin cambios.
- 2026-12-25: la opción activada de Toggle suelto y Toolbar usa el relleno `primary`, igual que Toggle Group, en código y Figma.
- 2026-12-25: en Toggle Group la opción activada vuelve al relleno `primary` (sin barra inferior), en código y Figma. Toggle suelto y Toolbar siguen con fondo neutro y borde.
- 2026-12-25: Button Group y Toggle Group `outline` usan un solo color de borde en todos los estados; la opción activada del grupo se marca con fondo y barra inferior. En Figma, Toggle y Button ganan `type=joined`.
- 2026-12-25: portada del catálogo: título de sección alineado con la primera fila, una línea continua por fila y separadores de sección y paginación en gris (`outline-border-hover`) en vez de casi negro. Figma no cambia.
- 2026-12-24: el borde `outline` se suaviza (claro `neutral/300`, oscuro `neutral/700`; hover `neutral/500`) en botones y grupos. Página actual de Pagination y hoy de Calendar usan `border/outline/hover`. Los campos no cambian.
- 2026-12-24: Accordion `outline` usa `border/default`; Command en línea pierde la sombra (Combobox y Multi Select conservan la del popover). Código y Figma.
- 2026-12-24: catálogo con composición al estilo Braun, sin tokens nuevos: fuera la banda de color y el selector de tono, índice numerado en la portada y `brand` solo como punto. Figma no cambia.
- 2026-12-24: las series de Chart entran en 300 ms en vez de 1,5 s. Las carpetas de Tree View pasan de azul de enlace a `muted-foreground`, en código y Figma.
- 2026-12-24: auditoría Rams. La opción activada de Toggle (y Toggle Group y Toolbar) pasa a fondo gris y borde oscuro, en código y Figma. Button pierde los alias `default` y `outline`. El catálogo queda con los tonos Manteca y Tinta y una cabecera más baja. Se deja de cargar Noto Serif.
- 2026-12-24: Data Table gana `rowActions`, `pinActions` (columna fija opcional) y edición inline (`onCellEdit`); Table gana `pinned` y Table Cell los tipos `edit` y `actions`.
- 2026-12-24: Data Table ordena con flechas (`arrow-up`, `arrow-down`) y Table Cell gana `sortIcon` en Figma. Table ya no ensancha la página si una columna tiene texto oculto.
- 2026-12-24: Dialog gana los tamaños `xl` y `fullscreen` y `DialogBody`; en móvil, Dialog, Sheet y Alert Dialog apilan las acciones a todo el ancho (`viewport=mobile` en Figma).
- 2026-12-23: catálogo del sistema en `code/manteca-ui` (`npm run dev`). Los 22 componentes que solo se veían en las páginas de prueba tienen ya su demo. No es un componente: no cambia el total. Todas las demos tienen player de props y el color del catálogo sale de los tokens semánticos.
- 2026-12-23: Time Picker cambia el selector del navegador por un panel propio (Time Picker Item y Time Picker Panel en Figma). El foco de la búsqueda de Command pasa de anillo a línea inferior.
- 2026-12-23: diez moléculas nuevas, hechas con los componentes que ya había. Data Table gana `bulkActions`. En Figma, las propiedades de texto e icono de Link, Button, Input Group, Popover, Breadcrumb, Navigation Menu y Pagination funcionan en todas las variantes. Nueve iconos más.
- 2026-12-23: nuevos Multi Select, Description List, Timeline y Toolbar. Submenús en Dropdown Menu, Context Menu y Menubar. Retiradas de Figma `text/form/text-02` y `text/form/text-03`, sin uso.
- 2026-12-23: Button e IconButton ganan `loading`; Field enlaza solo sus piezas; Toast tiene `toast()` y `<Toaster />`; Drawer pasa de `vaul` a Base UI; los paneles flotantes usan `background/default/floating`.
- 2026-12-23: Figma ordenado: nombres unificados (`type`, `showX`, sets con espacios), descripción en cada set y secciones «Propiedades» y «Tokens» en todas las páginas. Reglas en `design/contribuir.md`.
- 2026-12-23: Toast alinea icono y cerrar con el título y pone la acción bajo el texto; Alert separa la acción 12 px; Banner baja la acción en estrecho también en Figma.
- 2026-12-23: Input Group admite uno o dos IconButton (`addon=icon-button`, `InputGroupButton`).
- 2026-12-23: IconButton gana los tamaños `field-sm`, `field-md` y `field-lg` para ir dentro de Number Input, Search Field y Time Picker.
- 2026-12-23: botones de icono, divisores y spinner hechos a mano sustituidos por IconButton, Separator y Spinner (ver «Composición» en cada ficha).
- Accordion (default, outline; sm, md, lg) y Tag (equivale a Badge) rehechos el 2026-12-22. Versiones antiguas borradas el 2026-12-26.
- Input y Textarea rehechos desde cero el 2026-12-22 (antes `Forms/textInput` y `Forms/textarea`, borrados el 2026-12-26).
- Direction y Typography de shadcn no se listan: son utilidad y estilos de texto.
- Los 20 componentes P1 y los 47 P2 y P3 se crearon el 2026-12-22.
- 2026-12-24: tamaño `lg` en Toolbar, Checkbox, Radio Group, Switch, Input OTP y Menubar; `sm` en Stepper; `size` en el set Radio Group. En código, 8 px entre Checkbox, Radio o Switch y su etiqueta, como en Figma.
- 2026-12-24: tamaños en Collapsible (sm, md, lg) y Tree View (sm, md, lg). Accordion `lg` pasa el contenido a `base`.
- 2026-12-24: Chart gana barras horizontales, sectores y dónut; Scroll Area, la barra suave y la que aparece al desplazar.
- 2026-12-24: Calendar gana desplegables de mes y año; Message Scroller usa la barra de Scroll Area; Progress gana info y warning; Toast alinea los colores del icono.
- 2026-12-25: Card y Stat Card pierden la variante `elevated` y la propiedad `type` (`variant` en código): la sombra queda solo para lo que flota. Código y Figma.
- 2026-12-25: Sidebar usa Scroll Area y el scroll nativo pasa a ser fino, con `layer-05`. Pulido del catálogo y formato único de «Variantes» y «shadcn» en las fichas.
- 2026-12-26: revisión visual de todo el sistema. Input OTP estrecha sus casillas si no cabe; corregidos textos y solapes en Figma.
- 2026-12-26: Toggle y Toggle Group usan el padding de Button; tamaños `icon-*` para solo icono. Código y Figma.
- 2026-12-27: Combobox, Date Picker y Number Input envían su valor con `name`; Number Input gana `allowEmpty`; Search Field deja de crear un `<form>`; Input Group `lg` usa 16 px de margen lateral. Código y Figma.
- 2026-12-27: las seis plantillas, rehechas en código y Figma. Stat Card en Figma: la línea sube o baja con `.Stat Card Line` (interna).
- 2026-12-27: App Header en Figma: `showMark` enseña el punto naranja de marca. En código va dentro de `brand`.
- 2026-12-27: Password Input (contraseña con mostrar y ocultar) en código y Figma. El total pasa a 90. Data Table gana `error`, `empty` y `server`; Chart, `showLabel` y `format`.
