# Layout

Cómo componer una pantalla con lo que ya existe: cuadrícula, espaciado, alineación, jerarquía y adaptación. No añade tokens. La idea de fondo es la de Dieter Rams: **menos, pero mejor**.

Estas reglas viven solo aquí. `design.md` enlaza; `AGENTS.md` y la skill copian «En corto» con `npm run agents`.

## En corto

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

## Principios

Los diez principios del buen diseño de Dieter Rams, aplicados a una pantalla.

| Principio | En el layout |
| --- | --- |
| Innovador | Un patrón nuevo solo si resuelve mejor la tarea |
| Útil | Primero la tarea principal; lo que compite con ella sale |
| Estético | La belleza sale del orden: retícula, proporción y ritmo |
| Comprensible | La posición y el tamaño explican la jerarquía sin texto de ayuda |
| Discreto | Superficies neutras; el color se reserva para acciones y estados |
| Honesto | Lo secundario no se disfraza de principal ni se esconde lo que importa |
| Duradero | Sin degradados, desenfoques ni sombras de adorno |
| Consistente | Una escala, una retícula y la misma solución para el mismo caso |
| Respetuoso | Menos peso y menos ruido: sin banners ni avisos que sobren |
| Mínimo | Antes de añadir una caja, una línea o un tamaño, prueba a quitar |

## Espacio en blanco

- **La proximidad agrupa.** Dentro de un grupo hay menos espacio que entre grupos.
- **Primero espacio, luego filete, al final Card.** Usa Separator o Card solo si el espacio no basta.
- **El aire da importancia.** Lo principal tiene más espacio alrededor.
- **Un foco por vista.** Una sola acción `primary`.
- **La densidad es una elección.** En una vista compacta usa `sm` en todos sus componentes, no solo en algunos.
- **Botones dentro de un contenedor.** En Alert, Alert Dialog, Dialog, Sheet, Drawer y Card, los botones de acción son `md`; `sm` solo en una Card `sm` (densidad). El `size` de Dialog y Alert Dialog es el ancho y no cambia los botones. El botón de cerrar sigue siendo un IconButton `sm`.

## Escala de espaciado

Base de 4 px. Elige por la relación entre las piezas, no a ojo.

| Token | px | Clase | Cuándo |
| --- | --- | --- | --- |
| `space/0,5` | 2 | `0.5` | Ajustes ópticos y botones dentro de un campo |
| `space/1` | 4 | `1` | Título y su descripción |
| `space/1,5` | 6 | `1.5` | Etiqueta, campo y ayuda (Field) |
| `space/2` | 8 | `2` | Icono y texto, botones de un grupo |
| `space/3` | 12 | `3` | Piezas compactas y elementos relacionados |
| `space/4` | 16 | `4` | Relleno de Card `sm`, margen en móvil |
| `space/6` | 24 | `6` | Relleno de Card, Dialog, Sheet; entre campos holgados |
| `space/8` | 32 | `8` | Entre bloques de una página, margen desde `md` |
| `space/12` | 48 | `12` | Entre secciones |
| `space/16`, `space/24` | 64, 96 | `16`, `24` | Portadas y contenido editorial |

## Cuadrícula

| Ancho | Columnas | Gutter | Margen | Estilo en Figma |
| --- | --- | --- | --- | --- |
| 360 a 767 (`2xs`, `xs`, `sm`) | 4 | 16 | 16 | `grid/4-columns` |
| 768 a 1023 (`md`) | 8 | 32 | 32 | `grid/8-columns` |
| 1024 o más (`lg` y mayores) | 12 | 32 | 32 | `grid/12-columns` |

```tsx
<main className="mx-auto grid w-full max-w-6xl grid-cols-4 gap-4 p-4 md:grid-cols-8 md:gap-8 md:p-8 lg:grid-cols-12">
  <section className="col-span-4 md:col-span-8">Contenido</section>
  <aside className="col-span-4 md:col-span-8 lg:col-span-4">Apoyo</aside>
</main>
```

- Los estilos de Figma no llevan márgenes: se ponen con el relleno del frame.
- La cuadrícula ordena la página. Dentro de un componente manda la escala de espaciado.
- Con Sidebar, la cuadrícula ocupa solo el área de contenido.

### Anchos máximos

| Contenido | Contenedor | Clase |
| --- | --- | --- |
| Texto para leer | 65 caracteres | `max-w-prose` |
| Formulario de una columna | `containers/2xl` (672) | `max-w-2xl` |
| Página de aplicación | `containers/6xl` (1152) | `max-w-6xl` |
| Portada o panel ancho | `containers/7xl` (1280) | `max-w-7xl` |

## Alineación

- Títulos, texto y campos comparten el mismo borde izquierdo.
- Texto a la izquierda. Centrado solo en Empty y en contenido muy corto.
- Cifras de una tabla, a la derecha, igual que su cabecera.
- Las piezas de una misma fila usan el mismo `size` (`sm` 32, `md` 40, `lg` 48).
- Icono y texto, centrados en vertical.
- Etiqueta encima del campo.

| Dónde van las acciones | Alineación |
| --- | --- |
| Page Header | A la derecha del título; debajo si no caben |
| Formulario y Card | A la izquierda, la principal primero |
| Dialog y Alert Dialog | A la derecha, la principal al final; en móvil apiladas, la principal arriba |

