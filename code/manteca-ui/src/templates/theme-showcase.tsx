import * as React from "react"
import { Alert } from "@/components/ui/alert"
import { AspectRatio } from "@/components/ui/aspect-ratio"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Bubble, BubbleContent } from "@/components/ui/bubble"
import { Button } from "@/components/ui/button"
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ChatComposer } from "@/components/ui/chat-composer"
import { Checkbox } from "@/components/ui/checkbox"
import { Field } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Message, MessageAvatar, MessageContent } from "@/components/ui/message"
import { NumberInput } from "@/components/ui/number-input"
import { Progress } from "@/components/ui/progress"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { SettingsGroup, SettingsRow } from "@/components/ui/settings-row"
import { Slider } from "@/components/ui/slider"
import { StatCard } from "@/components/ui/stat-card"
import { Switch } from "@/components/ui/switch"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Toaster, toast } from "@/components/ui/toast"
import { contentId, Photo, type PhotoName } from "./app-shell"
import { SiteHeader } from "./page-parts"

const products: { name: PhotoName; title: string; text: string; tag: string; variant: "info" | "success" | "warning" }[] = [
  { name: "chair", title: "Silla Patio", text: "Apilable y ligera.", tag: "Nuevo", variant: "info" },
  { name: "pendant", title: "Lámpara Peonza", text: "Vidrio color teja.", tag: "Más vendido", variant: "success" },
  { name: "flowers", title: "Jarrón Leche", text: "Gres esmaltado.", tag: "Quedan 3", variant: "warning" },
]

/** Muestrario de temas: casi todo el sistema en una tienda, para ver de un vistazo cómo queda un cambio de tokens. */
export default function ThemeShowcaseTemplate() {
  const [messages, setMessages] = React.useState([
    { mine: false, text: "Hola, soy Nora. ¿Te ayudo a elegir?" },
    { mine: true, text: "¿La silla aguanta a la intemperie?" },
    { mine: false, text: "Sí: es de polipropileno con filtro solar." },
  ])

  return (
    <div className="min-h-svh bg-background text-foreground">
      <SiteHeader />
      <main id={contentId} className="mx-auto flex w-full max-w-6xl flex-col gap-12 p-4 md:p-8">
        <div className="mx-auto flex max-w-prose flex-col gap-2 pt-4 text-center">
          <h1 className="text-4xl font-bold text-balance">Muestrario del tema</h1>
          <p className="text-base text-muted-foreground">Cambia un token y míralo aquí: texto, superficies, estados y controles.</p>
        </div>

        <ul aria-label="Productos" className="grid gap-4 md:grid-cols-3 md:gap-8">
          {products.map((p) => (
            <li key={p.name}>
              <Card className="h-full gap-0 overflow-hidden p-0">
                <AspectRatio ratio={4 / 3}><Photo name={p.name} /></AspectRatio>
                <div className="flex flex-col gap-3 border-t p-4">
                  <Badge variant={p.variant}>{p.tag}</Badge>
                  <CardHeader>
                    <CardTitle>{p.title}</CardTitle>
                    <CardDescription>{p.text}</CardDescription>
                  </CardHeader>
                  <div className="flex gap-2">
                    <NumberInput aria-label={`Unidades de ${p.title}`} defaultValue={1} min={1} max={9} className="w-32" />
                    <Button variant="secondary" className="flex-1" aria-label={`Añadir ${p.title}`} onClick={() => toast.success(`${p.title}, en la cesta`)}>Añadir</Button>
                  </div>
                </div>
              </Card>
            </li>
          ))}
        </ul>

        <div className="grid items-start gap-4 md:grid-cols-2 md:gap-8">
          <Card>
            <CardHeader><CardTitle>Pago</CardTitle></CardHeader>
            <form
              className="flex flex-col gap-4"
              onSubmit={(e) => {
                e.preventDefault()
                toast.success("Pedido confirmado")
              }}
            >
              <Field>
                <Label>Correo</Label>
                <Input type="email" autoComplete="email" placeholder="nombre@ejemplo.com" />
              </Field>
              <RadioGroup aria-label="Envío" defaultValue="casa">
                <Label><RadioGroupItem value="casa" />A casa, en 48 horas</Label>
                <Label><RadioGroupItem value="taller" />Recoger en el taller</Label>
              </RadioGroup>
              <Field orientation="horizontal" className="justify-start gap-2"><Checkbox /><Label>Es un regalo</Label></Field>
              <Button type="submit" className="w-fit">Pagar 89,00 €</Button>
            </form>
          </Card>
          <Card>
            <CardHeader><CardTitle>Ayuda</CardTitle></CardHeader>
            <ul aria-label="Conversación" className="flex flex-col gap-3">
              {messages.map((m, i) => (
                <li key={i}>
                  <Message align={m.mine ? "end" : "start"}>
                    {!m.mine && <MessageAvatar><Avatar size="sm"><AvatarFallback>N</AvatarFallback></Avatar></MessageAvatar>}
                    <MessageContent>
                      <Bubble variant={m.mine ? "default" : "muted"} align={m.mine ? "end" : "start"}><BubbleContent>{m.text}</BubbleContent></Bubble>
                    </MessageContent>
                  </Message>
                </li>
              ))}
            </ul>
            <ChatComposer size="sm" aria-label="Escribir a la tienda" placeholder="Escribe tu duda…" onSend={(text) => setMessages((all) => [...all, { mine: true, text }])} />
          </Card>
        </div>

        <div className="grid gap-4 md:grid-cols-3 md:gap-8">
          <StatCard label="Ventas del mes" value="4.820 €" trend={{ value: "12 %", direction: "up" }} description="frente a noviembre" />
          <StatCard label="Pedidos" value="96" trend={{ value: "8", direction: "up" }} description="frente a noviembre" />
          <StatCard label="Devoluciones" value="2" trend={{ value: "1", direction: "down", tone: "success" }} description="frente a noviembre" />
        </div>

        <div className="grid items-start gap-4 md:grid-cols-2 md:gap-8">
          <SettingsGroup title="Tienda">
            <SettingsRow title="Aceptar pedidos" description="Si lo apagas, la tienda se ve pero no vende."><Switch defaultChecked /></SettingsRow>
            <SettingsRow title="Avisos por correo" description="Uno por cada venta."><Switch /></SettingsRow>
          </SettingsGroup>
          <Tabs defaultValue="estado">
            <TabsList aria-label="Detalle de la tienda">
              <TabsTrigger value="estado">Estado</TabsTrigger>
              <TabsTrigger value="precio">Precio</TabsTrigger>
            </TabsList>
            <TabsContent value="estado" className="flex flex-col gap-4">
              <Progress value={60} aria-label="Tienda completada" />
              <Alert variant="info" title="Te falta la forma de cobro">Añádela para empezar a vender.</Alert>
            </TabsContent>
            <TabsContent value="precio" className="flex flex-col gap-4">
              <p>Envío gratis a partir de este importe.</p>
              <Slider aria-label="Importe mínimo en euros" defaultValue={[40]} max={100} step={5} />
            </TabsContent>
          </Tabs>
        </div>
      </main>
      <Toaster />
    </div>
  )
}
