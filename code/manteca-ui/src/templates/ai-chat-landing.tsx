import * as React from "react"
import { IconChartBar, IconMail, IconPencil, IconPhoto } from "@tabler/icons-react"
import { Attachment } from "@/components/ui/attachment"
import { Button } from "@/components/ui/button"
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ChatComposer } from "@/components/ui/chat-composer"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Toaster, toast } from "@/components/ui/toast"
import { AccountMenu, Brand, TopBar, contentId } from "./app-shell"

const starters = [
  { label: "Escribir", icon: IconPencil, prompt: "Escribe la descripción de un producto nuevo: " },
  { label: "Analizar", icon: IconChartBar, prompt: "Analiza las ventas del último mes y dime qué reponer." },
  { label: "Responder", icon: IconMail, prompt: "Redacta una respuesta amable a este pedido retrasado: " },
  { label: "Fotografiar", icon: IconPhoto, prompt: "Dame un guion para fotografiar la colección de invierno." },
]

const recent = [
  { title: "Texto de temporada", detail: "Presentación de la colección de invierno y sus tres esmaltes.", when: "Hace 2 horas" },
  { title: "Precios de envío", detail: "Comparación de tarifas para paquetes frágiles de hasta 5 kg.", when: "Ayer" },
  { title: "Taller de enero", detail: "Programa, materiales y correo de inscripción para ocho plazas.", when: "Hace 3 días" },
]

/** Plantilla de inicio de un chat de IA: saludo, cuadro para escribir, sugerencias y conversaciones recientes. */
export default function AiChatLandingTemplate() {
  const [text, setText] = React.useState("")
  const [files, setFiles] = React.useState([{ name: "tarifas-2026.pdf", size: "220 KB" }])

  return (
    <div className="flex min-h-svh flex-col bg-background text-foreground">
      <TopBar level={2} title={<Brand />}><AccountMenu /></TopBar>
      <main id={contentId} tabIndex={-1} className="mx-auto flex w-full max-w-3xl flex-1 flex-col justify-center gap-12 p-4 outline-none md:p-8">
        <div className="flex flex-col gap-6">
          <h1 className="text-center text-3xl font-bold text-balance">Hola, Ana. ¿Por dónde empezamos?</h1>
          <ChatComposer
            value={text}
            onValueChange={setText}
            onSend={() => { setFiles([]); toast.success("Mensaje enviado") }}
            onAttach={(list) => setFiles((f) => [...f, ...list.map((x) => ({ name: x.name, size: `${Math.max(1, Math.round(x.size / 1024))} KB` }))])}
            attachments={files.map((f) => <Attachment key={f.name} size="sm" name={f.name} description={f.size} onRemove={() => setFiles((list) => list.filter((x) => x !== f))} />)}
            actions={
              <Select defaultValue="rapido">
                <SelectTrigger size="sm" className="w-auto" aria-label="Modelo"><SelectValue /></SelectTrigger>
                <SelectContent><SelectItem value="rapido">Rápido</SelectItem><SelectItem value="detallado">Detallado</SelectItem></SelectContent>
              </Select>
            }
            placeholder="Pregunta lo que necesites…"
          />
          <div className="flex flex-wrap justify-center gap-2">
            {starters.map(({ label, icon: Icon, prompt }) => (
              <Button key={label} variant="secondary" size="sm" onClick={() => setText(prompt)}><Icon aria-hidden />{label}</Button>
            ))}
          </div>
        </div>
        <section aria-labelledby="recientes" className="flex flex-col gap-4">
          <h2 id="recientes" className="text-base font-bold">Recientes</h2>
          <ul className="grid gap-4 sm:grid-cols-3">
            {recent.map((r) => (
              <li key={r.title} className="flex">
                <Card asChild size="sm" className="w-full hover:bg-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">
                  <a href="?t=ai-chat">
                    <CardHeader>
                      <CardTitle>{r.title}</CardTitle>
                      <CardDescription>{r.detail}</CardDescription>
                    </CardHeader>
                    <span className="mt-auto text-xs text-muted-foreground">{r.when}</span>
                  </a>
                </Card>
              </li>
            ))}
          </ul>
        </section>
      </main>
      <Toaster />
    </div>
  )
}
