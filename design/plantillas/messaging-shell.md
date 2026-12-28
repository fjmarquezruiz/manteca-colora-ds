# Mensajería

[Figma](https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2367-4076) · [Código](../../code/manteca-ui/src/templates/messaging-shell.tsx) · [Plan](../../inventario/plantillas.md)

Canales y personas, conversación e hilo de respuestas.

## Piezas

Sidebar, Message, Bubble, Avatar, Message Scroller, Chat Composer, Sheet, Empty, Badge y User Menu.

## Layout

Tres columnas desde 1280 px. Por debajo, el hilo se abre en un Sheet y, en móvil, los canales en un panel. Sigue [layout.md](../layout.md).

## Comportamiento y accesibilidad

Ctrl o Cmd + B pliega la barra. Los no leídos van en el nombre del canal y la presencia de una persona, en texto: nunca solo en color.

## Instalar

```sh
npx shadcn@latest add fjmarquezruiz/manteca-colora-ds/messaging-shell
```

Los datos son de ejemplo: cámbialos por los tuyos.
