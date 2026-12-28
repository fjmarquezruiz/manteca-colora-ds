import * as React from "react"
import { IconBell, IconCreditCard, IconKeyboard, IconLock, IconPalette, IconPlug, IconSettings, IconShieldLock, IconUser, IconWorld } from "@tabler/icons-react"
import { Button } from "@/components/ui/button"
import { ChoiceCard, ChoiceCardContent, ChoiceCardDescription, ChoiceCardTitle } from "@/components/ui/choice-card"
import { Dialog, DialogBody, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Field, FieldDescription } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Kbd, KbdGroup } from "@/components/ui/kbd"
import { Label } from "@/components/ui/label"
import { NativeSelect } from "@/components/ui/native-select"
import { PageHeader } from "@/components/ui/page-header"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { SearchField } from "@/components/ui/search-field"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { SettingsGroup, SettingsRow } from "@/components/ui/settings-row"
import { Switch } from "@/components/ui/switch"
import { Toaster, toast } from "@/components/ui/toast"
import { AppShell } from "./app-shell"

type SectionInfo = { id: string; label: string; icon: React.ReactNode; description: string; keywords: string }

/** Secciones por grupos. `keywords` son los ajustes de dentro, para que el buscador los encuentre. */
const groups: { label: string; sections: SectionInfo[] }[] = [
  {
    label: "Cuenta",
    sections: [
      { id: "profile", label: "Perfil", icon: <IconUser aria-hidden />, description: "Cómo te ve tu equipo.", keywords: "nombre cargo estado" },
      { id: "security", label: "Acceso y seguridad", icon: <IconLock aria-hidden />, description: "Cómo entras en tu cuenta.", keywords: "correo contraseña verificación dos pasos sesiones" },
      { id: "billing", label: "Cobros", icon: <IconCreditCard aria-hidden />, description: "Cómo cobras y cómo pagas el plan.", keywords: "iban tarjeta facturas pago" },
    ],
  },
  {
    label: "Taller",
    sections: [
      { id: "look", label: "Aspecto", icon: <IconPalette aria-hidden />, description: "Solo cambia en este dispositivo.", keywords: "tema claro oscuro densidad tablas" },
      { id: "notices", label: "Avisos", icon: <IconBell aria-hidden />, description: "Qué te contamos y cuándo.", keywords: "pedido existencias resumen notificaciones" },
      { id: "region", label: "Idioma y región", icon: <IconWorld aria-hidden />, description: "Cómo se escriben fechas e importes.", keywords: "idioma zona horaria fecha moneda" },
      { id: "shortcuts", label: "Atajos", icon: <IconKeyboard aria-hidden />, description: "Para ir más rápido con el teclado.", keywords: "teclado buscar pedido menú" },
    ],
  },
  {
    label: "Avanzado",
    sections: [
      { id: "privacy", label: "Privacidad", icon: <IconShieldLock aria-hidden />, description: "Qué se ve y qué compartes.", keywords: "directorio datos de uso descargar" },
      { id: "apps", label: "Apps conectadas", icon: <IconPlug aria-hidden />, description: "Servicios que leen o escriben en tu tienda.", keywords: "calendario contabilidad mensajería integraciones" },
    ],
  },
]
const sections = groups.flatMap((g) => g.sections)

/** Sin mayúsculas ni tildes, para buscar. */
const plain = (text: string) => text.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase()

const themes = [
  { value: "system", title: "Como el sistema", description: "Cambia solo, de día y de noche." },
  { value: "light", title: "Claro", description: "Fondo blanco." },
  { value: "dark", title: "Oscuro", description: "Menos brillo." },
]

/** Elige una opción con tarjetas. */
function Options({ label, name, options }: { label: string; name: string; options: typeof themes }) {
  return (
    <div className="flex flex-col gap-2">
      <p id={name} className="text-sm font-medium">{label}</p>
      <RadioGroup aria-labelledby={name} defaultValue={options[0].value} className="grid gap-2 lg:grid-cols-3" onValueChange={() => toast.success("Cambio guardado")}>
        {options.map((o) => (
          <ChoiceCard key={o.value} size="sm">
            <RadioGroupItem data-choice value={o.value} />
            <ChoiceCardContent>
              <ChoiceCardTitle>{o.title}</ChoiceCardTitle>
              <ChoiceCardDescription>{o.description}</ChoiceCardDescription>
            </ChoiceCardContent>
          </ChoiceCard>
        ))}
      </RadioGroup>
    </div>
  )
}

