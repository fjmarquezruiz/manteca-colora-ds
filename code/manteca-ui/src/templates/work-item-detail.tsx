import * as React from "react"
import { IconArrowLeft, IconPaperclip, IconUpload } from "@tabler/icons-react"
import { Attachment } from "@/components/ui/attachment"
import { Avatar, AvatarFallback, AvatarGroup } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { DescriptionItem, DescriptionList } from "@/components/ui/description-list"
import { Field } from "@/components/ui/field"
import { Item, ItemContent, ItemDescription, ItemGroup, ItemTitle } from "@/components/ui/item"
import { Label } from "@/components/ui/label"
import { Link } from "@/components/ui/link"
import { MultiSelect } from "@/components/ui/multi-select"
import { PageHeader } from "@/components/ui/page-header"
import { Progress } from "@/components/ui/progress"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Timeline, TimelineItem } from "@/components/ui/timeline"
import { Toaster, toast } from "@/components/ui/toast"
import { AppShell, Section } from "./app-shell"

const statuses = { "Por hacer": "secondary", "En curso": "info", "En revisión": "warning", Hecha: "success" } as const
const priorities = { Alta: "danger", Media: "warning", Baja: "secondary" } as const
const people = ["Priya Ramos", "Marcos Gil", "Sofía Álvarez", "Ana García"]
const labels = ["Producción", "Objetivo T1", "Calidad", "Embalaje"].map((l) => ({ value: l, label: l }))
const subtasks = [
  { title: "Revisar las piezas rotas de las últimas dos semanas", due: "14 dic" },
  { title: "Probar tres rellenos de cartón reciclado", due: "18 dic" },
  { title: "Hacer la prueba de caída con cada relleno", due: "29 dic" },
  { title: "Pedir presupuesto al proveedor", due: "5 ene" },
  { title: "Actualizar la guía de empaquetado", due: "12 ene" },
]
const files = [
  { name: "Informe de roturas.pdf", description: "PDF, 820 KB" },
  { name: "Prueba de caída.xlsx", description: "Hoja de cálculo, 140 KB" },
  { name: "Cajas nuevas.png", description: "Imagen, 1,4 MB" },
]
const initials = (name: string) => name.split(" ").map((w) => w[0]).join("")

/** Selector con su etiqueta, para los campos principales de la tarea. */
function Choose({ label, value, onChange, options }: { label: string; value: string; onChange: (v: string) => void; options: string[] }) {
  return (
    <Field>
      <Label>{label}</Label>
      <Select value={value} onValueChange={onChange}>
        <SelectTrigger><SelectValue /></SelectTrigger>
        <SelectContent>{options.map((o) => <SelectItem key={o} value={o}>{o}</SelectItem>)}</SelectContent>
      </Select>
    </Field>
  )
}

