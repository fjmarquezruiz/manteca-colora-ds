# Chat de IA

[Figma](https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2367-3608) · [Código](../../code/manteca-ui/src/templates/ai-chat.tsx) · [Plan](../../inventario/plantillas.md)

Conversación con un asistente y el documento que genera, lado a lado.

## Piezas

Message, Bubble, Message Scroller, Chat Composer, Code Block, Item, Resizable, Sheet, Marker y Toast.

## Layout

En escritorio, dos paneles redimensionables. Por debajo de 1024 px el documento se abre en un Sheet. Sigue [layout.md](../layout.md).

## Comportamiento y accesibilidad

Intro envía y Mayús + Intro salta de línea. El tirador del panel se mueve con las flechas. La respuesta en curso se anuncia y se puede detener.

## Instalar

```sh
npx shadcn@latest add fjmarquezruiz/manteca-colora-ds/ai-chat
```

Los datos son de ejemplo: cámbialos por los tuyos.