const saved = () => toast.success("Cambio guardado")
const open = (what: string) => () => toast.info(`Abre aquí ${what}`)

function Choice({ title, description, value, options }: { title: string; description?: string; value: string; options: string[] }) {
  return (
    <SettingsRow title={title} description={description}>
      <Select defaultValue={value} onValueChange={saved}>
        <SelectTrigger className="w-44"><SelectValue /></SelectTrigger>
        <SelectContent>
          {options.map((o) => <SelectItem key={o} value={o}>{o}</SelectItem>)}
        </SelectContent>
      </Select>
    </SettingsRow>
  )
}

function Toggle({ title, description, on }: { title: string; description: string; on?: boolean }) {
  return <SettingsRow title={title} description={description}><Switch defaultChecked={on} onCheckedChange={saved} /></SettingsRow>
}

function Action({ title, description, action, what }: { title: string; description: string; action: string; what: string }) {
  return (
    <SettingsRow title={title} description={description}>
      <Button variant="secondary" size="sm" aria-label={`${action}: ${title}`} onClick={open(what)}>{action}</Button>
    </SettingsRow>
  )
}

const panels: Record<string, React.ReactNode> = {
  profile: (
    <>
      <Field><Label>Nombre</Label><Input autoComplete="name" defaultValue="Ana García" /></Field>
      <Field><Label>Cargo</Label><FieldDescription>Sale junto a tu nombre en los pedidos.</FieldDescription><Input autoComplete="organization-title" defaultValue="Ceramista" /></Field>
      <SettingsGroup>
        <Toggle title="Mostrar mi estado" description="Tu equipo ve si estás en el taller." on />
      </SettingsGroup>
    </>
  ),
  security: (
    <SettingsGroup>
      <Action title="Correo" description="ana@ejemplo.com" action="Cambiar" what="el cambio de correo" />
      <Action title="Contraseña" description="Cambiada hace tres meses." action="Cambiar" what="el cambio de contraseña" />
      <Toggle title="Verificación en dos pasos" description="Un código además de la contraseña." on />
      <Action title="Sesiones abiertas" description="Este equipo y un móvil." action="Cerrar las demás" what="la confirmación" />
    </SettingsGroup>
  ),
  billing: (
    <SettingsGroup>
      <Action title="Cuenta de cobro" description="IBAN terminado en 4821." action="Editar" what="tu cuenta de cobro" />
      <Action title="Tarjeta del plan" description="Terminada en 0093." action="Cambiar" what="tu forma de pago" />
      <Action title="Facturas" description="La última, del 1 de diciembre." action="Descargar" what="la descarga" />
      <Toggle title="Avisar al cobrar" description="Un correo por cada ingreso." />
    </SettingsGroup>
  ),
  look: (
    <>
      <Options label="Tema" name="theme" options={themes} />
      <Options
        label="Densidad de las tablas"
        name="density"
        options={[
          { value: "normal", title: "Normal", description: "Más aire." },
          { value: "compact", title: "Compacta", description: "Más filas." },
        ]}
      />
    </>
  ),
  notices: (
    <SettingsGroup>
      <Toggle title="Pedido nuevo" description="Cuando alguien compra." on />
      <Toggle title="Pocas existencias" description="Cuando queden menos de cinco unidades." on />
      <Toggle title="Resumen semanal" description="Cada lunes a las 8:00." />
    </SettingsGroup>
  ),
  region: (
    <SettingsGroup>
      <Choice title="Idioma" value="Español" options={["Español", "Catalán", "Inglés"]} />
      <Choice title="Zona horaria" value="Madrid" options={["Madrid", "Canarias", "Lisboa"]} />
      <Choice title="Fecha" value="31/12/2026" options={["31/12/2026", "2026-12-31"]} />
      <Choice title="Moneda" description="La que ve quien compra." value="Euro (€)" options={["Euro (€)", "Libra (£)", "Dólar ($)"]} />
    </SettingsGroup>
  ),
  shortcuts: (
    <SettingsGroup>
      {[["Buscar", "K"], ["Pedido nuevo", "N"], ["Plegar el menú", "B"]].map(([title, key]) => (
        <SettingsRow key={key} title={title}>
          <KbdGroup aria-label={`Control más ${key}`}><Kbd>Ctrl</Kbd><Kbd>{key}</Kbd></KbdGroup>
        </SettingsRow>
      ))}
    </SettingsGroup>
  ),
  privacy: (
    <SettingsGroup>
      <Toggle title="Salir en el directorio" description="Otros talleres pueden encontrarte." on />
      <Toggle title="Compartir datos de uso" description="Anónimos, para mejorar Manteca." />
      <Action title="Tus datos" description="Una copia de todo lo que guardamos." action="Descargar" what="la descarga" />
    </SettingsGroup>
  ),
  apps: (
    <SettingsGroup>
      <Action title="Calendario" description="Talleres y recogidas." action="Desconectar" what="la confirmación" />
      <Action title="Contabilidad" description="Facturas y cobros." action="Conectar" what="la conexión" />
      <Action title="Mensajería" description="Avisos de envío a quien compra." action="Conectar" what="la conexión" />
    </SettingsGroup>
  ),
}

