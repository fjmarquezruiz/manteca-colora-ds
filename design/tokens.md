# Tokens

Fuente de verdad: variables de Figma. En código: [globals.css](../code/manteca-ui/src/styles/globals.css).

## Colecciones en Figma

| Colección | Modos | Contenido |
| --- | --- | --- |
| `color` | light, dark | Colores semánticos. Es la que se usa en componentes |
| `strings` | único | Textos de muestra de las páginas de tipografía. No usar en componentes |
| `color primitives` | único | Escalas amber, black, blue, blue-brand, green, manteca, neutral, orange, pink, red, violet, white. No aplicar directamente. El catálogo las muestra desde `code/tokens.figma.json` |
| `tokens` | Baseline | Espaciado, radios, bordes, tipografía, iconos, blur, breakpoints y contenedores |

## Color: Figma a CSS

`globals.css` declara `color-scheme` (`light` en `:root`, `dark` en `.dark`) para que barras de desplazamiento, listas y selectores nativos sigan el modo.

En Tailwind se usan como `bg-*`, `text-*` o `border-*` (p. ej. `bg-primary-hover`). El modo oscuro se activa con la clase `.dark`.

| Variable CSS | Token en Figma |
| --- | --- |
| `--background`, `--card` | `background/default/layer-01` |
| `--popover` | `background/default/floating`: blanco en claro, `#171717` en oscuro |
| `--layer-02…05` | `background/default/layer-*` |
| `--secondary`, `--muted` | `background/default/layer-03` |
| `--badge`, `--secondary-hover` | `background/default/layer-04`, `layer-05` |
| `--foreground` | `text/default/text-01` |
| `--muted-foreground` | `text/default/text-04` |
| `--disabled`, `--disabled-foreground` | `background/disabled`, `text/disabled` |
| `--foreground-danger` | `text/default/danger` |
| `--accent`, `--accent-pressed` | `background/ghost/hover`, `pressed`; también en `outline` |
| `--primary-*`, `--primary-foreground` | `background/primary/*`, `text/primary/default` |
| `--brand`, `-hover`, `-foreground` | `background/brand/*`, `text/brand/default` |
| `--brand-secondary`, `-hover`, `-foreground` | `background/brand-secondary/*`, `text/brand-secondary/default` |
| `--destructive-*`, `--destructive-foreground-*` | `background/destructive/*`, `text/destructive/*` |
| `--link-*`, `--danger-link-*` | `text/link/*`, `text/danger link/*` |
| `--outline-border-*` | `border/outline/*` |
| `--success`, `-hover`, `-foreground`, `-border` (igual warning, info y danger) | `background/success/*`, `text/success/default`, `border/success/default` |
| `--field-*` | `background/form/*`, `border/form/*`, `text/form/placeholder`, `text/form/helper/*` |
| `--border`, `--input`, `--ring` | `border/default/default`, `border/form/default`, `border/focus` |
| `--overlay` | `overlay/default` |

