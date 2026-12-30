# Cabecera con portada de búsqueda

[Figma](https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2373-13198) · [Código](../../code/manteca-ui/src/templates/header-hero-search.tsx) · [Plan](../../inventario/plantillas.md)

Para un centro de ayuda o una documentación. Cabecera con portada.

## Piezas

App Header, Search Field y Button.

## Layout

Título y buscador sobre `layer-02`, y debajo cuatro temas separados por filetes: una, dos o cuatro columnas según el ancho. Es un cartel: título `text-4xl`, `6xl` desde 768 y `7xl` desde 1024, punto de marca sobre la categoría y ninguna superficie en `brand`. Sigue [layout.md](../layout.md).

## Comportamiento y accesibilidad

El buscador es el foco de la vista; «Contactar» es `secondary`. Cada tema es un enlace con foco visible.

## Instalar

```sh
npx shadcn@latest add fjmarquezruiz/manteca-colora-ds/header-hero-search
```

Los datos son de ejemplo: cámbialos por los tuyos.
