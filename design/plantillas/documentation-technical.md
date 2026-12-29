# Documentación técnica

[Figma](https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2369-14568) · [Código](../../code/manteca-ui/src/templates/documentation-technical.tsx) · [Plan](../../inventario/plantillas.md)

Guía paso a paso de una API, con código, un aviso y una respuesta larga.

## Piezas

Code Block, Alert, Scroll Area, Link y el índice «En esta página».

## Layout

Artículo en una columna con el índice «En esta página» a un lado. Sigue [layout.md](../layout.md).

## Comportamiento y accesibilidad

La respuesta larga se desplaza con el teclado. El índice marca el apartado actual.

## Opción: ficha de componente

Para documentar un componente: pestañas «Muestra» y «Código» arriba, y después Uso, Buenas prácticas, Variantes y Accesibilidad. [Ejemplo completo](https://github.com/fjmarquezruiz/manteca-colora-ds/blob/2ada4f4f47dd4a1a767954362f6450fadbc94a7f/code/manteca-ui/src/templates/documentation-design.tsx).

```tsx
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

<Tabs defaultValue="muestra" variant="line" size="sm">
  <TabsList aria-label="Ejemplo">
    <TabsTrigger value="muestra">Muestra</TabsTrigger>
    <TabsTrigger value="codigo">Código</TabsTrigger>
  </TabsList>
  <TabsContent value="muestra">El componente.</TabsContent>
  <TabsContent value="codigo">Su código.</TabsContent>
</Tabs>
```

## Instalar

```sh
npx shadcn@latest add fjmarquezruiz/manteca-colora-ds/documentation-technical
```

Los datos son de ejemplo: cámbialos por los tuyos.
