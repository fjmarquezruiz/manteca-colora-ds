"use client"

import * as React from "react"
import { cn } from "@/lib/utils"
import { Button } from "./button"
import { Checkbox } from "./checkbox"
import { Input } from "./input"
import { RadioGroup, RadioGroupItem } from "./radio-group"

export interface Question {
  name: string
  prompt: string
  description?: string
  choices: { value: string; label: string; description?: string }[]
  /** Permite elegir varias. */
  multiple?: boolean
  /** Sin respuesta no se avanza y no se puede saltar. */
  required?: boolean
  /** Etiqueta del campo de respuesta libre. Sin ella no se muestra. */
  other?: string
}

export type Answers = Record<string, string[]>

export interface QuestionnaireProps extends Omit<React.ComponentProps<"form">, "onSubmit"> {
  /** Preguntas, una por paso. */
  questions: Question[]
  /** Recibe las respuestas al terminar. */
  onSubmit: (answers: Answers) => void
}

/** Preguntas guiadas, una por paso, para que la IA recoja contexto antes de actuar. */
export function Questionnaire({ questions, onSubmit, className, ...props }: QuestionnaireProps) {
  const [step, setStep] = React.useState(0)
  const [picked, setPicked] = React.useState<Answers>({})
  const [typed, setTyped] = React.useState<Record<string, string>>({})
  const [error, setError] = React.useState("")
  const legend = React.useRef<HTMLLegendElement>(null)
  const moved = React.useRef(false)
  const id = React.useId()
  const q = questions[step]
  const last = step === questions.length - 1
  const value = picked[q.name] ?? []
  const text = typed[q.name] ?? ""

  // El foco va a la pregunta al cambiar de paso, no al montar.
  React.useEffect(() => {
    if (moved.current) legend.current?.focus()
  }, [step])

  const answerOf = (name: string) => [...(picked[name] ?? []), ...(typed[name]?.trim() ? [typed[name].trim()] : [])]

  const go = (next: number) => {
    moved.current = true
    setError("")
    setStep(next)
  }
  const finish = (skip: boolean) => {
    const all = Object.fromEntries(questions.map((x) => [x.name, answerOf(x.name)]))
    if (skip) all[q.name] = []
    onSubmit(all)
  }
  const pick = (next: string[]) => {
    setError("")
    setPicked((p) => ({ ...p, [q.name]: next }))
    if (!q.multiple) setTyped((t) => ({ ...t, [q.name]: "" }))
  }

  return (
    <form
      data-slot="questionnaire"
      noValidate
      className={cn("flex w-full flex-col gap-4 rounded-xl border bg-card p-4 text-card-foreground", className)}
      onSubmit={(e) => {
        e.preventDefault()
        if (q.required && answerOf(q.name).length === 0) return setError("Elige o escribe una respuesta.")
        if (last) finish(false)
        else go(step + 1)
      }}
      {...props}
    >
      <p className="text-xs text-foreground-subtle">
        Pregunta {step + 1} de {questions.length}
      </p>
      <fieldset className="flex min-w-0 flex-col gap-2" aria-describedby={error ? `${id}-error` : undefined}>
        <legend ref={legend} tabIndex={-1} className="mb-2 rounded-sm font-medium outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
          {q.prompt}
        </legend>
        {q.description && <p className="text-sm text-foreground-subtle">{q.description}</p>}
        {(() => {
          const rows = q.choices.map((c) => {
            const cid = `${id}-${q.name}-${c.value}`
            const checked = value.includes(c.value)
            return (
              <label key={cid} htmlFor={cid} className="flex cursor-pointer items-start gap-3 rounded-lg border p-3 text-sm hover:bg-accent has-data-[state=checked]:border-primary">
                {q.multiple ? (
                  <Checkbox id={cid} checked={checked} onCheckedChange={(on) => pick(on ? [...value, c.value] : value.filter((v) => v !== c.value))} />
                ) : (
                  <RadioGroupItem id={cid} value={c.value} />
                )}
                <span className="flex flex-col">
                  <span className={c.description ? "font-medium" : undefined}>{c.label}</span>
                  {c.description && <span className="text-foreground-subtle">{c.description}</span>}
                </span>
              </label>
            )
          })
          return q.multiple ? (
            <div className="flex flex-col gap-2">{rows}</div>
          ) : (
            <RadioGroup key={q.name} aria-label={q.prompt} value={value[0] ?? ""} onValueChange={(v) => pick([v])}>
              {rows}
            </RadioGroup>
          )
        })()}
        {q.other && (
          <Input
            key={`other-${q.name}`}
            aria-label={q.other}
            placeholder={q.other}
            value={text}
            onChange={(e) => {
              setError("")
              setTyped((t) => ({ ...t, [q.name]: e.target.value }))
              if (!q.multiple) setPicked((p) => ({ ...p, [q.name]: [] }))
            }}
          />
        )}
      </fieldset>
      {error && (
        <p id={`${id}-error`} role="alert" className="text-sm text-field-helper-error">
          {error}
        </p>
      )}
      <div className="flex flex-wrap items-center gap-2">
        {step > 0 && (
          <Button type="button" variant="ghost" size="sm" onClick={() => go(step - 1)}>
            Anterior
          </Button>
        )}
        <span className="flex-1" />
        {!q.required && (
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={() => {
              setPicked((p) => ({ ...p, [q.name]: [] }))
              setTyped((t) => ({ ...t, [q.name]: "" }))
              if (last) finish(true)
              else go(step + 1)
            }}
          >
            Saltar
          </Button>
        )}
        <Button type="submit" size="sm">
          {last ? "Enviar" : "Siguiente"}
        </Button>
      </div>
    </form>
  )
}
