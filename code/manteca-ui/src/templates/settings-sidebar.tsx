import * as React from "react"
import { IconArrowLeft, IconBell, IconBuildingStore, IconCreditCard, IconLock, IconShieldCheck, IconTruck, IconUser } from "@tabler/icons-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Field } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Link } from "@/components/ui/link"
import { PageHeader } from "@/components/ui/page-header"
import { SettingsGroup, SettingsRow } from "@/components/ui/settings-row"
import { Sidebar, SidebarContent, SidebarFooter, SidebarGroup, SidebarHeader, SidebarInset, SidebarItem, SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar"
import { Switch } from "@/components/ui/switch"
import { Toaster, toast } from "@/components/ui/toast"
import { Brand, contentId } from "./app-shell"

type Data = { id: string; title: string; value: string; type?: string; autoComplete?: string; verified?: boolean }

/** Un dato que se lee y se edita en su sitio, de uno en uno. */
function DataRow({ data, editing, onEdit, onClose }: { data: Data; editing: boolean; onEdit: () => void; onClose: (value?: string) => void }) {
  const button = React.useRef<HTMLButtonElement>(null)
  const was = React.useRef(editing)
  // Al cerrar, el foco vuelve a «Editar».
  React.useEffect(() => {
    if (was.current && !editing) button.current?.focus()
    was.current = editing
  }, [editing])

  if (editing)
    return (
      <form
        className="flex flex-col gap-3 py-4"
        onSubmit={(e) => {
          e.preventDefault()
          onClose(String(new FormData(e.currentTarget).get(data.id)))
        }}
        onKeyDown={(e) => e.key === "Escape" && onClose()}
      >
        <Field>
          <Label>{data.title}</Label>
          <Input name={data.id} type={data.type} autoComplete={data.autoComplete} defaultValue={data.value} autoFocus />
        </Field>
        <div className="flex flex-wrap gap-2">
          <Button type="submit">Guardar</Button>
          <Button variant="ghost" onClick={() => onClose()}>Cancelar</Button>
        </div>
      </form>
    )
  return (
    <div className="flex items-center justify-between gap-4 py-4">
      <div className="flex min-w-0 flex-col gap-0.5">
        <p className="flex flex-wrap items-center gap-2 text-sm font-medium">
          {data.title}
          {data.verified && <Badge variant="success">Verificado</Badge>}
        </p>
        <p className="text-sm wrap-break-word text-muted-foreground">{data.value || "Sin completar"}</p>
      </div>
      <Button ref={button} variant="secondary" size="sm" aria-label={`${data.value ? "Editar" : "Añadir"} ${data.title.toLowerCase()}`} onClick={onEdit}>
        {data.value ? "Editar" : "Añadir"}
      </Button>
    </div>
  )
}

const initial: Record<string, Data[]> = {
  Personal: [
    { id: "name", title: "Nombre legal", value: "Ana García Ruiz", autoComplete: "name" },
    { id: "public", title: "Nombre visible", value: "", autoComplete: "nickname" },
    { id: "email", title: "Correo", value: "ana@ejemplo.com", type: "email", autoComplete: "email", verified: true },
    { id: "tel", title: "Teléfono", value: "600 123 456", type: "tel", autoComplete: "tel" },
  ],
  Fiscal: [
    { id: "nif", title: "NIF", value: "12345678Z" },
    { id: "address", title: "Dirección fiscal", value: "Calle Larios 4, 29005 Málaga", autoComplete: "street-address" },
    { id: "iban", title: "IBAN para cobros", value: "" },
  ],
}

const sections = [
  { id: "account", label: "Datos personales", icon: <IconUser />, group: "Cuenta", description: "Quién eres y cómo te avisamos." },
  { id: "security", label: "Seguridad", icon: <IconLock />, group: "Cuenta", description: "Cómo entras en tu cuenta." },
  { id: "notices", label: "Avisos", icon: <IconBell />, group: "Cuenta", description: "Qué te contamos y por dónde." },
  { id: "store", label: "Tienda", icon: <IconBuildingStore />, group: "Negocio", description: "Cómo vendes." },
  { id: "shipping", label: "Envíos", icon: <IconTruck />, group: "Negocio", description: "A dónde y por cuánto." },
  { id: "payments", label: "Cobros", icon: <IconCreditCard />, group: "Negocio", description: "Cómo te pagan." },
]

const switches: Record<string, { title: string; description: string; on?: boolean }[]> = {
  security: [
    { title: "Verificación en dos pasos", description: "Pide un código al iniciar sesión.", on: true },
    { title: "Avisar de accesos nuevos", description: "Un correo si alguien entra desde otro dispositivo.", on: true },
  ],
  notices: [
    { title: "Pedido nuevo", description: "Un correo cada vez que alguien compra.", on: true },
    { title: "Resumen semanal", description: "Ventas y productos más vendidos.", on: true },
    { title: "Novedades de Manteca", description: "Funciones nuevas y consejos." },
  ],
  store: [
    { title: "Recogida en taller", description: "Quien compra puede pasar a por su pedido.", on: true },
    { title: "Modo vacaciones", description: "La tienda se ve, pero no admite pedidos." },
  ],
  shipping: [
    { title: "Península", description: "4,90 €, de 2 a 4 días.", on: true },
    { title: "Islas", description: "9,90 €, de 4 a 7 días." },
    { title: "Envío gratis", description: "En pedidos de más de 60 €.", on: true },
  ],
  payments: [
    { title: "Tarjeta", description: "Visa y Mastercard.", on: true },
    { title: "Bizum", description: "Cobro al momento.", on: true },
    { title: "Transferencia", description: "El pedido espera a que llegue el dinero." },
  ],
}

/** Plantilla de ajustes con menú lateral: datos que se editan en su sitio y opciones que se aplican al momento. */
export default function SettingsSidebarTemplate() {
  const [current, setCurrent] = React.useState("account")
  const [data, setData] = React.useState(initial)
  const [editing, setEditing] = React.useState("")
  const section = sections.find((s) => s.id === current)!

  const close = (group: string, id: string) => (value?: string) => {
    setEditing("")
    if (value === undefined) return
    setData((all) => ({ ...all, [group]: all[group].map((d) => (d.id === id ? { ...d, value, verified: d.verified && d.value === value } : d)) }))
    toast.success("Cambio guardado")
  }

  return (
    <SidebarProvider className="bg-background text-foreground">
      <Sidebar label="Secciones de ajustes">
        <SidebarHeader><Brand /></SidebarHeader>
        <SidebarContent>
          {["Cuenta", "Negocio"].map((group) => (
            <SidebarGroup key={group} label={group}>
              {sections.filter((s) => s.group === group).map((s) => (
                <SidebarItem
                  key={s.id}
                  href={`#${s.id}`}
                  icon={s.icon}
                  label={s.label}
                  active={s.id === current}
                  onClick={(e) => {
                    e.preventDefault()
                    setEditing("")
                    setCurrent(s.id)
                  }}
                />
              ))}
            </SidebarGroup>
          ))}
        </SidebarContent>
        <SidebarFooter>
          <ul><SidebarItem href="?t=dashboard" icon={<IconArrowLeft />} label="Volver a la tienda" /></ul>
        </SidebarFooter>
      </Sidebar>
      <SidebarInset>
        <div className="flex h-14 items-center gap-2 border-b px-4 md:hidden">
          <SidebarTrigger />
          <p className="font-medium">Ajustes</p>
        </div>
        <main id={contentId} className="mx-auto grid w-full max-w-6xl grid-cols-4 items-start gap-8 p-4 md:grid-cols-8 md:p-8 lg:grid-cols-12">
          <div className="col-span-4 flex min-w-0 flex-col gap-8 md:col-span-8">
            <PageHeader title={section.label} description={section.description} />
            {current === "account" ? (
              Object.entries(data).map(([group, rows]) => (
                <section key={group} aria-labelledby={`group-${group}`} className="flex flex-col gap-1">
                  <h2 id={`group-${group}`} className="text-base font-bold">{group}</h2>
                  <div className="flex flex-col divide-y">
                    {rows.map((row) => (
                      <DataRow key={row.id} data={row} editing={editing === row.id} onEdit={() => setEditing(row.id)} onClose={close(group, row.id)} />
                    ))}
                  </div>
                </section>
              ))
            ) : (
              <SettingsGroup key={current}>
                {switches[current].map((s) => (
                  <SettingsRow key={s.title} title={s.title} description={s.description}>
                    <Switch defaultChecked={s.on} onCheckedChange={() => toast.success("Cambio guardado")} />
                  </SettingsRow>
                ))}
              </SettingsGroup>
            )}
          </div>
          <aside aria-label="Ayuda" className="col-span-4 md:col-span-8 lg:col-span-4">
            <Card size="sm">
              <IconShieldCheck aria-hidden className="size-5" />
              <CardHeader>
                <CardTitle>Tus datos, solo tuyos</CardTitle>
                <CardDescription>No mostramos tu NIF, tu teléfono ni tu dirección a quien compra.</CardDescription>
              </CardHeader>
              <Link href="#privacidad" size="sm" className="self-start">Cómo usamos tus datos</Link>
            </Card>
          </aside>
        </main>
      </SidebarInset>
      <Toaster />
    </SidebarProvider>
  )
}
