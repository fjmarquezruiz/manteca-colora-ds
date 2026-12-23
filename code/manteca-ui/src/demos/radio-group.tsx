import { Field } from "@/components/ui/field"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"

export default function Demo() {
  return (
    <div className="flex flex-wrap gap-12">
      {(["sm", "md"] as const).map((size) => (
        <RadioGroup key={size} defaultValue="casa" aria-label={`Entrega ${size}`}>
          <Label><RadioGroupItem size={size} value="casa" />A domicilio</Label>
          <Label><RadioGroupItem size={size} value="tienda" />En tienda</Label>
        </RadioGroup>
      ))}
      <RadioGroup aria-label="Entrega con error" aria-invalid>
        <Label><RadioGroupItem value="casa" />A domicilio</Label>
        <Label><RadioGroupItem value="tienda" />En tienda</Label>
      </RadioGroup>
      <Field disabled>
        <RadioGroup defaultValue="casa" aria-label="Entrega desactivada" className="[&_label]:text-field-foreground-disabled">
          <Label><RadioGroupItem value="casa" />A domicilio</Label>
          <Label><RadioGroupItem value="tienda" />En tienda</Label>
        </RadioGroup>
      </Field>
    </div>
  )
}
