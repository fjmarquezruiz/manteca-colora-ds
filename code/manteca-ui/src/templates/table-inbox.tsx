import * as React from "react"
import { IconPaperclip } from "@tabler/icons-react"
import { Attachment } from "@/components/ui/attachment"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog"
import { Drawer, DrawerBody, DrawerContent, DrawerHeader, DrawerTitle } from "@/components/ui/drawer"
import { Empty, EmptyDescription, EmptyHeader, EmptyTitle } from "@/components/ui/empty"
import { Field } from "@/components/ui/field"
import { Label } from "@/components/ui/label"
import { PageHeader } from "@/components/ui/page-header"
import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from "@/components/ui/resizable"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Textarea } from "@/components/ui/textarea"
import { Toaster, toast } from "@/components/ui/toast"
import { AppShell } from "./app-shell"

const photo = "https://images.unsplash.com/photo-1550512358-5c497af22d15?auto=format&fit=crop&q=75"
type Message = { id: number; from: string; subject: string; body: string; time: string; box: "inbox" | "done"; unread?: boolean; file?: boolean }

const messages: Message[] = [
  { id: 1, from: "Café La Plaza", subject: "La tarta del viernes, para 16", body: "Hola. Al final somos más: ¿podéis hacer la tarta de queso para 16 en lugar de 8? Os mando una foto del plato que usaremos, para que veáis el tamaño.\n\nRecogemos el viernes a las 10.", time: "9:52", box: "inbox", unread: true, file: true },
  { id: 2, from: "Marcos Ferrer", subject: "Alergia a los frutos secos", body: "Buenos días. ¿El roscón lleva almendra en la masa o solo por encima? Somos dos con alergia en casa.", time: "9:31", box: "inbox", unread: true },
  { id: 3, from: "Molino del Norte", subject: "Entrega de harina el lunes", body: "Confirmamos la entrega de 20 sacos de harina de fuerza el lunes entre las 7 y las 8.", time: "8:58", box: "inbox", unread: true },
  { id: 4, from: "Tomás Ibarra", subject: "Factura de noviembre", body: "¿Me podéis reenviar la factura de noviembre? No la encuentro.", time: "8:14", box: "inbox" },
  { id: 5, from: "Hotel Mirador", subject: "Desayunos de enero", body: "Queremos repetir el pedido de diciembre durante todo enero. ¿Mantenéis el precio?", time: "Ayer", box: "inbox" },
  { id: 6, from: "Aiko Tanaka", subject: "Taller de masa madre", body: "¿Quedan plazas para el taller del día 16?", time: "Ayer", box: "inbox" },
  { id: 7, from: "Rubén Cano", subject: "Pedido recogido", body: "Todo perfecto, muchas gracias.", time: "Lun", box: "done" },
  { id: 8, from: "Sofía Marchena", subject: "Horario de Navidad", body: "Gracias por la respuesta.", time: "Lun", box: "done" },
]

const query = "(min-width: 1024px)"
const subscribe = (change: () => void) => {
  const media = window.matchMedia(query)
  media.addEventListener("change", change)
  return () => media.removeEventListener("change", change)
}

/** El mensaje abierto, con su adjunto y la respuesta. */
function Detail({ message, onDone }: { message: Message; onDone: () => void }) {
  const [reply, setReply] = React.useState("")
  const [zoom, setZoom] = React.useState(false)
  const send = (event: React.FormEvent) => {
    event.preventDefault()
    toast.success("Respuesta enviada")
    setReply("")
  }
  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <Avatar aria-hidden><AvatarFallback>{message.from.split(" ").map((w) => w[0]).join("").slice(0, 2)}</AvatarFallback></Avatar>
          <div className="flex flex-col text-sm">
            <span className="font-medium">{message.from}</span>
            <span className="text-muted-foreground">{message.time}</span>
          </div>
        </div>
        {message.box === "inbox" && <Button variant="secondary" size="sm" onClick={onDone}>Marcar como resuelto</Button>}
      </div>
      <p className="text-sm whitespace-pre-line">{message.body}</p>
      {message.file && (
        <>
          <button type="button" onClick={() => setZoom(true)} className="self-start rounded-lg text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">
            <Attachment name="plato.jpg" description="Imagen, 240 kB" image={`${photo}&w=200&h=200`} />
            <span className="sr-only">, ampliar</span>
          </button>
          <Dialog open={zoom} onOpenChange={setZoom}>
            <DialogContent size="xl">
              <DialogTitle>plato.jpg</DialogTitle>
              <DialogDescription className="sr-only">Foto del plato adjunta al mensaje.</DialogDescription>
              <img src={`${photo}&w=1200&h=900`} alt="Plato de cerámica blanca" className="aspect-4/3 w-full rounded-md bg-muted object-cover" />
            </DialogContent>
          </Dialog>
        </>
      )}
      <form onSubmit={send} className="flex flex-col items-start gap-3 border-t pt-4">
        <Field className="w-full">
          <Label>Respuesta</Label>
          <Textarea required rows={4} value={reply} onChange={(e) => setReply(e.target.value)} />
        </Field>
        <Button type="submit">Enviar respuesta</Button>
      </form>
    </div>
  )
}

