import * as React from "react"
import { IconCheck } from "@tabler/icons-react"
import { AspectRatio } from "@/components/ui/aspect-ratio"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"
import { Label } from "@/components/ui/label"
import { PageHeader } from "@/components/ui/page-header"
import { Progress } from "@/components/ui/progress"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Toaster, toast } from "@/components/ui/toast"
import { AppShell, Photo, Section } from "./app-shell"

const modules = [
  { title: "El barro y las herramientas", time: "48 min", lessons: [["Elegir el barro", "12 min"], ["Amasar sin burbujas", "18 min"], ["Preparar el torno", "18 min"]] },
  { title: "Centrar y abrir", time: "1 h 16 min", lessons: [["Centrar la pella", "22 min"], ["Abrir el fondo", "16 min"], ["Subir las paredes", "24 min"], ["Errores frecuentes", "14 min"]] },
  { title: "Tazas y asas", time: "1 h 4 min", lessons: [["La forma de la taza", "26 min"], ["Tornear la base", "18 min"], ["Pegar el asa", "20 min"]] },
  { title: "Secado, esmalte y horno", time: "59 min", lessons: [["Secar sin grietas", "14 min"], ["Esmaltar por inmersión", "25 min"], ["Las dos cocciones", "20 min"]] },
]
const skills = ["Amasado", "Centrado", "Torneado", "Asas", "Esmaltado"]
const ratings = [["Contenido", 4.9], ["Prácticas", 4.8], ["Claridad", 4.9], ["Ritmo", 4.6]] as const
const reviews = [
  { name: "Diana Yuste", when: "hace 2 semanas", text: "Por fin consigo centrar. La lección de errores frecuentes vale el curso entero." },
  { name: "Javi Soler", when: "hace un mes", text: "Se ven las manos de cerca y se explica por qué pasa cada cosa, no solo cómo." },
]
const includes = ["13 lecciones, siempre disponibles", "Fichas de esmaltes en PDF", "Corrección de una pieza por foto", "Certificado al terminar"]
const initials = (name: string) => name.split(" ").map((w) => w[0]).join("")