## Jerarquía visual

Primero posición y espacio, después tamaño y peso, al final color.

- Lo importante, arriba y a la izquierda.
- Lo secundario se muestra al pedirlo: Collapsible, Accordion, Popover o un menú.

| Nivel | Tipografía | Color |
| --- | --- | --- |
| Título de página | `2xl/bold` (`xl/bold` compacto) | `text/default/text-01` |
| Título de sección o contenedor | `base/bold` (`sm/bold` compacto) | `text/default/text-01` |
| Contenido | `sm/regular` (`base/regular` en páginas editoriales) | `text/default/text-01` |
| Descripción | `sm/regular` | `text/default/text-04` |
| Ayuda | `sm/regular` o `xs/regular` | `text/default/text-04` |

| Elevación | Superficie | Separación |
| --- | --- | --- |
| Página | `background/default/layer-01` | Espacio |
| Card | `background/default/layer-01` | Borde |
| Menús, listas y Popover | `background/default/floating` | Borde y `shadow/md` |
| Toast | `background/default/floating` | `shadow/lg` |
| Dialog | `background/default/floating` | Capa de fondo y `shadow/xl` |

- Máximo tres o cuatro tamaños de texto por vista.
- No metas una Card dentro de otra.

## Puntos de corte

Se diseña primero a 360 px y se amplía.

- Decide por el espacio disponible, no por el tipo de dispositivo.
- Al estrechar no se pierden funciones: cambian de sitio.
- Con el texto ampliado al 200 %, las filas se apilan y nada se corta.

| Corte | px | Qué cambia |
| --- | --- | --- |
| `2xs` | 360 | Mínimo. Una columna, sin scroll horizontal de página |
| `xs` | 480 | Sin cambios de estructura |
| `sm` | 640 | Las acciones de Dialog pasan a una fila |
| `md` | 768 | 8 columnas y margen de 32. Sidebar queda fijo |
| `lg` | 1024 | 12 columnas. App Header muestra navegación y búsqueda |
| `xl` | 1280 | La página deja de crecer al llegar a su ancho máximo |
| `2xl` | 1536 | Solo paneles densos ganan columnas de contenido |
| `4xl` | 1920 | Crecen los márgenes, no el contenido |

Al adaptar, en este orden:

1. **Ajustar:** el contenido se estira o se encoge.
2. **Reorganizar:** lo que estaba en fila se apila.
3. **Mostrar u ocultar:** la navegación pasa a un menú.
4. **Cambiar de pieza:** solo si las anteriores no bastan. Nunca en tablas.

**Tablas:** siempre siguen siendo tablas. Si no caben, se desplazan en horizontal con la barra `soft` a la vista. No se cambian por listas o tarjetas ni se ocultan columnas. La columna de acciones fija es opcional; por defecto, no.

Si una pieza depende de su hueco y no de la pantalla, usa container queries (`@container`), como Form Section y Description List.

## Scroll

- **Barras:** solo hay dos, las de [Scroll Area](componentes/scroll-area.md): `default` y `soft`. El scroll nativo (tablas, diálogos, listas, código) ya es `soft` desde `globals.css`; si hace falta la `default`, usa Scroll Area. Ningún componente ni plantilla define la suya, en código ni en Figma.
- **Saltos:** todo salto a un sitio (índice «En esta página», ancla, «Ir al final») es suave, desde `globals.css`. Sin animación: con movimiento reducido, al cambiar de página, al seguir contenido que va llegando y al recorrer con las flechas una lista o un menú.

## Portadas

Una portada es un cartel: llena la primera pantalla, con foto a sangre y un plano de fondo.

- Título grande: `4xl/bold`, `6xl/bold` desde 768 px y `7xl/bold` desde 1024.
- Encima, la categoría con un punto `brand`. No se pintan planos en `brand`.
- Una sola acción. El texto nunca va sobre la foto.
- Los datos inventados llevan «Datos de ejemplo».

## Sí y no

| Sí | No |
| --- | --- |
| Separar grupos con más espacio | Meter cada grupo en una Card |
| Alinear a las columnas | Colocar a ojo |
| Usar valores de la escala | Usar `13px` o `22px` |
| Una acción principal | Varios botones `primary` juntos |
| Apilar en móvil | Encoger el texto para que quepa |
| Desplazar en horizontal una tabla que no cabe | Cambiarla por una lista o tarjetas en móvil |
| Dejar el scroll nativo o usar Scroll Area | Dibujar o estilar una barra de scroll propia |
| Dejar que el scroll suave venga de `globals.css` | Saltar de golpe a un apartado de la misma página |

## Fuentes

- [Dieter Rams: diez principios del buen diseño](https://www.vitsoe.com/gb/about/good-design)
- [Apple HIG: Layout](https://developer.apple.com/design/human-interface-guidelines/layout)
- [Carbon: 2x Grid](https://carbondesignsystem.com/elements/2x-grid/usage/)
- [Fluent 2: Layout](https://fluent2.microsoft.design/layout)
- [Material / Android: window size classes](https://developer.android.com/develop/ui/views/layout/window-size-classes)
- [Atlassian: Spacing](https://atlassian.design/foundations/spacing)
- [Ant Design: Proximity](https://ant.design/docs/spec/proximity)
