// url=https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2176-7580
// source=src/components/ui/notification-center.tsx
// component=NotificationCenter
// Generado por scripts/code-connect.mjs: no editar.
import figma from "figma"


export default {
  id: "notification-center",
  example: figma.code`<NotificationCenter
  notifications={[{ id: "1", title: "Informe listo", time: "Hace 5 min", unread: true }]}
  onSelect={() => {}}
  onReadAll={() => {}}
/>`,
  imports: ["import { NotificationCenter } from \"@/components/ui/notification-center\""],
  metadata: { nestable: true },
}
