import * as React from "react"
import { CodeBlock } from "@/components/ui/code-block"
import { Field } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { NativeSelect } from "@/components/ui/native-select"
import { Switch } from "@/components/ui/switch"

/** Interruptor, texto o lista, según el valor inicial. */
type Control = boolean | string | { options: readonly string[]; value: string }
type Args<C> = {
  [K in keyof C]: C[K] extends { options: readonly (infer O)[] } ? O : C[K] extends boolean ? boolean : string
}

const initial = (control: Control) => (typeof control === "object" ? control.value : control)

/**
 * Prueba las props de un componente y copia el resultado.
 * Los valores iniciales son los del componente: el código solo muestra los que cambian. `children` va como contenido.
 */
export function Playground<const C extends Record<string, Control>>({ name, controls, fixed = "", render }: {
  /** Etiqueta JSX del componente. */
  name: string
  controls: C
  /** Props que el ejemplo siempre lleva, tal como se escriben. */
  fixed?: string
  render: (args: Args<C>) => React.ReactNode
}) {
  const [args, setArgs] = React.useState<Record<string, string | boolean>>(() => Object.fromEntries(Object.entries(controls).map(([k, c]) => [k, initial(c)])))
  const set = (key: string, value: string | boolean) => setArgs((a) => ({ ...a, [key]: value }))

  const props = Object.entries(args)
    .filter(([k, v]) => k !== "children" && v !== initial(controls[k]))
    .map(([k, v]) => (v === true ? ` ${k}` : typeof v === "string" ? ` ${k}=${JSON.stringify(v)}` : ` ${k}={false}`))
    .join("")
  const open = `<${name}${fixed && ` ${fixed}`}${props}`
  const code = args.children ? `${open}>${args.children}</${name}>` : `${open} />`

  return (
    <div className="flex w-full flex-col rounded-xl border">
      <div className="flex min-h-32 items-center justify-center p-6">{render(args as Args<C>)}</div>
      <div className="grid gap-4 border-t p-4 sm:grid-cols-2 lg:grid-cols-4">
        {Object.entries(controls).map(([key, control]) => (
          <Field key={key}>
            <Label>{key}</Label>
            {typeof control === "object" ? (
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
      <CodeBlock code={code} language="tsx" className="rounded-t-none border-x-0 border-b-0" />
    </div>
  )
}
