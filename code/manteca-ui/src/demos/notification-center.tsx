import * as React from "react"
import { IconCircleCheck } from "@tabler/icons-react"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Link } from "@/components/ui/link"
import { NotificationCenter, type Notification } from "@/components/ui/notification-center"
import { Example } from "@/docs/example"
import { Playground } from "@/docs/playground"

const person = (text: string) => <Avatar size="sm"><AvatarFallback>{text}</AvatarFallback></Avatar>
export const sample: Notification[] = [
  { id: "1", title: "Luis Gil te ha mencionado", description: "«¿Puedes revisar el presupuesto antes del viernes?»", time: "Hace 5 min", unread: true, media: person("LG") },
  { id: "2", title: "Factura 2026-118 pagada", time: "Hace 2 h", unread: true, media: <span className="flex size-8 items-center justify-center"><IconCircleCheck className="size-5" /></span> },
  { id: "3", title: "Eva Soto ha compartido un archivo", description: "ventas.csv", time: "Ayer", media: person("ES") },
]

function Examples() {
  const [items, setItems] = React.useState(sample)
  return (
    <div className="flex min-h-96 w-full max-w-md gap-4">
      <NotificationCenter aria-label="Notificaciones de prueba" notifications={[]} onSelect={() => {}} onReadAll={() => {}} />
      <NotificationCenter
        notifications={items}
        onSelect={({ id }) => setItems((all) => all.map((n) => (n.id === id ? { ...n, unread: false } : n)))}
        onReadAll={() => setItems((all) => all.map((n) => ({ ...n, unread: false })))}
        footer={<Link href="#todas" size="sm">Ver todas</Link>}
      />
    </div>
  )
}

export default function Demo() {
  return (
    <>
      <Playground
        name="NotificationCenter"
        controls={{ notifications: { value: 3, min: 0, max: 3 }, footer: false }}
        code={({ footer }) => `<NotificationCenter notifications={avisos} onSelect={abrir} onReadAll={leerTodas}${footer ? ' footer={<Link href="/avisos">Ver todas</Link>}' : ""} />`}
        render={({ notifications, footer }) => (
        <NotificationCenter notifications={sample.slice(0, notifications)} onSelect={() => {}} onReadAll={() => {}} footer={footer ? <Link href="#avisos">Ver todas</Link> : undefined} />
        )}
      />
      <Example title="Sin avisos y con avisos"><Examples /></Example>
    </>
  )
}
