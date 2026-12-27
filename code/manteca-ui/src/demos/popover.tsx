import { Button } from "@/components/ui/button"
import { Field } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Example } from "@/docs/example"
import { Playground } from "@/docs/playground"

function Examples() {
  return (
    <div className="flex flex-wrap gap-3">
      {(["sm", "md"] as const).map((size) => (
        <Popover key={size}>
          <PopoverTrigger asChild><Button variant="secondary">Dimensiones ({size})</Button></PopoverTrigger>
          <PopoverContent size={size} align="start" aria-label="Dimensiones">
            <p className="text-sm font-medium">Dimensiones</p>
            <Field><Label>Ancho</Label><Input size="sm" defaultValue="320" /></Field>
            <Field><Label>Alto</Label><Input size="sm" defaultValue="240" /></Field>
          </PopoverContent>
        </Popover>
      ))}
    </div>
  )
}

export default function Demo() {
  return (
    <>
      <Playground
        name="PopoverContent"
        fixed='aria-label="Nota"'
        controls={{ size: { options: ["sm", "md"], value: "md" }, side: { options: ["bottom", "right", "top", "left"], value: "bottom" }, align: { options: ["start", "center", "end"], value: "center" } }}
        code={(_, props) => `<Popover>\n  <PopoverTrigger asChild><Button variant="secondary">Abrir</Button></PopoverTrigger>\n  <PopoverContent aria-label="Nota"${props}>\n    <p>Se guarda sola mientras escribes.</p>\n  </PopoverContent>\n</Popover>`}
        render={(args) => (
        <Popover>
          <PopoverTrigger asChild><Button variant="secondary">Abrir</Button></PopoverTrigger>
          <PopoverContent aria-label="Nota" {...args}><p className="text-sm font-medium">Nota</p><p className="text-sm">Se guarda sola mientras escribes.</p></PopoverContent>
        </Popover>
        )}
      />
      <Example title="Tamaños"><Examples /></Example>
    </>
  )
}
