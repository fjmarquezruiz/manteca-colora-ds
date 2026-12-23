import { Button } from "@/components/ui/button"
import { Field } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"

export default function Demo() {
  return (
    <div className="flex flex-wrap gap-3">
      {(["sm", "md"] as const).map((size) => (
        <Popover key={size}>
          <PopoverTrigger asChild><Button variant="secondary">Dimensiones ({size})</Button></PopoverTrigger>
          <PopoverContent size={size} align="start" aria-label="Dimensiones">
            <p className="text-sm font-bold">Dimensiones</p>
            <Field><Label>Ancho</Label><Input size="sm" defaultValue="320" /></Field>
            <Field><Label>Alto</Label><Input size="sm" defaultValue="240" /></Field>
          </PopoverContent>
        </Popover>
      ))}
    </div>
  )
}
