# Pie sencillo

[Figma](https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2373-11662) · [Código](../../code/manteca-ui/src/templates/footer-simple.tsx) · [Plan](../../inventario/plantillas.md)

Marca, enlaces, aviso legal y redes en dos filas. Para productos con pocas páginas.

## Piezas

Link e IconButton.

## Layout

Dos filas en 1152 px como máximo; si no caben, se apilan. Sigue [layout.md](../layout.md).

## Comportamiento y accesibilidad

Los enlaces van en un `nav` con nombre y los botones de redes llevan el nombre de la red.

## Opción: con llamada a la acción

Un bloque sobre `layer-02` antes de los enlaces, con una sola acción principal. [Ejemplo completo](https://github.com/fjmarquezruiz/manteca-colora-ds/blob/2ada4f4f47dd4a1a767954362f6450fadbc94a7f/code/manteca-ui/src/templates/footer-cta.tsx).

```tsx
import { Button } from "@/components/ui/button"

<section aria-labelledby="empieza" className="bg-layer-02">
  <div className="mx-auto flex w-full max-w-6xl flex-col items-center gap-6 p-4 py-12 text-center md:px-8">
    <h2 id="empieza" className="text-2xl font-bold text-balance">Abre tu tienda esta tarde</h2>
    <Button>Crear mi tienda</Button>
  </div>
</section>
```

## Instalar

```sh
npx shadcn@latest add fjmarquezruiz/manteca-colora-ds/footer-simple
```

Los datos son de ejemplo: cámbialos por los tuyos. Los enlaces, grupos y redes compartidos están en `page-parts`.
