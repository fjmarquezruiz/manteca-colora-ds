// url=https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2096-40
// source=src/components/ui/carousel.tsx
// component=Carousel
// Generado por scripts/code-connect.mjs: no editar.
import figma from "figma"

const instance = figma.selectedInstance
const vIndicator = instance.getEnum("indicator", {"counter":"counter","bullets":"bullets"})

export default {
  id: "carousel",
  example: figma.code`<Carousel indicator="${vIndicator}" aria-label="Fotos del producto">
  <img src="/1.jpg" alt="Vista frontal" />
  <img src="/2.jpg" alt="Vista lateral" />
</Carousel>`,
  imports: ["import { Carousel } from \"@/components/ui/carousel\""],
  metadata: { nestable: true },
}