/** Plantilla de ficha de curso: temario y opiniones, con la matrícula siempre a mano. */
export default function CourseDetailTemplate() {
  const [mode, setMode] = React.useState("libre")
  const [enrolled, setEnrolled] = React.useState(false)
  const id = React.useId()
  return (
    <AppShell current="Resumen">
      <PageHeader
        title="Curso de torno: tazas y cuencos"
        tag={<span className="flex gap-2"><Badge variant="warning">Más vendido</Badge><Badge variant="secondary">Iniciación</Badge></span>}
        description="4,8 de 5 con 1.284 opiniones. 3.840 alumnos. 4 h 7 min en 13 lecciones."
      />
      <div className="grid items-start gap-8 lg:grid-cols-3">
        <Card asChild className="lg:sticky lg:top-8 lg:order-last">
          <aside aria-label="Matrícula">
            <p className="flex flex-wrap items-center gap-2">
              <span className="text-2xl font-bold">89,00 €</span>
              <s className="text-muted-foreground"><span className="sr-only">Antes </span>129,00 €</s>
              <Badge variant="info">Oferta</Badge>
            </p>
            {enrolled && (
              <div className="flex flex-col gap-1.5 text-sm">
                <p>Vas por 1 de 13 lecciones.</p>
                <Progress aria-label="Tu avance" value={1} max={13} />
              </div>
            )}
            <div className="flex flex-col gap-2">
              <Button onClick={() => { setEnrolled(true); toast.success(enrolled ? "Seguimos donde lo dejaste" : "Matrícula hecha") }}>{enrolled ? "Seguir el curso" : "Inscribirme"}</Button>
              {!enrolled && <Button variant="secondary" onClick={() => toast("Lección de prueba abierta")}>Ver una lección gratis</Button>}
            </div>
            <div className="flex flex-col gap-2 border-t pt-4">
              <p id={id} className="text-sm font-medium">Cómo quieres hacerlo</p>
              <RadioGroup aria-labelledby={id} value={mode} onValueChange={setMode}>
                <Label className="flex items-center gap-2 font-normal"><RadioGroupItem value="libre" />A tu ritmo</Label>
                <Label className="flex items-center gap-2 font-normal"><RadioGroupItem value="grupo" />En grupo, desde el 11 de enero</Label>
              </RadioGroup>
            </div>
            <ul aria-label="Incluye" className="flex flex-col gap-2 border-t pt-4 text-sm">
              {includes.map((i) => (
                <li key={i} className="flex gap-2"><IconCheck aria-hidden className="mt-0.5 size-4 shrink-0 text-muted-foreground" />{i}</li>
              ))}
            </ul>
            <p className="text-sm text-muted-foreground">Devolución en los primeros 30 días.</p>
          </aside>
        </Card>
        <div className="flex min-w-0 flex-col gap-8 lg:col-span-2">
          <AspectRatio ratio={16 / 9} className="overflow-hidden rounded-xl">
            <Photo name="bowl" ratio={16 / 9} />
          </AspectRatio>
          <Section title="Sobre el curso">
            <p className="max-w-prose text-sm">Aprende a hacer una taza y un cuenco que puedas usar a diario. Vemos cada paso de cerca, desde amasar hasta sacar la pieza del horno, y terminas con un juego propio.</p>
            <ul aria-label="Lo que practicas" className="flex flex-wrap gap-2">
              {skills.map((s) => <li key={s}><Badge variant="secondary">{s}</Badge></li>)}
            </ul>
          </Section>
          <Section divider title="Temario" description="4 módulos.">
            <div className="flex flex-col gap-2">
              {modules.map((m, i) => (
                <Collapsible key={m.title} defaultOpen={i === 0}>
                  <CollapsibleTrigger>{m.title}<span className="ml-auto pr-2 font-normal text-muted-foreground">{m.time}</span></CollapsibleTrigger>
                  <CollapsibleContent>
                    <ol className="flex flex-col gap-2">
                      {m.lessons.map(([name, time]) => (
                        <li key={name} className="flex justify-between gap-4"><span>{name}</span><span className="shrink-0 tabular-nums text-muted-foreground">{time}</span></li>
                      ))}
                    </ol>
                  </CollapsibleContent>
                </Collapsible>
              ))}
            </div>
          </Section>
          <Section divider title="Quién enseña">
            <div className="flex items-center gap-4">
              <Avatar size="lg" aria-hidden><AvatarFallback>GF</AvatarFallback></Avatar>
              <div className="text-sm">
                <p className="font-medium">Gabriela Fernández</p>
                <p className="text-muted-foreground">Ceramista. 4 cursos, 12.840 alumnos.</p>
              </div>
            </div>
            <p className="max-w-prose text-sm">Lleva nueve años con taller propio en Málaga. Hace la vajilla de varios restaurantes y enseña como le habría gustado aprender.</p>
          </Section>
          <Section divider title="Opiniones" description="4,8 de 5 con 1.284 opiniones.">
            <ul className="grid gap-x-8 gap-y-3 text-sm sm:grid-cols-2">
              {ratings.map(([name, value]) => (
                <li key={name} className="flex flex-col gap-1.5">
                  <span className="flex justify-between"><span>{name}</span><span className="tabular-nums">{value.toLocaleString("es-ES")}</span></span>
                  <Progress size="sm" aria-label={name} value={value} max={5} />
                </li>
              ))}
            </ul>
            <div className="grid gap-4 sm:grid-cols-2">
              {reviews.map((r) => (
                <Card key={r.name} size="sm">
                  <div className="flex items-center gap-3">
                    <Avatar size="sm" aria-hidden><AvatarFallback>{initials(r.name)}</AvatarFallback></Avatar>
                    <CardHeader><CardTitle>{r.name}</CardTitle><CardDescription>{r.when}</CardDescription></CardHeader>
                  </div>
                  <p className="text-sm">{r.text}</p>
                </Card>
              ))}
            </div>
          </Section>
        </div>
      </div>
      <Toaster />
    </AppShell>
  )
}
