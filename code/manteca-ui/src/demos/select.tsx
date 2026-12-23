import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

const countries = [["es", "España"], ["fr", "Francia"], ["it", "Italia"], ["pt", "Portugal"]]

function Example({ label, value, disabled, ...props }: { label: string; value?: string; disabled?: boolean } & Pick<React.ComponentProps<typeof SelectTrigger>, "size" | "status">) {
  return (
    <Select defaultValue={value} disabled={disabled}>
      <SelectTrigger aria-label={label} {...props}><SelectValue placeholder={label} /></SelectTrigger>
      <SelectContent>{countries.map(([v, name]) => <SelectItem key={v} value={v}>{name}</SelectItem>)}</SelectContent>
    </Select>
  )
}

export default function Demo() {
  return (
    <div className="grid w-full max-w-3xl grid-cols-1 gap-4 md:grid-cols-2">
      {(["sm", "md", "lg"] as const).map((size) => <Example key={size} label={`País, ${size}`} size={size} />)}
      <Example label="País elegido" value="es" />
      {(["error", "success", "warning"] as const).map((status) => <Example key={status} label={`País, ${status}`} status={status} />)}
      <Example label="País, desactivado" disabled />
    </div>
  )
}
