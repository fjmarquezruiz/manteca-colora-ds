import * as React from "react"
import { IconCopy, IconFileText, IconPencilPlus, IconX } from "@tabler/icons-react"
import { Bubble, BubbleContent } from "@/components/ui/bubble"
import { Button } from "@/components/ui/button"
import { ChatComposer } from "@/components/ui/chat-composer"
import { CodeBlock } from "@/components/ui/code-block"
import { Item, ItemContent, ItemDescription, ItemMedia, ItemTitle } from "@/components/ui/item"
import { Marker } from "@/components/ui/marker"
import { Message, MessageContent, MessageFooter, MessageGroup, MessageHeader } from "@/components/ui/message"
import { MessageScroller } from "@/components/ui/message-scroller"
import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from "@/components/ui/resizable"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Sheet, SheetContent, SheetDescription, SheetTitle } from "@/components/ui/sheet"
import { Toaster, toast } from "@/components/ui/toast"
import { Brand, TopBar, contentId, useMedia } from "./app-shell"

type Entry = { from: "me" | "ai"; time: string; text: string; code?: string; file?: boolean }

const initial: Entry[] = [
  { from: "me", time: "10:12", text: "Prepara el texto para la colección de invierno. Son doce piezas de gres en tres esmaltes." },
  { from: "ai", time: "10:12", text: "He escrito un borrador con la presentación, los tres esmaltes y los cuidados. Ábrelo para revisarlo.", file: true },
  { from: "me", time: "10:18", text: "Me gusta. ¿Puedes darme los precios como datos para la web?" },
  { from: "ai", time: "10:19", text: "Aquí tienes los tres primeros. El resto sigue la misma forma.", code: `[
  { "pieza": "Cuenco Alba", "esmalte": "Nata", "precio": 24 },
  { "pieza": "Plato Duna", "esmalte": "Arena", "precio": 38 },
  { "pieza": "Taza Niebla", "esmalte": "Ceniza", "precio": 18 }
]` },
]

const sections = [
  { title: "Invierno, a fuego lento", body: ["Doce piezas de gres torneadas y esmaltadas a mano en nuestro taller. Pensadas para usarse cada día: apilan bien, aguantan el horno y envejecen con gracia."] },
  { title: "Tres esmaltes", list: ["Nata: blanco cálido y satinado.", "Arena: mate, con la textura del barro a la vista.", "Ceniza: gris suave, distinto en cada hornada."] },
  { title: "Cuidados", body: ["Aptas para lavavajillas y microondas. Evita los cambios bruscos de temperatura: deja que la pieza se atempere antes de llenarla."] },
  { title: "Disponibilidad", body: ["A la venta desde el 12 de enero, en el taller y en la tienda en línea. Cada hornada es limitada."] },
]

const documentTitle = "Colección de invierno"

function Draft({ onClose }: { onClose?: () => void }) {
  const copy = () => {
    navigator.clipboard?.writeText(sections.map((s) => [s.title, ...(s.body ?? s.list ?? [])].join("\n")).join("\n\n"))
    toast.success("Documento copiado")
  }
  return (
    <div className="flex h-full min-h-0 flex-col">
      <TopBar level={2} title={<><IconFileText aria-hidden className="size-4" /><span className="truncate">{documentTitle}</span></>} className={onClose ? undefined : "pr-14"}>
        <Button variant="ghost" size="icon-sm" aria-label="Copiar documento" onClick={copy}><IconCopy aria-hidden /></Button>
        {onClose && <Button variant="ghost" size="icon-sm" aria-label="Cerrar documento" onClick={onClose}><IconX aria-hidden /></Button>}
      </TopBar>
      <ScrollArea aria-label="Contenido del documento" className="min-h-0 flex-1">
        <article className="mx-auto flex max-w-prose flex-col gap-6 p-4 md:p-8">
          {sections.map((s) => (
            <section key={s.title} className="flex flex-col gap-2">
              <h3 className="text-lg font-bold">{s.title}</h3>
              {s.body?.map((p) => <p key={p} className="text-base text-muted-foreground">{p}</p>)}
              {s.list && <ul className="list-disc pl-5 text-base text-muted-foreground">{s.list.map((l) => <li key={l}>{l}</li>)}</ul>}
            </section>
          ))}
        </article>
      </ScrollArea>
    </div>
  )
}

