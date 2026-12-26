# Tree View

[Figma](https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2135-9499) · [Código](../../code/manteca-ui/src/components/ui/tree-view.tsx) · shadcn: no tiene

Jerarquía desplegable con selección única. Recibe `nodes` `{id, label, icon, children}`. Sin casillas ni carga diferida. Para navegación de aplicación, Sidebar.

## Variantes (12 +36 de Tree Item y 15 de Tree Branch)

| Componente | Propiedad | Valores |
| --- | --- | --- |
| Tree View (12) | size | sm, md, lg |
| | showLines (`lines`) | false, true |
| | showIcons (`icons`) | true, false |
| Tree Item (36) | size | sm, md, lg |
| | type | closed, open, leaf |
| | state | default, hover, focus, selected |
| Tree Branch (15) | size | sm, md, lg |
| | type | line, tee, elbow, tee-leaf, elbow-leaf |

Tree Branch es una pieza de Tree View.

## Uso

- Para jerarquías, como carpetas y archivos.
- Con un solo nivel, una lista de [Item](item.md).

## Sí y no

| Sí | No |
| --- | --- |
| Usa nombres cortos. | No la uses para un solo nivel. |
| Muestra ramas si hay varios niveles. | No la uses como navegación principal. |

## Anatomía

| Elemento | Función |
| --- | --- |
| Chevron | Indica si está plegado o desplegado. |
| Icono | Opcional: propiedad showIcons de Tree View (showIcon en cada Tree Item). Carpetas y archivos en icon-04: se distinguen por la forma, y el azul queda para los enlaces. |
| Nombre | Texto del nodo. |
| Sangría | 24 px por nivel. |
| Ramas | Opcional. Conectan cada elemento con su carpeta (componente Tree Branch). |

## Ejemplo

```tsx
import { TreeView } from "@/components/ui/tree-view"

<TreeView aria-label="Archivos" nodes={[{ id: "src", label: "src", children: [{ id: "app", label: "App.tsx" }] }]} />
```

## Comportamiento y accesibilidad

- Patrón ARIA tree: una parada de Tab; flechas, Inicio, Fin, Enter y Espacio.
- `aria-expanded`, `aria-selected`, `aria-level`. Necesita `aria-label`.
- Filas de 28 (sm), 32 (md) y 40 px (lg). `lg` usa texto `base`.

## Iconos

Opcionales: se muestran por defecto. En código `icons={false}`; en Figma, la propiedad `showIcons` de Tree View (o `showIcon` en un Tree Item suelto).

- Carpetas: `folder-filled` y `folder-open-filled` en `muted-foreground` (`icon/default/icon-04`), como los archivos: la forma las distingue y el azul queda para los enlaces.
- Archivos: `file` por defecto, o el de su tipo (`braces`, `markdown`, `file-text`) con `icon`, en `muted-foreground` (`icon/default/icon-04`).
- Sangría: 24 px por nivel.

## Ramas

Con `lines`, unas líneas de 1 px, con el último codo redondeado (radio `md`), unen cada carpeta con su contenido; el primer nivel no lleva. Las filas van sin separación, con y sin ramas, para que la línea sea continua y la altura no cambie. Son decorativas (`aria-hidden`): la jerarquía ya la da `aria-level`.

## Tokens

`ghost-foreground`, `accent`, `ring`, `muted-foreground` e `input` (ramas; `border` no se ve sobre `accent` en oscuro). Sin tokens nuevos.
