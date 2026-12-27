import { Field, FieldDescription, FieldMessage } from "@/components/ui/field"
import { Label } from "@/components/ui/label"
import { PasswordInput } from "@/components/ui/password-input"
import { Playground } from "@/docs/playground"

function Examples() {
  return (
    <div className="grid w-full max-w-3xl grid-cols-1 items-start gap-6 md:grid-cols-2">
      {(["sm", "md", "lg"] as const).map((size) => (
        <PasswordInput key={size} size={size} aria-label={`Contraseña ${size}`} defaultValue="manteca" autoComplete="off" />
      ))}
      <PasswordInput disabled aria-label="Desactivada" defaultValue="manteca" autoComplete="off" />
      <Field>
        <Label>Contraseña nueva</Label>
        <FieldDescription>Al menos 8 caracteres.</FieldDescription>
        <PasswordInput autoComplete="new-password" />
      </Field>
      <Field status="error">
        <Label>Contraseña actual</Label>
        <PasswordInput defaultValue="mante" autoComplete="off" />
        <FieldMessage>La contraseña no es correcta.</FieldMessage>
      </Field>
    </div>
  )
}

export default function Demo() {
  return (
    <>
      <Playground
        name="PasswordInput"
        controls={{ size: { options: ["sm", "md", "lg"], value: "md" }, status: { options: ["default", "error", "success", "warning"], value: "default" }, disabled: false, placeholder: "" }}
        fixed='autoComplete="current-password"'
        render={(args) => <PasswordInput className="max-w-sm" aria-label="Contraseña de ejemplo" autoComplete="off" {...args} />}
      />
      <Examples />
    </>
  )
}