/** Plantilla de chat de IA: la conversación a un lado y el documento que genera al otro. En móvil, el documento se abre en un panel. */
export default function AiChatTemplate() {
  const desktop = useMedia("(min-width: 1024px)")
  const [entries, setEntries] = React.useState(initial)
  const [streaming, setStreaming] = React.useState(false)
  const [panel, setPanel] = React.useState(true)
  const [sheet, setSheet] = React.useState(false)
  const timer = React.useRef(0)
  React.useEffect(() => () => window.clearTimeout(timer.current), [])

  const now = () => new Date().toLocaleTimeString("es-ES", { hour: "2-digit", minute: "2-digit" })
  const send = (text: string) => {
    setEntries((list) => [...list, { from: "me", time: now(), text }])
    setStreaming(true)
    timer.current = window.setTimeout(() => {
      setEntries((list) => [...list, { from: "ai", time: now(), text: "Esta es una respuesta de ejemplo. Conecta aquí tu modelo." }])
      setStreaming(false)
    }, 1500)
  }

  const chat = (
    <div className="flex h-full min-h-0 flex-col">
      <MessageScroller aria-label="Conversación" className="flex-1">
        <MessageGroup className="mx-auto max-w-2xl gap-6">
          <Marker variant="separator">Hoy</Marker>
          {entries.map((e, i) => (
            <Message key={i} align={e.from === "me" ? "end" : "start"}>
              <MessageContent>
                <MessageHeader className="sr-only">{e.from === "me" ? "Tú" : "Asistente"}</MessageHeader>
                <Bubble variant={e.from === "me" ? "muted" : "ghost"} align={e.from === "me" ? "end" : "start"}>
                  <BubbleContent>{e.text}</BubbleContent>
                </Bubble>
                {e.file && (
                  <Item asChild variant="outline" size="sm" className="max-w-xs">
                    <button type="button" onClick={() => (desktop ? setPanel(true) : setSheet(true))}>
                      <ItemMedia><IconFileText aria-hidden /></ItemMedia>
                      <ItemContent><ItemTitle>{documentTitle}</ItemTitle><ItemDescription>Documento · Abrir</ItemDescription></ItemContent>
                    </button>
                  </Item>
                )}
                {e.code && <CodeBlock code={e.code} language="json" title="precios.json" />}
                <MessageFooter><time>{e.time}</time></MessageFooter>
              </MessageContent>
            </Message>
          ))}
          {streaming && <Marker role="status">Escribiendo…</Marker>}
        </MessageGroup>
      </MessageScroller>
      <div className="mx-auto w-full max-w-2xl p-4 pt-0">
        <ChatComposer onSend={send} streaming={streaming} onStop={() => { window.clearTimeout(timer.current); setStreaming(false) }} onAttach={(f) => toast.info(`${f.length} ${f.length === 1 ? "archivo elegido" : "archivos elegidos"}`)} placeholder="Pide un cambio…" />
      </div>
    </div>
  )

  return (
    <div className="flex h-svh flex-col bg-background text-foreground">
      <TopBar title={<><Brand /><span className="truncate font-normal text-muted-foreground max-sm:sr-only">· Texto de temporada</span></>}>
        <Button variant="secondary" size="sm" className="lg:hidden" onClick={() => setSheet(true)}><IconFileText aria-hidden />Documento</Button>
        <Button variant="ghost" size="sm" onClick={() => setEntries([])}><IconPencilPlus aria-hidden />Nuevo chat</Button>
      </TopBar>
      <main id={contentId} tabIndex={-1} className="min-h-0 flex-1 outline-none">
        {desktop && panel ? (
          <ResizablePanelGroup>
            <ResizablePanel defaultSize="50%" minSize="30%">{chat}</ResizablePanel>
            <ResizableHandle withHandle aria-label="Ancho de la conversación" />
            <ResizablePanel minSize="30%"><Draft onClose={() => setPanel(false)} /></ResizablePanel>
          </ResizablePanelGroup>
        ) : chat}
      </main>
      <Sheet open={sheet && !desktop} onOpenChange={setSheet}>
        <SheetContent className="w-full gap-0 p-0 sm:max-w-lg">
          <SheetTitle className="sr-only">{documentTitle}</SheetTitle>
          <SheetDescription className="sr-only">Documento generado en la conversación</SheetDescription>
          <Draft />
        </SheetContent>
      </Sheet>
      <Toaster />
    </div>
  )
}
