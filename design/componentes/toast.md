# Toast

[Figma](https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2052-1404) · [Código](../../code/manteca-ui/src/components/ui/toast.tsx) · shadcn: Toast

Aviso temporal.

## Variantes (5)

| Propiedad | Valores |
| --- | --- |
| type (`variant`) | default, info, success, warning, danger |

## Uso

- Confirmación breve de algo que acaba de pasar.
- Si la persona debe actuar o no puede perderlo, [Alert](alert.md) o [Dialog](dialog.md).

## Sí y no

| Sí | No |
| --- | --- |
| Confirma en una frase. | No pongas nada que no se pueda perder. |
| Ofrece una sola acción. | No apiles varios a la vez. |

## Anatomía

| Elemento | Obligatorio | Qué es |
| --- | --- | --- |
| Icono | No | Tipo. |
| Título | Sí | Qué ha pasado. |
| Descripción | No | Detalle. |
| Acción | No | Deshacer u otra. |
| Cerrar | Sí | IconButton. |

## Ejemplo

Pon `<Toaster />` una vez, en la raíz, y llama a `toast()` desde cualquier parte:

```tsx
import { toast } from "@/components/ui/toast"

toast.success("Cambios guardados", { description: "Tu perfil está actualizado." })

const id = toast.info("Subiendo…", { duration: Infinity })
toast.success("Informe subido", { id }) // actualiza el mismo aviso
toast.dismiss(id)                       // sin id, cierra todos
```

- Tipos: `toast()`, `.info`, `.success`, `.warning`, `.danger`.
- Se ven tres a la vez; los demás esperan su turno.
- `Toast`, `ToastProvider` y `ToastViewport` siguen disponibles para montarlo a mano.

## Comportamiento y accesibilidad

Radix Toast (`ToastProvider`, `ToastViewport`). 5 s; con acción o danger no desaparece solo.

Icono y cerrar se alinean con la línea del título. Cerrar (32 px) sobresale 6 px por arriba y por abajo: en Figma va en una capa de 20 px (`space/5`), en código con `-my-1.5`.

La acción va debajo del texto, a 12 px (`space/0,5` + `space/2,5`).

F8 lleva a la zona de avisos, que muestra anillo de foco.

Con movimiento reducido no hay animación de entrada ni de salida.

## Tokens

`background/default/floating`, `shadow/lg`; icono con `icon/info`, `success`, `warning` y `danger/default` (default, `icon/default/icon-01`). En código, el icono usa `text-*`, con el mismo valor: `icon/*` no tiene variable CSS.
