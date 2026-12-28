import * as React from "react"
import { IconArrowLeft } from "@tabler/icons-react"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { AspectRatio } from "@/components/ui/aspect-ratio"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Carousel } from "@/components/ui/carousel"
import { Field } from "@/components/ui/field"
import { Label } from "@/components/ui/label"
import { Link } from "@/components/ui/link"
import { NumberInput } from "@/components/ui/number-input"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { Toaster, toast } from "@/components/ui/toast"
import { AppShell, Photo } from "./app-shell"

/** La misma foto con tres encuadres. Cambia cada diapositiva por una foto distinta de tu producto. */
const slides: { focus: [number, number]; zoom: number; alt: string }[] = [
  { focus: [0.82, 0.5], zoom: 1.4, alt: "La taza sobre la mesa" },
  { focus: [0.85, 0.35], zoom: 2.2, alt: "Detalle del borde" },
  { focus: [0.82, 0.65], zoom: 2.6, alt: "Detalle del esmalte" },
]

const details = [
  ["Composición", "Gres torneado a mano y esmalte reactivo sin plomo. La base queda sin esmaltar para que se vea el barro."],
  ["Envío y devoluciones", "Sale del taller en 2 días laborables. Envío gratis desde 50 €. Tienes 30 días para devolverlo."],
  ["Medidas", "9 cm de alto, 8 cm de diámetro y 35 cl."],
]

/** Grupo de opciones con su nombre a la vista. */
function Options({ label, value, onChange, options }: { label: string; value: string; onChange: (v: string) => void; options: string[] }) {
  const id = React.useId()
  return (
    <div className="flex flex-col gap-1.5">
      <p id={id} className="text-sm font-medium">{label}: <span className="font-normal text-muted-foreground">{value}</span></p>
      <ToggleGroup type="single" variant="outline" aria-labelledby={id} value={value} onValueChange={(v) => v && onChange(v)} className="self-start">
        {options.map((o) => <ToggleGroupItem key={o} value={o}>{o}</ToggleGroupItem>)}
      </ToggleGroup>
    </div>
  )
}

/** Plantilla de ficha de producto: fotos a un lado y, al otro, lo necesario para comprar. */
export default function ProductDetailTemplate() {
  const [glaze, setGlaze] = React.useState("Nieve")
  const [finish, setFinish] = React.useState("Mate")
  const [units, setUnits] = React.useState(1)
  return (
    <AppShell current="Pedidos">
      <Link href="?t=table-filter" variant="neutral" className="-mb-4 min-h-6 self-start no-underline"><IconArrowLeft aria-hidden />Tienda</Link>
      <div className="grid gap-8 md:grid-cols-2">
        <Carousel aria-label="Fotos del producto" indicator="bullets" className="min-w-0 self-start">
          {slides.map((s) => (
            <AspectRatio key={s.alt} ratio={1} role="img" aria-label={s.alt} className="overflow-hidden rounded-xl">
              <Photo name="mug" ratio={1} focus={s.focus} zoom={s.zoom} />
            </AspectRatio>
          ))}
        </Carousel>
        <div className="flex min-w-0 flex-col gap-6">
          <div className="flex flex-col gap-3">
            <h1 className="text-2xl font-bold">Taza Solsticio</h1>
            <p className="text-sm text-muted-foreground">4,8 de 5, con 128 opiniones</p>
            <p className="flex flex-wrap items-center gap-2">
              <span className="text-2xl font-bold">22,00 €</span>
              <s className="text-muted-foreground"><span className="sr-only">Antes </span>28,00 €</s>
              <Badge variant="info">Oferta</Badge>
            </p>
            <p className="max-w-prose text-sm">Torneado a mano, para el café de cada día. Caben 35 cl y el asa admite tres dedos sin apretar. Cada pieza sale del horno un poco distinta.</p>
          </div>
          <Options label="Esmalte" value={glaze} onChange={setGlaze} options={["Nieve", "Salvia", "Carbón"]} />
          <Options label="Acabado" value={finish} onChange={setFinish} options={["Mate", "Satinado", "Moteado"]} />
          <form
            className="flex flex-col gap-4"
            onSubmit={(e) => {
              e.preventDefault()
              toast.success(`${units} en la cesta: ${glaze.toLowerCase()}, ${finish.toLowerCase()}`)
            }}
          >
            <Field className="w-36">
              <Label>Cantidad</Label>
              <NumberInput min={1} max={12} value={units} onValueChange={setUnits} />
            </Field>
            <div className="flex flex-wrap gap-2">
              <Button type="submit">Añadir a la cesta</Button>
              <Button variant="secondary" onClick={() => toast.success("Vamos al pago")}>Comprar ya</Button>
            </div>
          </form>
          <Accordion type="single" collapsible defaultValue="Composición">
            {details.map(([title, text]) => (
              <AccordionItem key={title} value={title}>
                <AccordionTrigger>{title}</AccordionTrigger>
                <AccordionContent>{text}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
      <Toaster />
    </AppShell>
  )
}
