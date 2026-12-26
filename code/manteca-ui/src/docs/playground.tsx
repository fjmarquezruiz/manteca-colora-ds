import * as React from "react"
import { Card } from "@/components/ui/card"
import { CodeBlock } from "@/components/ui/code-block"
import { Field } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { NativeSelect } from "@/components/ui/native-select"
import { NumberInput } from "@/components/ui/number-input"
import { Switch } from "@/components/ui/switch"

/** Interruptor, texto, número o lista, según el valor inicial. */
type Control = boolean | string | { value: number; min: number; max: number } | { options: readonly string[]; value: string }
type Args<C> = {
  [K in keyof C]: C[K] extends { options: readonly (infer O)[] } ? O : C[K] extends { value: number } ? number : C[K] extends boolean ? boolean : string
}

const initial = (control: Control) => (typeof control === "object" ? control.value : control)

/**
 * Prueba las props de un componente y copia el resultado.
 * En listas e interruptores, el valor inicial es el que ya trae el componente y no aparece en el código; textos y números, siempre.
 * `children` va como contenido. Si un control no es una prop tal cual, escribe el resultado con `code`.
 */
export function Playground<const C extends Record<string, Control>>({ name, controls, fixed = "", body, slots = [], code: custom, render }: {
  /** Etiqueta JSX del componente. */
  name: string
  controls: C
  /** Props que el ejemplo siempre lleva, tal como se escriben. */
  fixed?: string | ((args: Args<C>) => string)
  /** Contenido que se muestra en el código cuando no hay control `children`. */
  body?: string | ((args: Args<C>) => string)
  /** Controles que no son props: cambian `fixed` o `body`. */
  slots?: readonly (keyof C & string)[]
  /** Código completo. `props` son los controles que sí son props, ya escritos. */
  code?: (args: Args<C>, props: string) => string
  render: (args: Args<C>) => React.ReactNode
}) {
  const [args, setArgs] = React.useState<Record<string, string | number | boolean>>(() => Object.fromEntries(Object.entries(controls).map(([k, c]) => [k, initial(c)])))
  const set = (key: string, value: string | number | boolean) => setArgs((a) => ({ ...a, [key]: value }))

  const props = Object.entries(args)
    .filter(([k, v]) => k !== "children" && !slots.includes(k) && v !== "" && (v !== initial(controls[k]) || typeof controls[k] === "string" || typeof v === "number"))
    .map(([k, v]) => (v === true ? ` ${k}` : typeof v === "string" ? ` ${k}=${JSON.stringify(v)}` : ` ${k}={${v}}`))
    .join("")
  const resolve = (value?: string | ((args: Args<C>) => string)) => (typeof value === "function" ? value(args as Args<C>) : value)
  const head = resolve(fixed)
  const inner = resolve(body)
  const open = `<${name}${head ? ` ${head}` : ""}${props}`
  const code = custom ? custom(args as Args<C>, props) : args.children ? `${open}>${args.children}</${name}>` : inner ? `${open}>\n  ${inner}\n</${name}>` : `${open} />`

  return (
    <Card className="w-full gap-0 p-0 not-last:mb-8">
      <div className="flex min-h-48 items-center justify-center p-4 sm:p-8">{render(args as Args<C>)}</div>
      <div className="grid gap-6 border-t p-6 sm:grid-cols-2 md:grid-cols-4">
        {Object.entries(controls).map(([key, control]) => (
          <Field key={key}>
            <Label size="sm">{key}</Label>
            {typeof control === "object" && "min" in control ? (
              <NumberInput size="sm" min={control.min} max={control.max} value={Number(args[key])} onValueChange={(v) => set(key, v)} />
            ) : typeof control === "object" ? (
              <NativeSelect size="sm" value={String(args[key])} onChange={(e) => set(key, e.target.value)}>
                {control.options.map((o) => <option key={o}>{o}</option>)}
              </NativeSelect>
            ) : typeof control === "boolean" ? (
              <div className="flex h-8 items-center"><Switch checked={Boolean(args[key])} onCheckedChange={(v) => set(key, v)} /></div>
            ) : (
              <Input size="sm" value={String(args[key])} onChange={(e) => set(key, e.target.value)} />
            )}
          </Field>
        ))}
      </div>
      <CodeBlock code={code} language="tsx" className="rounded-t-none text-xs border-x-0 border-b-0 [&_pre]:whitespace-pre-wrap [&_pre]:wrap-break-word" />
    </Card>
  )
}
