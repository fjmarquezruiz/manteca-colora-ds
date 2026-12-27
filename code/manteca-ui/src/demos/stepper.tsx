import * as React from "react"
import { Stepper } from "@/components/ui/stepper"
import { Playground } from "@/docs/playground"

const steps = [
  { label: "Cuenta", description: "Tus datos" },
  { label: "Envío", description: "Dirección de entrega" },
  { label: "Pago", description: "Tarjeta o Bizum" },
  { label: "Resumen", description: "Confirma el pedido" },
]

function Examples() {
  const [current, setCurrent] = React.useState(2)
  return (
    <div className="flex w-full max-w-3xl flex-col gap-8">
      <Stepper aria-label="Pedido" steps={steps} current={current} onStepClick={setCurrent} />
      <Stepper aria-label="Pedido con error" steps={steps.map((s, i) => (i === 2 ? { ...s, description: "Revisa la tarjeta", error: true } : s))} current={2} />
      <Stepper aria-label="Pedido compacto" size="sm" steps={steps} current={2} />
      <Stepper aria-label="Pedido simple" size="sm" steps={steps.map(({ label }) => ({ label }))} current={1} />
      <Stepper aria-label="Pedido vertical" orientation="vertical" steps={steps} current={1} />
    </div>
  )
}

export default function Demo() {
  return (
    <>
      <Playground
        name="Stepper"
        fixed={({ clickable, descriptions, error }) => {
          const list = steps.map((step, i) => [`label: ${JSON.stringify(step.label)}`, descriptions && step.description && `description: ${JSON.stringify(step.description)}`, error && i === 1 && "error: true"].filter(Boolean).join(", "))
          return `steps={[\n  ${list.map((item) => `{ ${item} }`).join(",\n  ")},\n]}${clickable ? " onStepClick={irAlPaso}" : ""}`
        }}
        controls={{ size: { options: ["sm", "md"], value: "md" }, orientation: { options: ["horizontal", "vertical"], value: "horizontal" }, current: { value: 1, min: 0, max: 3 }, clickable: false, descriptions: true, error: false }}
        slots={["clickable", "descriptions", "error"]}
        render={({ clickable, descriptions, error, ...args }) => (
        <Stepper className="w-full max-w-2xl" aria-label="Pasos de ejemplo" steps={steps.map((s, i) => ({ ...s, description: descriptions ? s.description : undefined, error: error && i === 1 }))} onStepClick={clickable ? () => {} : undefined} {...args} />
        )}
      />
      <Examples />
    </>
  )
}
