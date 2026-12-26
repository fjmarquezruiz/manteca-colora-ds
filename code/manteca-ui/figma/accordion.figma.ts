// url=https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2030-1152
// source=src/components/ui/accordion.tsx
// component=Accordion
// Generado por scripts/code-connect.mjs: no editar.
import figma from "figma"

const instance = figma.selectedInstance
const vVariant = instance.getEnum("type", {"default":"default","outline":"outline"})
const vSize = instance.getEnum("size", {"sm":"sm","md":"md","lg":"lg"})

export default {
  id: "accordion",
  example: figma.code`<Accordion size="${vSize}" variant="${vVariant}" type="single" collapsible>
  <AccordionItem value="envio">
    <AccordionTrigger>Envío</AccordionTrigger>
    <AccordionContent>Llega en 2 o 3 días.</AccordionContent>
  </AccordionItem>
</Accordion>`,
  imports: ["import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from \"@/components/ui/accordion\""],
  metadata: { nestable: true },
}
