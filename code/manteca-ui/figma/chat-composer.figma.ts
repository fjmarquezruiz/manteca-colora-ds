// url=https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2176-2815
// source=src/components/ui/chat-composer.tsx
// component=ChatComposer
// Generado por scripts/code-connect.mjs: no editar.
import figma from "figma"

const instance = figma.selectedInstance
const vSize = instance.getEnum("size", {"sm":"sm","md":"md"})

export default {
  id: "chat-composer",
  example: figma.code`<ChatComposer size="${vSize}" onSend={(text) => console.log(text)} />`,
  imports: ["import { ChatComposer } from \"@/components/ui/chat-composer\""],
  metadata: { nestable: true },
}
