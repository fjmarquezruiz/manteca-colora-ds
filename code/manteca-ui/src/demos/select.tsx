import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Playground } from "@/docs/playground"

const countries = [["es", "España"], ["fr", "Francia"], ["it", "Italia"], ["pt", "Portugal"]]

function Example({ label, value, disabled, ...props }: { label: string; value?: string; disabled?: boolean } & Pick<React.ComponentProps<typeof SelectTrigger>, "size" | "status">) {
  return (
    <Select defaultValue={value} disabled={disabled}>
      <SelectTrigger aria-label={label} {...props}><SelectValue placeholder={label} /></SelectTrigger>
      <SelectContent>{countries.map(([v, name]) => <SelectItem key={v} value={v}>{name}</SelectItem>)}</SelectContent>
    </Select>
  )
}

function Examples() {
  return (
    <div className="grid w-full max-w-3xl grid-cols-1 gap-4 md:grid-cols-2">
      {(["sm", "md", "lg"] as const).map((size) => <Example key={size} label={`País, ${size}`} size={size} />)}
      <Example label="País elegido" value="es" />
      {(["error", "success", "warning"] as const).map((status) => <Example key={status} label={`País, ${status}`} status={status} />)}
      <Example label="País, desactivado" disabled />
    </div>
  )
}

export default function Demo() {
  return (
    <>
      <Playground
        name="SelectTrigger"
        controls={{ size: { options: ["sm", "md", "lg"], value: "md" }, status: { options: ["default", "error", "success", "warning"], value: "default" }, disabled: false, placeholder: "Elige un país", itemSize: { options: ["sm", "md"], value: "sm" } }}
        slots={["placeholder", "itemSize"]}
        code={({ placeholder, itemSize }, props) => `<Select>\n  <SelectTrigger aria-label="País"${props}>\n    <SelectValue placeholder=${JSON.stringify(placeholder)} />\n  </SelectTrigger>\n  <SelectContent>\n${countries.map(([v, name]) => `    <SelectItem value="${v}"${itemSize === "md" ? ' size="md"' : ""}>${name}</SelectItem>`).join("\n")}\n  </SelectContent>\n</Select>`}
        render={({ placeholder, itemSize, ...args }) => (
        <Select>
          <SelectTrigger aria-label="País" className="max-w-xs" {...args}><SelectValue placeholder={placeholder} /></SelectTrigger>
          <SelectContent>{countries.map(([v, name]) => <SelectItem key={v} value={v} size={itemSize}>{name}</SelectItem>)}</SelectContent>
        </Select>
        )}
      />
      <Examples />
    </>
  )
}
