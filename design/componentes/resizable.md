# Resizable

[Figma](https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2100-59) · [Código](../../code/manteca-ui/src/components/ui/resizable.tsx) · shadcn: Resizable (react-resizable-panels)

Paneles ajustables (lista y detalle, editor y consola). Define mínimos.

## Variantes (8)

| Propiedad | Valores |
| --- | --- |
| orientation | horizontal, vertical |
| state | default, hover, active, focus |

## Uso

- Para que la persona reparta el espacio entre paneles.
- No lo uses en móvil: apila los paneles.

## Sí y no

| Sí | No |
| --- | --- |
| Define el mínimo de cada panel. | No la uses en móvil. |
| Deja claro el separador. | No ocultes un panel sin poder recuperarlo. |

## Anatomía

| Elemento | Obligatorio | Qué es |
| --- | --- | --- |
| Grupo | Sí | `ResizablePanelGroup`. |
| Paneles | Sí | `ResizablePanel`. |
| Separador | Sí | `ResizableHandle`. |

## Ejemplo

```tsx
import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from "@/components/ui/resizable"

<ResizablePanelGroup orientation="horizontal">
  <ResizablePanel defaultSize="30%">Lista</ResizablePanel>
  <ResizableHandle withHandle aria-label="Cambiar el ancho de la lista" />
  <ResizablePanel>Detalle</ResizablePanel>
</ResizablePanelGroup>
```

## Comportamiento y accesibilidad

- Separador enfocable, flechas, Inicio y Fin. Necesita `aria-label`.
- Zona de agarre de 24 px; línea de 1 px.

## Tokens

`border`, `field-border-hover`, `field-border-pressed`, `ring`. Sin tokens nuevos.