/** Secciones con buscador, para escritorio. */
function Nav({ current, onSelect }: { current: string; onSelect: (id: string) => void }) {
  const [query, setQuery] = React.useState("")
  const q = plain(query.trim())
  const found = groups
    .map((g) => ({ ...g, sections: g.sections.filter((s) => plain(`${s.label} ${s.keywords}`).includes(q)) }))
    .filter((g) => g.sections.length)
  return (
    <div className="flex min-h-0 w-52 shrink-0 flex-col gap-3 max-md:hidden">
      <SearchField size="sm" aria-label="Buscar en ajustes" value={query} onValueChange={setQuery} onSearch={() => found[0] && onSelect(found[0].sections[0].id)} />
      {/* El margen negativo deja sitio al anillo de foco dentro de la zona que se desplaza. */}
      <nav aria-label="Secciones de ajustes" className="-m-1 flex min-h-0 flex-col gap-4 overflow-y-auto p-1">
        {found.map((g) => (
          <div key={g.label} className="flex flex-col gap-1">
            <p id={`group-${g.label}`} className="px-3 text-xs text-muted-foreground">{g.label}</p>
            <ul aria-labelledby={`group-${g.label}`} className="flex flex-col gap-1">
              {g.sections.map((s) => (
                <li key={s.id}>
                  <Button variant="ghost" size="sm" aria-current={s.id === current ? "page" : undefined} className="w-full justify-start aria-[current=page]:bg-accent" onClick={() => onSelect(s.id)}>
                    {s.icon}
                    {s.label}
                  </Button>
                </li>
              ))}
            </ul>
          </div>
        ))}
        <p role="status" className="px-3 text-sm text-muted-foreground empty:hidden">{found.length ? "" : "Sin resultados."}</p>
      </nav>
    </div>
  )
}

/** Plantilla de ajustes en un diálogo, con buscador y secciones por grupos. En móvil, la sección se elige en un Native Select. */
export default function SettingsDialogTemplate() {
  const [current, setCurrent] = React.useState("profile")
  const section = sections.find((s) => s.id === current)!
  return (
    <AppShell current="Ajustes">
      <Dialog defaultOpen>
        <PageHeader
          title="Ajustes"
          description="Se abren sobre lo que estabas haciendo."
          actions={<DialogTrigger asChild><Button><IconSettings aria-hidden />Abrir ajustes</Button></DialogTrigger>}
        />
        <DialogContent
          size="xl"
          className="h-150"
          // Incrustada en otra página (una vista previa), no le quita el foco.
          onOpenAutoFocus={(e) => window.self !== window.top && e.preventDefault()}
        >
          <div className="flex flex-col gap-1">
            <DialogTitle>Ajustes</DialogTitle>
            <DialogDescription>Los cambios se aplican al momento.</DialogDescription>
          </div>
          <div className="flex min-h-0 flex-1 flex-col gap-4 md:flex-row md:gap-6">
            <NativeSelect aria-label="Sección" className="md:hidden" value={current} onChange={(e) => setCurrent(e.target.value)}>
              {groups.map((g) => (
                <optgroup key={g.label} label={g.label}>
                  {g.sections.map((s) => <option key={s.id} value={s.id}>{s.label}</option>)}
                </optgroup>
              ))}
            </NativeSelect>
            <Nav current={current} onSelect={setCurrent} />
            {/* Con `key`, cada sección empieza arriba. */}
            <DialogBody key={current} className="flex min-w-0 flex-col gap-6 text-sm">
              <div className="flex flex-col gap-1">
                <h3 className="text-base font-bold">{section.label}</h3>
                <p className="text-muted-foreground">{section.description}</p>
              </div>
              {panels[current]}
            </DialogBody>
          </div>
        </DialogContent>
      </Dialog>
      <Toaster />
    </AppShell>
  )
}
