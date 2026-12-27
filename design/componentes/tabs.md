# Tabs

[Figma](https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2052-525) · [Código](../../code/manteca-ui/src/components/ui/tabs.tsx) · shadcn: Tabs

Cambia entre vistas del mismo contexto.

## Variantes (4 (+20 de Tabs Trigger))

| Propiedad | Valores |
| --- | --- |
| type (`variant`) | default, line |
| size | sm 32, md 40 px |
| state (trigger) | default, hover, focus, active, disabled |

Texto de las pestañas: 12 px en `sm`, 14 en `md`.

## Uso

- Para alternar vistas del mismo nivel sin cambiar de página.
- Para pasos en orden, [Stepper](stepper.md).

## Sí y no

| Sí | No |
| --- | --- |
| Usa nombres cortos. | No las uses para pasos en orden. |
| Mantén el mismo nivel de contenido. | No anides pestañas. |

## Anatomía

| Elemento | Función |
| --- | --- |
| Lista | `TabsList`. |
| Pestaña | `TabsTrigger`. |
| Panel | `TabsContent`. |

## Ejemplo

```tsx
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

<Tabs defaultValue="general">
  <TabsList aria-label="Ajustes">
    <TabsTrigger value="general">General</TabsTrigger>
    <TabsTrigger value="equipo">Equipo</TabsTrigger>
  </TabsList>
  <TabsContent value="general">Nombre e idioma.</TabsContent>
  <TabsContent value="equipo">Personas y roles.</TabsContent>
</Tabs>
```

## Comportamiento y accesibilidad

`variant` y `size` se definen en la raíz. Flechas para cambiar. La pestaña reserva el ancho del peso medium y no se mueve al activarse (solo el texto directo, no el que va dentro de otro elemento).

## Tokens

`background/default/layer-03`, `text/default/*`, `shadow/xs`.
