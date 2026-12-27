import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Example } from "@/docs/example"
import { Playground } from "@/docs/playground"

const countries = [["es", "España"], ["fr", "Francia"], ["it", "Italia"], ["pt", "Portugal"]]

function Country({ label, value, disabled, ...props }: { label: string; value?: string; disabled?: boolean } & Pick<React.ComponentProps<typeof SelectTrigger>, "size" | "status">) {
  return (
    <Select defaultValue={value} disabled={disabled}>
      <SelectTrigger aria-label={label} {...props}><SelectValue placeholder={label} /></SelectTrigger>
      <SelectContent>{countries.map(([v, name]) => <SelectItem key={v} value={v}>{name}</SelectItem>)}</SelectContent>
    </Select>
  )
}

function Examples() {
  return (
    <>
      <Example title="Tamaños">
        <div className="grid w-full max-w-3xl grid-cols-1 items-start gap-4 md:grid-cols-2">
          {(["sm", "md", "lg"] as const).map((size) => <Country key={size} label={`País, ${size}`} size={size} />)}
        </div>
      </Example>
      <Example title="Estados">
        <div className="grid w-full max-w-3xl grid-cols-1 items-start gap-4 md:grid-cols-2">
          <Country label="País elegido" value="es" />
          {(["error", "success", "warning"] as const).map((status) => <Country key={status} label={`País, ${status}`} status={status} />)}
          <Country label="País, desactivado" disabled />
        </div>
      </Example>
    </>
  )
}

export default function Demo() {
  return (
    <>
      <Playground
        name="SelectTrigger"
        controls={{ size: { options: ["sm", "md", "lg"], value: "md" }, status: { options: ["default", "error", "success", "warning"], value: "default" }, disabled: false, placeholder: "Elige un país" }}
        slots={["placeholder"]}
        code={({ placeholder }, props) => `<Select>\n  <SelectTrigger aria-label="País"${props}>\n    <SelectValue placeholder=${JSON.stringify(placeholder)} />\n  </SelectTrigger>\n  <SelectContent>\n${countries.map(([v, name]) => `    <SelectItem value="${v}">${name}</SelectItem>`).join("\n")}\n  </SelectContent>\n</Select>`}
        render={({ placeholder, ...args }) => (
        <Select>
          <SelectTrigger aria-label="País" className="max-w-xs" {...args}><SelectValue placeholder={placeholder} /></SelectTrigger>
          <SelectContent>{countries.map(([v, name]) => <SelectItem key={v} value={v}>{name}</SelectItem>)}</SelectContent>
        </Select>
        )}
      />
      <Examples />
    </>
  )
}
