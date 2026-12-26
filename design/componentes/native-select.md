# Native Select

[Figma](https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2092-645) · [Código](../../code/manteca-ui/src/components/ui/native-select.tsx) · shadcn: [Native Select](https://ui.shadcn.com/docs/components/native-select)

`<select>` del sistema. Para formularios sencillos y móvil. Con iconos o búsqueda, usa Select o Combobox.

## Variantes (30)

| Propiedad | Valores |
| --- | --- |
| size | sm, md, lg |
| filled | false, true |
| state | default, hover, focus, error, disabled |

Margen lateral, también del icono: 12 px; 16 px en `lg`.

## Uso

- Lista nativa del sistema: la mejor opción en móvil y formularios sencillos.
- Si las opciones necesitan icono o estilo propio, [Select](select.md).

## Sí y no

| Sí | No |
| --- | --- |
| Úsalo en móvil y formularios sencillos. | No intentes estilar la lista. |
| Ordena las opciones con lógica. | No lo uses con dos opciones. |

## Anatomía

| Elemento | Obligatorio | Qué es |
| --- | --- | --- |
| Campo | Sí | Valor elegido. |
| Chevron | Sí | Indica lista. |
| Lista | Sí | La del sistema. |

## Ejemplo

```tsx
import { NativeSelect } from "@/components/ui/native-select"

<NativeSelect aria-label="Idioma">
  <option value="es">Español</option>
  <option value="en">Inglés</option>
</NativeSelect>
```

## Comportamiento y accesibilidad

- Teclado y lector nativos. Etiqueta con `htmlFor` o `aria-label`.
- `status="error"` añade `aria-invalid`.
- El placeholder es una opción con `value=""`.
- La lista la pinta el sistema y no se puede estilar.

## Tokens

Los de campo (`field-*`). Sin tokens nuevos.
