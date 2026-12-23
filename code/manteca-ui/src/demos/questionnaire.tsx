import * as React from "react"
import { Questionnaire, type Question } from "@/components/ui/questionnaire"

const questions: Question[] = [
  { name: "tono", prompt: "¿Qué tono quieres?", required: true, other: "Otro tono", choices: [{ value: "formal", label: "Formal", description: "Para clientes." }, { value: "cercano", label: "Cercano" }] },
  { name: "extra", prompt: "¿Qué incluyo?", multiple: true, choices: [{ value: "graficos", label: "Gráficos" }, { value: "tabla", label: "Tabla de datos" }] },
]

export default function Demo() {
  const [out, setOut] = React.useState("")
  return (
    <div className="flex w-[480px] max-w-full flex-col gap-2">
      <Questionnaire aria-label="Preferencias del informe" questions={questions} onSubmit={(a) => setOut(JSON.stringify(a))} />
      <output className="text-sm">{out}</output>
    </div>
  )
}
