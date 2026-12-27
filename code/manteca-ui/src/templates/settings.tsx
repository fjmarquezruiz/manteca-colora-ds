import * as React from "react"
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Field, FieldDescription } from "@/components/ui/field"
import { FormActions, FormSection } from "@/components/ui/form-section"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { PageHeader } from "@/components/ui/page-header"
import { PasswordInput } from "@/components/ui/password-input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { SettingsGroup, SettingsRow } from "@/components/ui/settings-row"
import { Switch } from "@/components/ui/switch"
import { Textarea } from "@/components/ui/textarea"
import { Toaster, toast } from "@/components/ui/toast"
import { cn } from "@/lib/utils"
import { AppShell } from "./app-shell"

/** Formulario de una sección, con un solo botón que dice qué guarda. */
function Form({ title, description, action, done, divider, children }: { title: string; description: string; action: string; done: string; divider?: boolean; children: React.ReactNode }) {
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault()
        toast.success(done)
      }}
    >
      <FormSection title={title} description={description} layout="aside" divider={divider}>
        {children}
        <FormActions><Button type="submit">{action}</Button></FormActions>
      </FormSection>
    </form>
  )
}

/** Lista de opciones que se aplica al momento. Dentro de SettingsRow toma su título como nombre. */
function Choice({ value, options, ...props }: { value: string; options: Record<string, string>; disabled?: boolean }) {
  return (
    <Select defaultValue={value} {...props}>
      <SelectTrigger className="w-44"><SelectValue /></SelectTrigger>
      <SelectContent>{Object.entries(options).map(([key, label]) => <SelectItem key={key} value={key}>{label}</SelectItem>)}</SelectContent>
    </Select>
  )
}

/** Ajustes que se aplican al momento, con el título a un lado. */
function Group({ title, description, divider, children }: { title: string; description: string; divider?: boolean; children: React.ReactNode }) {
  return (
    <FormSection title={title} description={description} layout="aside" divider={divider}>
      <SettingsGroup>{children}</SettingsGroup>
    </FormSection>
  )
}

function Person({ initials, size }: { initials: string; size?: "sm" | "lg" }) {
  return <Avatar size={size} aria-hidden><AvatarFallback>{initials}</AvatarFallback></Avatar>
}

function Profile() {
  return (
    <>
      <Form title="Perfil" description="Lo que ve tu equipo." action="Guardar perfil" done="Perfil guardado">
        <div className="flex items-center gap-4">
          <Person initials="AG" size="lg" />
          <Button type="button" variant="secondary" onClick={() => toast.info("Abre aquí tu selector de imágenes")}>Cambiar foto</Button>
        </div>
        <Field><Label>Nombre</Label><Input name="name" autoComplete="given-name" defaultValue="Ana" /></Field>
        <Field><Label>Apellidos</Label><Input name="surname" autoComplete="family-name" defaultValue="García" /></Field>
        <Field><Label>Correo</Label><FieldDescription>Aquí te llegan los avisos.</FieldDescription><Input name="email" type="email" autoComplete="email" defaultValue="ana@ejemplo.com" /></Field>
        <Field><Label>Teléfono (opcional)</Label><Input name="tel" type="tel" autoComplete="tel" /></Field>
      </Form>
      <Group divider title="Preferencias" description="Se aplican al momento y solo a ti.">
        <SettingsRow title="Idioma"><Choice value="es" options={{ es: "Español", ca: "Catalán", en: "Inglés" }} /></SettingsRow>
        <SettingsRow title="Zona horaria" description="Para fechas y horas de los pedidos."><Choice value="madrid" options={{ madrid: "Madrid", canarias: "Canarias" }} /></SettingsRow>
        <SettingsRow title="Tema"><Choice value="system" options={{ system: "Como el sistema", light: "Claro", dark: "Oscuro" }} /></SettingsRow>
      </Group>
    </>
  )
}

