// url=https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2094-330
// source=src/components/ui/hover-card.tsx
// component=HoverCard
// Generado por scripts/code-connect.mjs: no editar.
import figma from "figma"

const instance = figma.selectedInstance
const vSize = instance.getEnum("size", {"sm":"sm","md":"md"})

export default {
  id: "hover-card",
  example: figma.code`<HoverCard>
  <HoverCardTrigger asChild><Link href="/ana">Ana Ruiz</Link></HoverCardTrigger>
  <HoverCardContent size="${vSize}">Diseñadora de producto.</HoverCardContent>
</HoverCard>`,
  imports: ["import { HoverCard, HoverCardContent, HoverCardTrigger } from \"@/components/ui/hover-card\"","import { Link } from \"@/components/ui/link\""],
  metadata: { nestable: true },
}
