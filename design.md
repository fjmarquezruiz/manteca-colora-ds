# Manteca Colora · Sistema de diseño

Actualizado: 2026-12-24 · [Archivo de Figma](https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New) · React, Tailwind v4, shadcn/ui.

Este archivo es el índice. Léelo antes de tocar el sistema y actualízalo después.

## Reglas

- Código y Figma siempre sincronizados: cada cambio se aplica en los dos.
- Solo variables, estilos y tokens que ya existan. Si falta uno, se propone antes de crearlo.
- Tipografía: Geist, solo regular (400), medium (500) y bold (700). Cuándo usar cada peso: [tipografia-e-iconos.md](design/tipografia-e-iconos.md#pesos).
- Iconos: [Tabler Icons](https://tabler.io/icons).
- Componentes con variantes de tipo, tamaño y estado, en grid dentro del set. Button e IconButton son la referencia.
- Un botón dentro de un campo deja 2 px hasta el borde y usa radio `md` (ver [icon-button.md](design/componentes/icon-button.md#dentro-de-un-campo)).
- Si una pieza ya existe como componente (IconButton, Separator, Spinner…), se usa una instancia; no se redibuja.
- Cada componente nuevo o rehecho lleva documentación en Figma, en español.
- La documentación, en Figma y en el repositorio, siempre está actualizada con cada cambio.
- Antes de borrar estilos, variables, componentes o páginas: comprobar usos y pedir confirmación.
- Verificar cada cambio visual con capturas e indicar lo que no se ha comprobado.

## Documentación

| Archivo | Contenido |
| --- | --- |
| [design/tokens.md](design/tokens.md) | Color, espaciado, radios, bordes, breakpoints, grids y efectos |
| [design/tipografia-e-iconos.md](design/tipografia-e-iconos.md) | Fuentes, estilos de texto e iconos |
| [design/contribuir.md](design/contribuir.md) | Cómo crear o modificar y qué actualizar |
| [inventario/componentes.md](inventario/componentes.md) | Componentes existentes y pendientes, con prioridad y referencias |
| [globals.css](code/manteca-ui/src/styles/globals.css) | Tokens para Tailwind y shadcn (claro y oscuro) |
| [code/tokens.figma.json](code/tokens.figma.json) | Colores de Figma, para comprobar que el código coincide |
| [code/manteca-ui/](code/manteca-ui/README.md) | Proyecto React con los componentes en código |
| [Catálogo](code/manteca-ui/README.md#catálogo) | App para ver tokens, componentes y esta documentación (`npm run dev`) |

## Componentes

| Componente | Página de Figma | Código | Ficha |
| --- | --- | --- | --- |
| Button | `Button` | `button.tsx` | [button.md](design/componentes/button.md) |
| IconButton | `IconButton` | `button.tsx` (tamaños `icon-*`) | [icon-button.md](design/componentes/icon-button.md) |
| Accordion | `Accordion` | `accordion.tsx` | [accordion.md](design/componentes/accordion.md) |
| Tag | `Tag` | `badge.tsx` | [tag.md](design/componentes/tag.md) |
| Input | `Input` | `input.tsx` | [input.md](design/componentes/input.md) |
| Textarea | `Textarea` | `textarea.tsx` | [textarea.md](design/componentes/textarea.md) |
| Label | `Label` | `label.tsx` | [label.md](design/componentes/label.md) |
| Separator | `Separator` | `separator.tsx` | [separator.md](design/componentes/separator.md) |
| Link | `Link` | `link.tsx` | [link.md](design/componentes/link.md) |
| Spinner | `Spinner` | `spinner.tsx` | [spinner.md](design/componentes/spinner.md) |
| Avatar | `Avatar` | `avatar.tsx` | [avatar.md](design/componentes/avatar.md) |
| Field | `Field` | `field.tsx` | [field.md](design/componentes/field.md) |
| Input Group | `Input Group` | `input-group.tsx` | [input-group.md](design/componentes/input-group.md) |
| Checkbox | `Checkbox` | `checkbox.tsx` | [checkbox.md](design/componentes/checkbox.md) |
| Radio Group | `Radio Group` | `radio-group.tsx` | [radio-group.md](design/componentes/radio-group.md) |
| Switch | `Switch` | `switch.tsx` | [switch.md](design/componentes/switch.md) |
| Popover | `Popover` | `popover.tsx` | [popover.md](design/componentes/popover.md) |
| Tooltip | `Tooltip` | `tooltip.tsx` | [tooltip.md](design/componentes/tooltip.md) |
| Dropdown Menu | `Dropdown Menu` | `dropdown-menu.tsx` | [dropdown-menu.md](design/componentes/dropdown-menu.md) |
| Select | `Select` | `select.tsx` | [select.md](design/componentes/select.md) |
| Card | `Card` | `card.tsx` | [card.md](design/componentes/card.md) |
| Tabs | `Tabs` | `tabs.tsx` | [tabs.md](design/componentes/tabs.md) |
| Alert | `Alert` | `alert.tsx` | [alert.md](design/componentes/alert.md) |
| Dialog | `Dialog` | `dialog.tsx` | [dialog.md](design/componentes/dialog.md) |
| Alert Dialog | `Alert Dialog` | `alert-dialog.tsx` | [alert-dialog.md](design/componentes/alert-dialog.md) |
| Toast | `Toast` | `toast.tsx` | [toast.md](design/componentes/toast.md) |
| Button Group | `Button Group` | `button-group.tsx` | [button-group.md](design/componentes/button-group.md) |
| Toggle | `Toggle` | `toggle.tsx` | [toggle.md](design/componentes/toggle.md) |
| Toggle Group | `Toggle Group` | `toggle-group.tsx`, `toggle-variants.ts` | [toggle-group.md](design/componentes/toggle-group.md) |
| Item | `Item` | `item.tsx` | [item.md](design/componentes/item.md) |
| Kbd | `Kbd` | `kbd.tsx` | [kbd.md](design/componentes/kbd.md) |
| Skeleton | `Skeleton` | `skeleton.tsx` | [skeleton.md](design/componentes/skeleton.md) |
| Progress | `Progress` | `progress.tsx` | [progress.md](design/componentes/progress.md) |
| Empty | `Empty` | `empty.tsx` | [empty.md](design/componentes/empty.md) |
| Banner | `Banner` | `banner.tsx` | [banner.md](design/componentes/banner.md) |
| Search Field | `Search Field` | `search-field.tsx` | [search-field.md](design/componentes/search-field.md) |
| Number Input | `Number Input` | `number-input.tsx` | [number-input.md](design/componentes/number-input.md) |
| Slider | `Slider` | `slider.tsx` | [slider.md](design/componentes/slider.md) |
| File Upload | `File Upload` | `file-upload.tsx` | [file-upload.md](design/componentes/file-upload.md) |
| Command | `Command` | `command.tsx` | [command.md](design/componentes/command.md) |
| Combobox | `Combobox` | `combobox.tsx` | [combobox.md](design/componentes/combobox.md) |
| Calendar | `Calendar` | `calendar.tsx` | [calendar.md](design/componentes/calendar.md) |
| Date Picker | `Date Picker` | `date-picker.tsx` | [date-picker.md](design/componentes/date-picker.md) |
| Time Picker | `Time Picker` | `time-picker.tsx` | [time-picker.md](design/componentes/time-picker.md) |
| Breadcrumb | `Breadcrumb` | `breadcrumb.tsx` | [breadcrumb.md](design/componentes/breadcrumb.md) |
| Pagination | `Pagination` | `pagination.tsx` | [pagination.md](design/componentes/pagination.md) |
| Stepper | `Stepper` | `stepper.tsx` | [stepper.md](design/componentes/stepper.md) |
| Navigation Menu | `Navigation Menu` | `navigation-menu.tsx` | [navigation-menu.md](design/componentes/navigation-menu.md) |
| Sheet | `Sheet` | `sheet.tsx` | [sheet.md](design/componentes/sheet.md) |
| Drawer | `Drawer` | `drawer.tsx` | [drawer.md](design/componentes/drawer.md) |
| Collapsible | `Collapsible` | `collapsible.tsx` | [collapsible.md](design/componentes/collapsible.md) |
| Sidebar | `Sidebar` | `sidebar.tsx` | [sidebar.md](design/componentes/sidebar.md) |
| Table | `Table` | `table.tsx` | [table.md](design/componentes/table.md) |
| Data Table | `Data Table` | `data-table.tsx` | [data-table.md](design/componentes/data-table.md) |
| Native Select | `Native Select` | `native-select.tsx` | [native-select.md](design/componentes/native-select.md) |
| Input OTP | `Input OTP` | `input-otp.tsx` | [input-otp.md](design/componentes/input-otp.md) |
| Context Menu | `Context Menu` | `context-menu.tsx` | [context-menu.md](design/componentes/context-menu.md) |
| Hover Card | `Hover Card` | `hover-card.tsx` | [hover-card.md](design/componentes/hover-card.md) |
| Menubar | `Menubar` | `menubar.tsx` | [menubar.md](design/componentes/menubar.md) |
| Tree View | `Tree View` | `tree-view.tsx` | [tree-view.md](design/componentes/tree-view.md) |
| Carousel | `Carousel` | `carousel.tsx` | [carousel.md](design/componentes/carousel.md) |
| Chart | `Chart` | `chart.tsx` | [chart.md](design/componentes/chart.md) |
| Aspect Ratio | `Aspect Ratio` | `aspect-ratio.tsx` | [aspect-ratio.md](design/componentes/aspect-ratio.md) |
| Resizable | `Resizable` | `resizable.tsx` | [resizable.md](design/componentes/resizable.md) |
| Scroll Area | `Scroll Area` | `scroll-area.tsx` | [scroll-area.md](design/componentes/scroll-area.md) |
| Bubble | `Bubble` | `bubble.tsx` | [bubble.md](design/componentes/bubble.md) |
| Message | `Message` | `message.tsx` | [message.md](design/componentes/message.md) |
| Message Scroller | `Message Scroller` | `message-scroller.tsx` | [message-scroller.md](design/componentes/message-scroller.md) |
| Attachment | `Attachment` | `attachment.tsx` | [attachment.md](design/componentes/attachment.md) |
| Marker | `Marker` | `marker.tsx` | [marker.md](design/componentes/marker.md) |
| Questionnaire | `Questionnaire` | `questionnaire.tsx` | [questionnaire.md](design/componentes/questionnaire.md) |
| Code Block | `Code Block` | `code-block.tsx` | [code-block.md](design/componentes/code-block.md) |
| Trace | `Trace` | `trace.tsx` | [trace.md](design/componentes/trace.md) |
| Toolbar | `Toolbar` | `toolbar.tsx` | [toolbar.md](design/componentes/toolbar.md) |
| Multi Select | `Multi Select` | `multi-select.tsx` | [multi-select.md](design/componentes/multi-select.md) |
| Description List | `Description List` | `description-list.tsx` | [description-list.md](design/componentes/description-list.md) |
| Timeline | `Timeline` | `timeline.tsx` | [timeline.md](design/componentes/timeline.md) |
| App Header | `App Header` | `app-header.tsx` | [app-header.md](design/componentes/app-header.md) |
| Bulk Action Bar | `Bulk Action Bar` | `bulk-action-bar.tsx` | [bulk-action-bar.md](design/componentes/bulk-action-bar.md) |
| Chat Composer | `Chat Composer` | `chat-composer.tsx` | [chat-composer.md](design/componentes/chat-composer.md) |
| Filter Bar | `Filter Bar` | `filter-bar.tsx` | [filter-bar.md](design/componentes/filter-bar.md) |
| Form Section | `Form Section` | `form-section.tsx` | [form-section.md](design/componentes/form-section.md) |
| Notification Center | `Notification Center` | `notification-center.tsx` | [notification-center.md](design/componentes/notification-center.md) |
| Page Header | `Page Header` | `page-header.tsx` | [page-header.md](design/componentes/page-header.md) |
| Settings Row | `Settings Row` | `settings-row.tsx` | [settings-row.md](design/componentes/settings-row.md) |
| Stat Card | `Stat Card` | `stat-card.tsx` | [stat-card.md](design/componentes/stat-card.md) |
| User Menu | `User Menu` | `user-menu.tsx` | [user-menu.md](design/componentes/user-menu.md) |
| Icon | `icons` | `@tabler/icons-react` | [tipografia-e-iconos.md](design/tipografia-e-iconos.md#iconos) |

## Organización de Figma

Una página por componente, agrupadas con separadores `----`: Acciones, Formularios, Feedback, Overlays, Navegación, Datos y contenido, Layout, Chat e IA y Moléculas (orden alfabético en cada grupo).

## Redimensionado

Todo componente debe seguir el tamaño de la instancia: hijos en **Fill** (auto layout) o con restricciones. Probarlo estirando una instancia antes de darlo por hecho. Los controles de texto corto (Button, Toggle, Label, Checkbox, Radio, Switch) y los grupos horizontales se ajustan a su contenido a propósito.

## Primitivas

shadcn/ui sobre **Radix** (paquete `radix-ui`). Drawer usa **Base UI** (`@base-ui/react`).

## Comprobaciones

Cada PR pasa compilación, colores contra Figma, axe, consola y 360 px. Ver [contribuir.md](design/contribuir.md#en-código).

## Accesibilidad de los P1

Revisados en Chrome (22-12-2026): teclado, foco, axe (claro y oscuro), árbol de accesibilidad y móvil emulado (360 y 320 px).

## Pendientes conocidos

- Figma, Field: al cambiar `type`, un control sustituido vuelve a Input (ver [field.md](design/componentes/field.md)).
- Sin probar con lector de pantalla real (VoiceOver, NVDA, TalkBack) ni en un móvil físico.
- Los campos `size="sm"` usan 14 px: iOS hace zoom al enfocarlos. En móvil usa `md`.

- Select no tiene animación de salida (limitación de Radix).
- Quitar (Tag) y «más niveles» (Breadcrumb) miden 24 px y siguen hechos a mano: IconButton no tiene ese tamaño.
- No existe `border/danger/default` (Alert usa `border/form/error`).
- `icon/*` no tiene variables CSS.
- Input, Textarea y Select son solo el control (Figma y código): etiqueta, mensaje y contador con Field; iconos y acciones con Input Group.
- La versión de Select con etiqueta y ayuda está en `_temporal` («Select (con etiqueta y ayuda)»).
- Inventario completo: 88 de 88. Revisados en Chrome: teclado, axe en claro y oscuro y 360 px. Sin lector de pantalla real ni móvil físico.
- Hallazgos de axe aceptados: `aria-hidden-focus` en Context Menu y Navigation Menu abiertos (proxies de Radix).
- Message Scroller usa la barra de desplazamiento del navegador, no la de Scroll Area.
- Calendar solo cambia de mes con las flechas; el año, con Mayús + Av Pág o Re Pág.
- Chart admite hasta 5 series o sectores. Code Block colorea la sintaxis si recibe `language`.
- Las versiones antiguas siguen en la página `_temporal` de Figma. `_Header`, la cabecera de la documentación, está en `_interno`.