function Store() {
  return (
    <>
      <Form title="Tienda" description="Lo que ven tus clientes." action="Guardar tienda" done="Tienda guardada">
        <Field><Label>Nombre de la tienda</Label><Input name="store" autoComplete="organization" defaultValue="Cerámica Alba" /></Field>
        <Field><Label>Dirección web</Label><FieldDescription>manteca.app/tu-tienda</FieldDescription><Input name="slug" defaultValue="ceramica-alba" /></Field>
        <Field><Label>Descripción (opcional)</Label><Textarea name="about" defaultValue="Piezas de gres hechas a mano en Málaga." /></Field>
      </Form>
      <Group divider title="Ventas" description="Se aplican al momento.">
        <SettingsRow title="Recogida en taller" description="Quien compra puede pasar a por su pedido."><Switch defaultChecked /></SettingsRow>
        <SettingsRow title="Envío gratis" description="En pedidos de más de 60 €."><Switch defaultChecked /></SettingsRow>
        <SettingsRow title="Moneda"><Choice value="eur" options={{ eur: "Euro (€)", usd: "Dólar ($)", gbp: "Libra (£)" }} /></SettingsRow>
      </Group>
      <FormSection divider title="Cerrar la tienda" description="Deja de vender y borra sus datos." layout="aside">
        <AlertDialog>
          <AlertDialogTrigger asChild><Button variant="secondary" className="self-start">Cerrar la tienda</Button></AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogTitle>¿Cerrar Cerámica Alba?</AlertDialogTitle>
            <AlertDialogDescription>Se borrarán los productos, los pedidos y los clientes. No se puede deshacer.</AlertDialogDescription>
            <AlertDialogFooter>
              <AlertDialogCancel>Volver</AlertDialogCancel>
              <AlertDialogAction variant="destructive" onClick={() => toast.info("Cierra aquí la tienda")}>Cerrar la tienda</AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </FormSection>
    </>
  )
}

const roles = { admin: "Administración", edit: "Edición", read: "Solo lectura" }
const team = [
  { name: "Marta León", email: "marta@ejemplo.com", initials: "ML", role: "edit" },
  { name: "Iván Mora", email: "ivan@ejemplo.com", initials: "IM", role: "read" },
]

function Team() {
  return (
    <>
      <Group title="Equipo" description="Quién entra y qué puede hacer. Se aplica al momento.">
        <SettingsRow icon={<Person initials="AG" size="sm" />} title="Ana García (tú)" description="ana@ejemplo.com"><Choice disabled value="owner" options={{ owner: "Propiedad" }} /></SettingsRow>
        {team.map((p) => (
          <SettingsRow key={p.email} icon={<Person initials={p.initials} size="sm" />} title={p.name} description={p.email}><Choice value={p.role} options={roles} /></SettingsRow>
        ))}
      </Group>
      <Form divider title="Invitar" description="Le llegará un enlace que caduca en 7 días." action="Enviar invitación" done="Invitación enviada">
        <Field><Label>Correo</Label><Input name="invite" type="email" required placeholder="nombre@ejemplo.com" /></Field>
      </Form>
    </>
  )
}

function Security() {
  const [others, setOthers] = React.useState([
    { device: "iPhone, Safari", place: "Málaga, ayer a las 19:20" },
    { device: "Windows, Edge", place: "Sevilla, 18 dic" },
  ])
  const heading = React.useRef<HTMLDivElement>(null)
  return (
    <>
      <Group title="Acceso" description="Se aplica al momento.">
        <SettingsRow title="Verificación en dos pasos" description="Pide un código al iniciar sesión."><Switch defaultChecked /></SettingsRow>
        <SettingsRow title="Avisar de accesos nuevos" description="Un correo si alguien entra desde otro dispositivo."><Switch /></SettingsRow>
      </Group>
      <Form divider title="Contraseña" description="Cámbiala si crees que alguien más la conoce." action="Cambiar contraseña" done="Contraseña cambiada">
        <Field><Label>Contraseña actual</Label><PasswordInput autoComplete="current-password" /></Field>
        <Field><Label>Contraseña nueva</Label><FieldDescription>Al menos 8 caracteres.</FieldDescription><PasswordInput autoComplete="new-password" /></Field>
      </Form>
      <div ref={heading} tabIndex={-1} className="outline-none">
        <Group divider title="Sesiones abiertas" description="Cierra las que no reconozcas.">
          <SettingsRow title="Mac, Chrome" description="Málaga, ahora"><Badge variant="secondary">Esta sesión</Badge></SettingsRow>
          {others.map((s) => (
            <SettingsRow key={s.device} title={s.device} description={s.place}>
              <Button
                variant="secondary"
                size="sm"
                aria-label={`Cerrar la sesión de ${s.device}`}
                onClick={() => {
                  setOthers((list) => list.filter((o) => o !== s))
                  // El botón desaparece: el foco pasa a la sección.
                  heading.current?.focus({ preventScroll: true })
                  toast.success("Sesión cerrada")
                }}
              >
                Cerrar
              </Button>
            </SettingsRow>
          ))}
        </Group>
      </div>
    </>
  )
}

