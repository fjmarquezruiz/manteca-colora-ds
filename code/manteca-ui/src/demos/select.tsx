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
        fixed='aria-label="País"'
        controls={{ size: { options: ["sm", "md", "lg"], value: "md" }, status: { options: ["default", "error", "success", "warning"], value: "default" }, disabled: false }}
        body={'<SelectValue placeholder="Elige un país" />'}
        render={(args) => (
        <Select>
          <SelectTrigger aria-label="País" className="max-w-xs" {...args}><SelectValue placeholder="Elige un país" /></SelectTrigger>
          <SelectContent>{countries.map(([v, name]) => <SelectItem key={v} value={v}>{name}</SelectItem>)}</SelectContent>
        </Select>
        )}
      />
      <Examples />
    </>
  )
}
