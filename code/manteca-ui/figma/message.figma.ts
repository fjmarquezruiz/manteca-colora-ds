// url=https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2104-25
// source=src/components/ui/message.tsx
// component=Message
// Generado por scripts/code-connect.mjs: no editar.
import figma from "figma"

const instance = figma.selectedInstance
const vAlign = instance.getEnum("align", {"start":"start","end":"end"})

export default {
  id: "message",
  example: figma.code`<Message align="${vAlign}">
  <MessageContent>
    <MessageHeader>Ana</MessageHeader>
    <Bubble><BubbleContent>¿Lo revisamos?</BubbleContent></Bubble>
  </MessageContent>
</Message>`,
  imports: ["import { Bubble, BubbleContent } from \"@/components/ui/bubble\"","import { Message, MessageContent, MessageHeader } from \"@/components/ui/message\""],
  metadata: { nestable: true },
}