/** Plantilla de detalle de una tarea: el trabajo a la izquierda y sus datos a la derecha. */
export default function WorkItemDetailTemplate() {
  const [status, setStatus] = React.useState<string>("En curso")
  const [priority, setPriority] = React.useState<string>("Alta")
  const [owner, setOwner] = React.useState(people[0])
  const [tags, setTags] = React.useState(["Producción", "Calidad"])
  const [done, setDone] = React.useState([subtasks[0].title, subtasks[1].title])
  const [comments, setComments] = React.useState<string[]>([])
  const [comment, setComment] = React.useState("")
  return (
    <AppShell current="Pedidos">
      <PageHeader
        breadcrumb={<Link href="?t=dashboard-progress" variant="neutral" className="min-h-6 self-start no-underline"><IconArrowLeft aria-hidden />Colección Brasa</Link>}
        title="Reducir las roturas en los envíos"
        tag={<Badge variant={statuses[status as keyof typeof statuses]}>{status}</Badge>}
        description="MC-247, abierta por Sofía Álvarez el 9 dic 2026"
        actions={<Button onClick={() => setStatus(status === "Hecha" ? "En curso" : "Hecha")} variant={status === "Hecha" ? "secondary" : "primary"}>{status === "Hecha" ? "Reabrir tarea" : "Marcar como hecha"}</Button>}
      />
      <div className="grid gap-8 lg:grid-cols-3">
        <div className="flex min-w-0 flex-col gap-8 lg:col-span-2">
          <Section title="Descripción">
            <div className="flex max-w-prose flex-col gap-3 text-sm">
              <p>El 1,9 % de los pedidos llega con alguna pieza rota. Casi siempre son tazas, y casi siempre por el asa.</p>
              <p className="font-medium">Se da por hecha cuando:</p>
              <ul className="list-disc pl-5">
                <li>Las roturas bajan del 0,5 %.</li>
                <li>Empaquetar un pedido no lleva más tiempo que ahora.</li>
                <li>El embalaje sigue siendo de cartón reciclado.</li>
              </ul>
            </div>
          </Section>
          <Section divider title="Subtareas" description={`${done.length} de ${subtasks.length} hechas.`}>
            <Progress aria-label="Avance de las subtareas" value={done.length} max={subtasks.length} />
            <ul className="flex flex-col">
              {subtasks.map((s) => (
                <li key={s.title} className="flex items-center gap-3 border-b py-2 text-sm last:border-b-0">
                  <Label className="flex min-h-6 flex-1 items-center gap-3 font-normal">
                    <Checkbox checked={done.includes(s.title)} onCheckedChange={(on) => setDone((d) => (on ? [...d, s.title] : d.filter((t) => t !== s.title)))} />
                    {s.title}
                  </Label>
                  <span className="shrink-0 whitespace-nowrap text-muted-foreground">{s.due}</span>
                </li>
              ))}
            </ul>
          </Section>
          <Section divider title="Archivos" actions={<Button variant="secondary" onClick={() => toast("Elige un archivo")}><IconUpload aria-hidden />Añadir archivo</Button>}>
            <div className="@container">
              <div className="grid gap-2 @xl:grid-cols-2">
                {files.map((f) => <Attachment key={f.name} {...f} href="?t=work-item-detail" className="w-full" />)}
              </div>
            </div>
          </Section>
          <Section divider title="Actividad">
            <Timeline aria-label="Actividad de la tarea, de lo primero a lo último">
              <TimelineItem title="Sofía Álvarez creó la tarea" time="9 dic, 09:12" dateTime="2026-12-09T09:12" />
              <TimelineItem icon={<IconPaperclip />} title="Priya Ramos adjuntó el informe" time="14 dic, 17:40" dateTime="2026-12-14T17:40">Doce roturas en dos semanas, diez por el asa.</TimelineItem>
              <TimelineItem variant="info" title="Marcos Gil la pasó a En curso" time="15 dic, 10:05" dateTime="2026-12-15T10:05" />
              {comments.map((text, i) => <TimelineItem key={i} title="Comentario de Ana García" time="Ahora">{text}</TimelineItem>)}
            </Timeline>
            <form
              className="flex flex-col gap-4"
              onSubmit={(e) => {
                e.preventDefault()
                if (!comment.trim()) return
                setComments((list) => [...list, comment.trim()])
                setComment("")
                toast.success("Comentario publicado")
              }}
            >
              <Field>
                <Label>Comentario</Label>
                <Textarea required value={comment} onChange={(e) => setComment(e.target.value)} />
              </Field>
              <Button type="submit" variant="secondary" className="self-start">Comentar</Button>
            </form>
          </Section>
        </div>
        <aside aria-label="Datos de la tarea" className="flex min-w-0 flex-col gap-8 border-t pt-8 text-sm lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
          <div className="flex flex-col gap-4">
            <Choose label="Estado" value={status} onChange={setStatus} options={Object.keys(statuses)} />
            <Choose label="Prioridad" value={priority} onChange={setPriority} options={Object.keys(priorities)} />
            <Choose label="Responsable" value={owner} onChange={setOwner} options={people} />
            <Field>
              <Label>Etiquetas</Label>
              <MultiSelect options={labels} value={tags} onValueChange={setTags} />
            </Field>
          </div>
          <Section divider title="Detalles">
            <DescriptionList className="gap-3">
              <DescriptionItem term="Prioridad"><Badge variant={priorities[priority as keyof typeof priorities]}>{priority}</Badge></DescriptionItem>
              <DescriptionItem term="Inicio">9 dic 2026</DescriptionItem>
              <DescriptionItem term="Entrega">12 ene 2027</DescriptionItem>
              <DescriptionItem term="Equipo">Taller</DescriptionItem>
            </DescriptionList>
          </Section>
          <Section divider title="La siguen">
            <AvatarGroup role="img" aria-label={people.join(", ")}>
              {people.map((p) => <Avatar key={p} size="sm"><AvatarFallback>{initials(p)}</AvatarFallback></Avatar>)}
            </AvatarGroup>
          </Section>
          <Section divider title="Relacionadas">
            <ItemGroup>
              {[["MC-238", "Medir las cajas de la jarra"], ["MC-241", "Avisar al cliente cuando algo llega roto"]].map(([code, title]) => (
                <Item key={code} variant="outline" size="sm">
                  <ItemContent>
                    <ItemDescription>{code}</ItemDescription>
                    <ItemTitle>{title}</ItemTitle>
                  </ItemContent>
                </Item>
              ))}
            </ItemGroup>
          </Section>
        </aside>
      </div>
      <Toaster />
    </AppShell>
  )
}
