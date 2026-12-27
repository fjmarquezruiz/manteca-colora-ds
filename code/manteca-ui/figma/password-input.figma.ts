// url=https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2343-4382
// source=src/components/ui/password-input.tsx
// component=PasswordInput
// Generado por scripts/code-connect.mjs: no editar.
import figma from "figma"

const instance = figma.selectedInstance
const vSize = instance.getEnum("size", {"sm":"sm","md":"md","lg":"lg"})

export default {
  id: "password-input",
  example: figma.code`<Field>
  <Label>Contraseña nueva</Label>
  <FieldDescription>Al menos 8 caracteres.</FieldDescription>
  <PasswordInput size="${vSize}" autoComplete="new-password" />
</Field>`,
  imports: ["import { Field, FieldDescription } from \"@/components/ui/field\"","import { Label } from \"@/components/ui/label\"","import { PasswordInput } from \"@/components/ui/password-input\""],
  metadata: { nestable: true },
}