/** Plantilla de bandeja de entrada: lista en tabla y mensaje al lado; por debajo de 1024 px, en un Drawer. */
export default function TableInboxTemplate() {
  const wide = React.useSyncExternalStore(subscribe, () => window.matchMedia(query).matches, () => true)
  const [rows, setRows] = React.useState(messages)
  const [box, setBox] = React.useState<Message["box"]>("inbox")
  const [selected, setSelected] = React.useState<number | undefined>(1)
  const [drawer, setDrawer] = React.useState(false)
  const list = rows.filter((m) => m.box === box)
  const current = list.find((m) => m.id === selected)
  const unread = rows.filter((m) => m.unread).length
  const open = (id: number) => {
    setSelected(id)
    setRows((r) => r.map((m) => (m.id === id ? { ...m, unread: false } : m)))
    if (!wide) setDrawer(true)
  }
  const done = () => {
    setRows((r) => r.map((m) => (m.id === selected ? { ...m, box: "done" } : m)))
    setDrawer(false)
    toast.success("Mensaje resuelto")
  }

  const table = list.length ? (
    <Table label="Mensajes">
      <TableHeader>
        <TableRow>
          <TableHead>Mensaje</TableHead>
          <TableHead className="text-right">Recibido</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {list.map((m) => (
          <TableRow key={m.id} data-state={wide && m.id === selected ? "selected" : undefined}>
            <TableCell>
              <button type="button" aria-current={wide && m.id === selected ? "true" : undefined} onClick={() => open(m.id)} className="flex w-full items-start gap-2 rounded-sm py-2 text-left whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">
                <span aria-hidden className={`mt-1.5 size-2 shrink-0 rounded-full ${m.unread ? "bg-info-border" : ""}`} />
                <span className="flex flex-col">
                  <span className={m.unread ? "font-bold text-foreground" : "font-medium text-foreground"}>{m.from}{m.unread && <span className="sr-only">, sin leer</span>}</span>
                  <span className="flex items-center gap-1">{m.file && <IconPaperclip aria-label="Con adjunto" className="size-4" />}{m.subject}</span>
                </span>
              </button>
            </TableCell>
            <TableCell className="text-right whitespace-nowrap tabular-nums">{m.time}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  ) : (
    <Empty size="sm">
      <EmptyHeader>
        <EmptyTitle>No queda nada</EmptyTitle>
        <EmptyDescription>Los mensajes nuevos saldrán aquí.</EmptyDescription>
      </EmptyHeader>
    </Empty>
  )

  return (
    <AppShell current="" wide>
      <PageHeader title="Mensajes" description={unread ? `${unread} sin leer` : "Todo leído"} actions={<Button onClick={() => toast.info("Abre aquí tu editor de mensajes")}>Escribir mensaje</Button>} />
      <Tabs variant="line" value={box} onValueChange={(v) => { setBox(v as Message["box"]); setSelected(undefined) }}>
        <TabsList aria-label="Carpetas">
          <TabsTrigger value="inbox">Entrada <Badge variant="secondary">{rows.filter((m) => m.box === "inbox").length}</Badge></TabsTrigger>
          <TabsTrigger value="done">Resueltos <Badge variant="secondary">{rows.filter((m) => m.box === "done").length}</Badge></TabsTrigger>
        </TabsList>
        <TabsContent value={box}>
          {wide ? (
            <ResizablePanelGroup className="min-h-128 rounded-lg border">
              <ResizablePanel defaultSize="45%" minSize="30%">{table}</ResizablePanel>
              <ResizableHandle withHandle aria-label="Cambiar el ancho de la lista" />
              <ResizablePanel minSize="35%">
                <section aria-label="Mensaje abierto" className="p-6">
                  {current ? (
                    <div className="flex flex-col gap-4">
                      <h2 className="text-base font-bold">{current.subject}</h2>
                      <Detail key={current.id} message={current} onDone={done} />
                    </div>
                  ) : (
                    <Empty>
                      <EmptyHeader>
                        <EmptyTitle>Elige un mensaje</EmptyTitle>
                        <EmptyDescription>Se abrirá aquí.</EmptyDescription>
                      </EmptyHeader>
                    </Empty>
                  )}
                </section>
              </ResizablePanel>
            </ResizablePanelGroup>
          ) : (
            table
          )}
        </TabsContent>
      </Tabs>
      {!wide && (
        <Drawer open={drawer && !!current} onOpenChange={setDrawer}>
          <DrawerContent aria-describedby={undefined}>
            <DrawerHeader><DrawerTitle>{current?.subject}</DrawerTitle></DrawerHeader>
            <DrawerBody>{current && <Detail key={current.id} message={current} onDone={done} />}</DrawerBody>
          </DrawerContent>
        </Drawer>
      )}
      <Toaster />
    </AppShell>
  )
}
