import { Checkbox } from "@/components/ui/checkbox"
import { ChoiceCard, ChoiceCardContent, ChoiceCardDescription, ChoiceCardTitle } from "@/components/ui/choice-card"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Example } from "@/docs/example"
import { Playground } from "@/docs/playground"

const plans = [
  ["personal", "Personal", "Un proyecto, gratis."],
  ["equipo", "Equipo", "Hasta diez personas."],
  ["empresa", "Empresa", "Sin límite de personas."],
] as const

const extras = [
  ["copias", "Copias de seguridad", "Diarias, durante 30 días."],
  ["soporte", "Soporte prioritario", "Respuesta en menos de 4 horas."],
] as const

function Examples() {
  return (
    <>
      <Example title="Elegir una">
        <RadioGroup className="w-full max-w-sm" aria-label="Plan" defaultValue="equipo">
          {plans.map(([value, title, description]) => (
            <ChoiceCard key={value}>
              <RadioGroupItem value={value} disabled={value === "empresa"} />
              <ChoiceCardContent><ChoiceCardTitle>{title}</ChoiceCardTitle><ChoiceCardDescription>{description}</ChoiceCardDescription></ChoiceCardContent>
            </ChoiceCard>
          ))}
        </RadioGroup>
      </Example>
      <Example title="Elegir varias, tamaño sm">
        <div role="group" aria-label="Extras" className="grid w-full max-w-sm gap-2">
          {extras.map(([value, title, description]) => (
            <ChoiceCard key={value} size="sm">
              <Checkbox size="sm" defaultChecked={value === "copias"} />
              <ChoiceCardContent><ChoiceCardTitle>{title}</ChoiceCardTitle><ChoiceCardDescription>{description}</ChoiceCardDescription></ChoiceCardContent>
            </ChoiceCard>
          ))}
        </div>
      </Example>
      <Example title="Con error">
        <RadioGroup className="w-full max-w-sm" aria-label="Forma de pago" aria-invalid>
          <ChoiceCard>
            <RadioGroupItem value="tarjeta" />
            <ChoiceCardContent><ChoiceCardTitle>Tarjeta</ChoiceCardTitle><ChoiceCardDescription>Elige una forma de pago.</ChoiceCardDescription></ChoiceCardContent>
          </ChoiceCard>
        </RadioGroup>
      </Example>
    </>
  )
}

export default function Demo() {
  return (
    <>
      <Playground
        name="ChoiceCard"
        controls={{ size: { options: ["sm", "md"], value: "md" }, description: true, disabled: false }}
        slots={["description", "disabled"]}
        code={({ description, disabled }, props) =>
          `<RadioGroup aria-label="Plan" defaultValue="equipo">\n  <ChoiceCard${props}>\n    <RadioGroupItem value="equipo"${disabled ? " disabled" : ""} />\n    <ChoiceCardContent>\n      <ChoiceCardTitle>Equipo</ChoiceCardTitle>${description ? "\n      <ChoiceCardDescription>Hasta diez personas.</ChoiceCardDescription>" : ""}\n    </ChoiceCardContent>\n  </ChoiceCard>\n</RadioGroup>`
        }
        render={({ description, disabled, ...args }) => (
          <RadioGroup aria-label="Plan" defaultValue="equipo" className="w-full max-w-sm" size={args.size as "sm" | "md"}>
            {plans.slice(0, 2).map(([value, title, text]) => (
              <ChoiceCard key={value} {...args}>
                <RadioGroupItem value={value} disabled={!!disabled} />
                <ChoiceCardContent><ChoiceCardTitle>{title}</ChoiceCardTitle>{description && <ChoiceCardDescription>{text}</ChoiceCardDescription>}</ChoiceCardContent>
              </ChoiceCard>
            ))}
          </RadioGroup>
        )}
      />
      <Examples />
    </>
  )
}
