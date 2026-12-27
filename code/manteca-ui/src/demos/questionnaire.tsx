import * as React from "react"
import { Questionnaire, type Question } from "@/components/ui/questionnaire"
import { Example } from "@/docs/example"
import { Playground } from "@/docs/playground"

const questions: Question[] = [
  { name: "tono", prompt: "¿Qué tono quieres?", required: true, other: "Otro tono", choices: [{ value: "formal", label: "Formal", description: "Para clientes." }, { value: "cercano", label: "Cercano" }] },
  { name: "extra", prompt: "¿Qué incluyo?", multiple: true, choices: [{ value: "graficos", label: "Gráficos" }, { value: "tabla", label: "Tabla de datos" }] },
]

function Examples() {
  const [out, setOut] = React.useState("")
  return (
    <div className="flex w-[480px] max-w-full flex-col gap-2">
      <Questionnaire aria-label="Preferencias del informe" questions={questions} onSubmit={(a) => setOut(JSON.stringify(a))} />
      <output className="text-sm">{out}</output>
    </div>
  )
}

export default function Demo() {
  return (
    <>
      <Playground
        name="Questionnaire"
        controls={{ prompt: "¿Qué tono quieres?", description: "", multiple: false, required: false, other: "Otro tono" }}
        code={(args) => `<Questionnaire\n  questions={[${JSON.stringify({ ...questions[0], ...args, other: args.other || undefined, description: args.description || undefined }, null, 2).replace(/\n/g, "\n  ")}]}\n  onSubmit={enviar}\n/>`}
        render={(args) => (
        <Questionnaire key={JSON.stringify(args)} className="w-full max-w-md" aria-label="Pregunta de ejemplo" questions={[{ ...questions[0], ...args, name: "ejemplo", other: args.other || undefined, description: args.description || undefined }]} onSubmit={() => {}} />
        )}
      />
      <Example title="Varias preguntas"><Examples /></Example>
    </>
  )
}