- Dos tonos de texto: el contenido va en `text/default/text-01`; lo secundario (descripciones, celdas, ayudas, atajos, títulos de grupo, Kbd), en `text-04`.
- `danger` es el estado de error (Alert, Banner, Tag, Timeline, Bubble, Toast); `destructive`, la acción que elimina (Button y menús).
- Un solo desactivado para todo: `disabled` y `disabled-foreground`, con `border` si hay borde.
- Campos: texto en `foreground`, foco en `ring`, borde de estado en `danger-border`, `success-border` o `warning-border`, ayuda de error en `foreground-danger` y solo lectura en `muted`.
- Paneles flotantes (menús, listas, Popover, Command, Dialog, Sheet, Drawer y Toast): `background/default/floating`. Card, Alert y la barra de Menubar van en `layer-01`.
- Placeholder: `text/form/placeholder`; en campos de solo lectura, `text/default/text-04`.
- Iconos: el color del texto al que acompañan; dentro de un campo, `text/default/text-04`. No hay tokens propios de icono.
- En Dev Mode, cada variable de color muestra su nombre de `globals.css`. Solo `shadow/color-*` no tiene equivalente: se usa desde los estilos de sombra.
- Cuándo usar `primary`, `accent`, `brand` y `link`: [Color en design.md](../design.md#colors).

## Marca y estados (24/12/2026)

| Uso | Claro | Oscuro |
|---|---|---|
| `brand` default, hover | manteca/500, 600 | igual |
| `brand-secondary` default, hover | blue-brand/500, 600 | igual |
| `link` default, hover, pressed | blue-brand/500, 600, 700 | blue-brand/400, 300, 200 |
| `border/focus` | blue-brand/500 | blue-brand/400 |
| `info` fondo, hover, texto, borde | blue-brand/50, 100, 700, 500 | blue-brand/900, 800, 100, 400 |
| `warning` fondo, hover, texto, borde | amber/50, 200, 700, 600 | amber/900, 800, 100, 300 |
| `danger` fondo, hover, texto, borde | red/50, 100, 700, 600 | red/950, 900, 100, 400 |
| `destructive` fondo, hover, pressed | red/50, 200, 300 | red/800, 900, 950 |
| `disabled` fondo, texto | neutral/100, 400 | neutral/800, 500 |
| Ayuda de un campo en aviso | amber/700 | amber/300 |

El aviso usa `amber` para no confundirse con la marca. La escala `blue` queda para `syntax/function`.

## Medidas

- **Espaciado** (`space/*`), texto, sombras y blur: escala por defecto de Tailwind.
- **Radios** (`border/radius/*`): none 0, xs 2, sm 4, md 6, lg 8, xl 12, 2xl 16, 3xl 24, 4xl 32, full. `--radius` es `lg`.
- **Borde** (`border/width/*`): none, 1, 2, 4, 6, 8.
- **Breakpoints** (px): 2xs 360, xs 480, sm 640, md 768, lg 1024, xl 1280, 2xl 1536, 4xl 1920.
- **Contenedores** (`containers/*`): escala de Tailwind más `8xl` (84rem) y `9xl` (90rem).

## Animación

En la colección `tokens`. Figma no permite enlazarlos a los prototipos: se aplican en código y se anotan en la documentación.

| Token | Valor | Clase |
| --- | --- | --- |
| `motion/duration/fast` | 150 ms | `duration-fast` |
| `motion/duration/base` | 200 ms | `duration-base` |
| `motion/duration/slow` | 300 ms | `duration-slow` |
| `motion/easing/standard` | cubic-bezier(0.4, 0, 0.2, 1) | `ease-standard` |
| `motion/easing/enter` | cubic-bezier(0, 0, 0.2, 1) | `ease-enter` |
| `motion/easing/exit` | cubic-bezier(0.4, 0, 1, 1) | `ease-exit` |

- Popover, Tooltip, Dropdown Menu y Select: `fast`. Select no anima la salida (Radix lo desmonta).
- Dialog y Alert Dialog: `base`. Toast: entra con `slow`, sale con `base`.
- Drawer: `slow`.
- Con movimiento reducido no hay animación.
- Solo en código: `--animate-progress-indeterminate`, la barra indeterminada de Progress. Se detiene con movimiento reducido.

## Estilos

- **Sombras:** `shadow/2xs…2xl` y `text-shadow/2xs…lg`.
- **Blur:** `background-blur/xs…3xl` y `layer-blur/xs…3xl`.
- **Grids:** `grid/4-columns` (gutter 16), `grid/8-columns` y `grid/12-columns` (gutter 32).

## Gráficos (22 y 23/12/2026)

Series en este orden. Alias de primitivos; `violet/600`, `violet/700` y `pink/600` son primitivos nuevos, porque el único tono libre que quedaba era el de error.

| Variable | CSS | Claro | Oscuro |
|---|---|---|---|
| `chart/1` | `--chart-1` | blue-brand/500 | blue-brand/400 |
| `chart/2` | `--chart-2` | manteca/500 | manteca/600 |
| `chart/3` | `--chart-3` | green/800 | green/600 |
| `chart/4` | `--chart-4` | violet/700 | violet/600 |
| `chart/5` | `--chart-5` | pink/600 | pink/600 |

## Sintaxis de código (23/12/2026)

| Variable | CSS | Claro | Oscuro |
|---|---|---|---|
| `syntax/keyword` | `--syntax-keyword` | red/700 | red/300 |
| `syntax/string` | `--syntax-string` | green/800 | green/300 |
| `syntax/number` | `--syntax-number` | orange/800 | orange/300 |
| `syntax/function` | `--syntax-function` | blue/700 | blue/300 |
