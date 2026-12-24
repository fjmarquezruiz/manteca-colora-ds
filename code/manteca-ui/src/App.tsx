import * as React from "react"
import { IconSettings } from "@tabler/icons-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"

const variants = ["primary", "secondary", "ghost", "link", "destructive"] as const
const sizes = ["sm", "md", "lg"] as const
const tags = ["primary", "secondary", "outline", "brand", "brand-secondary", "success", "warning", "info", "danger"] as const
const statuses = ["default", "error", "success", "warning"] as const

/** Página de prueba de los componentes. Añade `?dark` a la URL para el modo oscuro. */
export default function App() {
  const [removed, setRemoved] = React.useState<string[]>([])
  return (
    <main className="grid gap-6 p-6 lg:grid-cols-2">
      <section className="space-y-3">
        {variants.map((v) => (
          <div key={v} className="flex flex-wrap items-center gap-3">
            {sizes.map((s) => <Button key={s} variant={v} size={s}>Button</Button>)}
            <Button variant={v} size="icon-md" aria-label="Ajustes"><IconSettings /></Button>
            <Button variant={v} disabled>Disabled</Button>
          </div>
        ))}
      </section>
      <section className="space-y-3">
        {(["sm", "md"] as const).map((s) => (
          <div key={s} className="flex flex-wrap gap-2">
            {tags.map((t) => <Badge key={t} variant={t} size={s}>{t}</Badge>)}
          </div>
        ))}
        <div className="flex flex-wrap gap-2">
          {tags.filter((t) => !removed.includes(t)).map((t) => (
            <Badge key={t} variant={t} size="md" removeLabel={`Quitar ${t}`} onRemove={() => setRemoved((r) => [...r, t])}>{t}</Badge>
          ))}
        </div>
        <div className="grid grid-cols-2 gap-4">
          {(["default", "outline"] as const).map((v) => (
            <Accordion key={v} type="single" collapsible defaultValue="a" variant={v}>
              <AccordionItem value="a">
                <AccordionTrigger>Título del acordeón</AccordionTrigger>
                <AccordionContent>Contenido del acordeón.</AccordionContent>
              </AccordionItem>
              <AccordionItem value="b"><AccordionTrigger>Cerrado</AccordionTrigger></AccordionItem>
              <AccordionItem value="c" disabled><AccordionTrigger>Disabled</AccordionTrigger></AccordionItem>
            </Accordion>
          ))}
        </div>
        <div className="grid grid-cols-2 gap-3">
          {statuses.map((s) => <Input key={s} status={s} placeholder={s} aria-label={s} />)}
          <Input size="sm" disabled placeholder="disabled" aria-label="disabled" />
          <Input size="sm" readOnly defaultValue="solo lectura" aria-label="readonly" />
          <Textarea size="sm" placeholder="Escribe una descripción..." aria-label="descripción" />
          <Textarea placeholder="Escribe una descripción..." aria-label="descripción grande" />
        </div>
      </section>
    </main>
  )
}
