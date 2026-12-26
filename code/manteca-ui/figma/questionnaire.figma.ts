// url=https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2108-115
// source=src/components/ui/questionnaire.tsx
// component=Questionnaire
// Generado por scripts/code-connect.mjs: no editar.
import figma from "figma"


export default {
  id: "questionnaire",
  example: figma.code`<Questionnaire
  questions={[{ name: "uso", prompt: "¿Para qué lo usarás?", choices: [{ value: "web", label: "Web" }] }]}
  onSubmit={(answers) => console.log(answers)}
/>`,
  imports: ["import { Questionnaire } from \"@/components/ui/questionnaire\""],
  metadata: { nestable: true },
}
