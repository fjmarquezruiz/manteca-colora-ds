import * as React from "react"
import { IconHash, IconMessage, IconX } from "@tabler/icons-react"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Bubble, BubbleContent } from "@/components/ui/bubble"
import { Button } from "@/components/ui/button"
import { ChatComposer } from "@/components/ui/chat-composer"
import { Empty, EmptyDescription, EmptyHeader, EmptyTitle } from "@/components/ui/empty"
import { Marker } from "@/components/ui/marker"
import { Message, MessageAvatar, MessageContent, MessageFooter, MessageGroup, MessageHeader } from "@/components/ui/message"
import { MessageScroller } from "@/components/ui/message-scroller"
import { Sheet, SheetContent, SheetDescription, SheetTitle } from "@/components/ui/sheet"
import { Sidebar, SidebarContent, SidebarFooter, SidebarGroup, SidebarHeader, SidebarInset, SidebarItem, SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar"
import { AccountMenu, Brand, TopBar, contentId, useMedia } from "./app-shell"

type Entry = { author: string; time: string; text: string; replies?: boolean }

const channels = [
  { name: "taller", topic: "Hornadas, barro y esmaltes", unread: 0 },
  { name: "pedidos", topic: "Envíos y atención al cliente", unread: 4 },
  { name: "catalogo", topic: "Fotos, fichas y precios", unread: 12 },
  { name: "general", topic: "Todo lo demás", unread: 0 },
]
const people = [
  { name: "Luis Gil", presence: "En línea", unread: 0 },
  { name: "Marta León", presence: "Ausente", unread: 2 },
  { name: "Iván Mora", presence: "Sin conexión", unread: 0 },
]
const history: Entry[] = [
  { author: "Marta León", time: "9:12", text: "He dejado las fotos de la colección de invierno en la carpeta compartida." },
  { author: "Luis Gil", time: "9:15", text: "La hornada del jueves sale completa. Solo dos tazas con el esmalte corrido." },
  { author: "Tú", time: "9:17", text: "Perfecto. ¿Nos da para servir los pedidos de la semana?", replies: true },
  { author: "Eva Soto", time: "9:24", text: "Sí. Quedan 14 cuencos y 9 platos libres después de prepararlos." },
  { author: "Marta León", time: "9:26", text: "Genial, entonces publico la ficha de Duna esta tarde." },
]
const thread: Entry[] = [
  { author: "Luis Gil", time: "9:19", text: "De cuencos vamos sobrados. De tazas, justos." },
  { author: "Eva Soto", time: "9:21", text: "Repongo tazas en la hornada del lunes." },
]
const initials = (name: string) => name.split(" ").map((w) => w[0]).join("")

function Entries({ list, onThread }: { list: Entry[]; onThread?: () => void }) {
  return list.map((e, i) => {
    const me = e.author === "Tú"
    return (
      <Message key={i} align={me ? "end" : "start"}>
        {!me && <MessageAvatar><Avatar size="sm"><AvatarFallback>{initials(e.author)}</AvatarFallback></Avatar></MessageAvatar>}
        <MessageContent>
          <MessageHeader><span className="font-medium">{e.author}</span><time>{e.time}</time></MessageHeader>
          <Bubble variant="muted" align={me ? "end" : "start"}><BubbleContent>{e.text}</BubbleContent></Bubble>
          {e.replies && onThread && <MessageFooter><Button variant="link" size="sm" onClick={onThread}>{thread.length} respuestas</Button></MessageFooter>}
        </MessageContent>
      </Message>
    )
  })
}

/** Plantilla de mensajería: canales y personas, conversación e hilo de respuestas. */
export default function MessagingShellTemplate() {
  const wide = useMedia("(min-width: 1280px)")
  const [current, setCurrent] = React.useState("taller")
  const [sent, setSent] = React.useState<Record<string, Entry[]>>({})
  const [replies, setReplies] = React.useState<Entry[]>([])
  const [open, setOpen] = React.useState(true)
  const [sheet, setSheet] = React.useState(false)
  const channel = channels.find((c) => c.name === current)
  const person = people.find((p) => p.name === current)
  const mine = (text: string): Entry => ({ author: "Tú", time: new Date().toLocaleTimeString("es-ES", { hour: "numeric", minute: "2-digit" }), text })
  const list = [...(current === "taller" ? history : []), ...(sent[current] ?? [])]

  const panel = (
    <div className="flex h-full min-h-0 flex-col">
      <TopBar level={2} title="Hilo" className={wide ? undefined : "pr-14"}>
        {wide && <Button variant="ghost" size="icon-sm" aria-label="Cerrar hilo" onClick={() => setOpen(false)}><IconX aria-hidden /></Button>}
      </TopBar>
      <MessageScroller aria-label="Respuestas del hilo" className="flex-1">
        <MessageGroup><Entries list={[...thread, ...replies]} /></MessageGroup>
      </MessageScroller>
      <div className="p-4 pt-0"><ChatComposer size="sm" onSend={(t) => setReplies((r) => [...r, mine(t)])} placeholder="Responder en el hilo…" aria-label="Respuesta" /></div>
    </div>
  )
  const badge = (n: number) => n > 0 && <Badge variant="secondary" className="ml-auto">{n}<span className="sr-only"> sin leer</span></Badge>

  return (
    <SidebarProvider className="h-svh min-h-0 bg-background text-foreground">
      <Sidebar label="Conversaciones" className="h-svh">
        <SidebarHeader><Brand /></SidebarHeader>
        <SidebarContent aria-label="Canales y personas">
          <SidebarGroup label="Canales">
            {channels.map((c) => (
              <SidebarItem key={c.name} href={`#${c.name}`} icon={<IconHash />} label={c.unread ? `${c.name} (${c.unread})` : c.name} active={c.name === current} onClick={() => setCurrent(c.name)} asChild>
                <a href={`#${c.name}`} />
              </SidebarItem>
            ))}
          </SidebarGroup>
          <SidebarGroup label="Personas">
            {people.map((p) => (
              <SidebarItem key={p.name} href="#persona" icon={<IconMessage />} label={p.unread ? `${p.name} (${p.unread})` : p.name} active={p.name === current} onClick={() => setCurrent(p.name)} />
            ))}
          </SidebarGroup>
        </SidebarContent>
        <SidebarFooter><AccountMenu /></SidebarFooter>
      </Sidebar>
      <SidebarInset className="flex min-h-0 flex-col">
        <TopBar title={<><SidebarTrigger className="md:hidden" />{channel && <IconHash aria-hidden className="size-4" />}<span className="truncate">{current}</span></>}>
          <span className="truncate text-sm text-muted-foreground max-sm:hidden">{channel?.topic ?? person?.presence}</span>
          {badge(channel?.unread ?? person?.unread ?? 0)}
        </TopBar>
        <main id={contentId} tabIndex={-1} className="flex min-h-0 flex-1 flex-col outline-none">
          {list.length ? (
            <MessageScroller key={current} aria-label={`Mensajes de ${current}`} className="flex-1">
              <MessageGroup className="max-w-3xl">
                <Marker variant="separator">Hoy</Marker>
                <Entries list={list} onThread={() => (wide ? setOpen(true) : setSheet(true))} />
              </MessageGroup>
            </MessageScroller>
          ) : (
            <Empty className="flex-1 justify-center">
              <EmptyHeader><EmptyTitle>Sin mensajes todavía</EmptyTitle><EmptyDescription>Escribe el primero para abrir la conversación.</EmptyDescription></EmptyHeader>
            </Empty>
          )}
          <div className="max-w-3xl p-4 pt-0"><ChatComposer onSend={(t) => setSent((s) => ({ ...s, [current]: [...(s[current] ?? []), mine(t)] }))} onAttach={() => {}} placeholder={`Mensaje para ${channel ? "#" : ""}${current}`} /></div>
        </main>
      </SidebarInset>
      {wide && open && current === "taller" && <aside aria-label="Hilo" className="w-80 shrink-0 border-l">{panel}</aside>}
      <Sheet open={sheet && !wide} onOpenChange={setSheet}>
        <SheetContent className="w-full gap-0 p-0 sm:max-w-sm">
          <SheetTitle className="sr-only">Hilo</SheetTitle>
          <SheetDescription className="sr-only">Respuestas al mensaje</SheetDescription>
          {panel}
        </SheetContent>
      </Sheet>
    </SidebarProvider>
  )
}
