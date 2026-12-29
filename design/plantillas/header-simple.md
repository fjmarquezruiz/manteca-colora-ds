# Cabecera simple

[Figma](https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2373-12545) · [Código](../../code/manteca-ui/src/templates/header-simple.tsx) · [Plan](../../inventario/plantillas.md)

Marca, tres enlaces y las acciones de cuenta. Cabecera sin portada.

## Piezas

App Header y Button.

## Layout

App Header a todo el ancho, con la marca y las acciones alineadas al contenido (1152 px). Sigue [layout.md](../layout.md).

## Comportamiento y accesibilidad

Una sola acción principal: «Crear cuenta». Por debajo de 1024 px los enlaces pasan a un menú lateral.

## Opción: con aviso

Un `Banner` que se puede cerrar, encima de App Header. Para paneles en la navegación, da `items` a una entrada de `navigation`. [Ejemplo completo](https://github.com/fjmarquezruiz/manteca-colora-ds/blob/2ada4f4f47dd4a1a767954362f6450fadbc94a7f/code/manteca-ui/src/templates/header-banner.tsx).

```tsx
import { Banner, bannerActionClass } from "@/components/ui/banner"

<Banner size="sm" onDismiss={() => {}} action={<a href="#envios" className={bannerActionClass}>Ver cómo funciona</a>}>
  Ya puedes imprimir las etiquetas de envío desde el pedido.
</Banner>
```

## Instalar

```sh
npx shadcn@latest add fjmarquezruiz/manteca-colora-ds/header-simple
```

Los datos son de ejemplo: cámbialos por los tuyos.