function Notices() {
  return (
    <>
      <Group title="Pedidos" description="Un correo cada vez. Se aplican al momento.">
        <SettingsRow title="Pedido nuevo" description="Cuando alguien compra."><Switch defaultChecked /></SettingsRow>
        <SettingsRow title="Pedido cancelado" description="Con el motivo y el importe devuelto."><Switch defaultChecked /></SettingsRow>
        <SettingsRow title="Pocas existencias" description="Cuando queden menos de cinco unidades."><Switch defaultChecked /></SettingsRow>
      </Group>
      <Group divider title="Resúmenes" description="Lo importante, en un solo correo.">
        <SettingsRow title="Resumen de ventas" description="Con los pedidos y los productos más vendidos."><Choice value="week" options={{ day: "Cada día", week: "Cada semana", never: "Nunca" }} /></SettingsRow>
        <SettingsRow title="Novedades de Manteca" description="Funciones nuevas y consejos."><Switch /></SettingsRow>
      </Group>
    </>
  )
}

const invoices = [
  { month: "Diciembre de 2026", detail: "15 dic, 29,00 €" },
  { month: "Noviembre de 2026", detail: "15 nov, 29,00 €" },
  { month: "Octubre de 2026", detail: "15 oct, 29,00 €" },
]

function Billing() {
  return (
    <>
      <Group title="Plan" description="Lo que pagas por usar Manteca.">
        <SettingsRow title="Plan Taller" description="29 € al mes. Se renueva el 15 ene 2027."><Button variant="secondary" size="sm" onClick={() => toast.info("Abre aquí tus planes")}>Cambiar plan</Button></SettingsRow>
        <SettingsRow title="Tarjeta acabada en 4242" description="Caduca en 08/28."><Button variant="secondary" size="sm" onClick={() => toast.info("Abre aquí tu formulario de pago")}>Cambiar tarjeta</Button></SettingsRow>
      </Group>
      <Group divider title="Facturas" description="También te llegan por correo.">
        {invoices.map((i) => (
          <SettingsRow key={i.month} title={i.month} description={i.detail}>
            <Button variant="secondary" size="sm" aria-label={`Descargar la factura de ${i.month.toLowerCase()}`} onClick={() => toast.success("Factura descargada")}>Descargar</Button>
          </SettingsRow>
        ))}
      </Group>
    </>
  )
}

const sections = { Perfil: Profile, Tienda: Store, Equipo: Team, Seguridad: Security, Avisos: Notices, Facturación: Billing }
type SectionName = keyof typeof sections

/** Plantilla de ajustes: menú de secciones y, en cada una, un formulario o ajustes que se aplican al momento. */
export default function SettingsTemplate() {
  const [section, setSection] = React.useState<SectionName>("Perfil")
  const Content = sections[section]
  return (
    <AppShell current="Ajustes">
      <PageHeader title="Ajustes" />
      <div className="flex flex-col gap-8 lg:flex-row">
        <nav aria-label="Secciones de ajustes" className="-m-1 flex gap-1 overflow-x-auto p-1 lg:w-48 lg:shrink-0 lg:flex-col">
          {(Object.keys(sections) as SectionName[]).map((s) => (
            <Button
              key={s}
              variant="ghost"
              aria-current={s === section ? "page" : undefined}
              className={cn("shrink-0 justify-start", s === section && "bg-accent")}
              onClick={() => setSection(s)}
            >
              {s}
            </Button>
          ))}
        </nav>
        <div className="flex min-w-0 flex-1 flex-col gap-8">
          <Content />
        </div>
      </div>
      <Toaster />
    </AppShell>
  )
}
