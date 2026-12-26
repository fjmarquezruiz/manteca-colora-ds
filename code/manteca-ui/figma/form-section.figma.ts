// url=https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2176-1809
// source=src/components/ui/form-section.tsx
// component=FormSection
// Generado por scripts/code-connect.mjs: no editar.
import figma from "figma"

const instance = figma.selectedInstance
const vLayout = instance.getEnum("layout", {"stacked":"stacked","aside":"aside"})

export default {
  id: "form-section",
  example: figma.code`<FormSection layout="${vLayout}" title="Datos de contacto">
  <Field>
    <Label>Correo</Label>
    <Input type="email" />
  </Field>
</FormSection>`,
  imports: ["import { Field } from \"@/components/ui/field\"","import { FormSection } from \"@/components/ui/form-section\"","import { Input } from \"@/components/ui/input\"","import { Label } from \"@/components/ui/label\""],
  metadata: { nestable: true },
}
