// url=https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2289-665
// source=src/components/ui/choice-card.tsx
// component=ChoiceCard
// Generado por scripts/code-connect.mjs: no editar.
import figma from "figma"

const instance = figma.selectedInstance
const vSize = instance.getEnum("size", {"sm":"sm","md":"md"})

export default {
  id: "choice-card",
  example: figma.code`<RadioGroup aria-label="Plan" defaultValue="equipo">
  <ChoiceCard size="${vSize}">
    <RadioGroupItem value="equipo" />
    <ChoiceCardContent>
      <ChoiceCardTitle>Equipo</ChoiceCardTitle>
      <ChoiceCardDescription>Hasta diez personas.</ChoiceCardDescription>
    </ChoiceCardContent>
  </ChoiceCard>
</RadioGroup>`,
  imports: ["import { ChoiceCard, ChoiceCardContent, ChoiceCardDescription, ChoiceCardTitle } from \"@/components/ui/choice-card\"","import { RadioGroup, RadioGroupItem } from \"@/components/ui/radio-group\""],
  metadata: { nestable: true },
}
