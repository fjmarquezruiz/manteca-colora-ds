import * as React from "react"
import { IconBell, IconPalette, IconSettings, IconUser } from "@tabler/icons-react"
import { Button } from "@/components/ui/button"
import { ChoiceCard, ChoiceCardContent, ChoiceCardDescription, ChoiceCardTitle } from "@/components/ui/choice-card"
import { Dialog, DialogBody, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Field, FieldDescription } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { PageHeader } from "@/components/ui/page-header"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { SettingsGroup, SettingsRow } from "@/components/ui/settings-row"
import { Switch } from "@/components/ui/switch"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Toaster, toast } from "@/components/ui/toast"
import { AppShell } from "./app-shell"

const query = "(min-width: 768px)"
const subscribe = (change: () => void) => {
  const media = window.matchMedia(query)
  media.addEventListener("change", change)
  return () => media.removeEventListener("change", change)
}

const tabs = [
  { id: "profile", label: "Perfil", icon: <IconUser aria-hidden />, description: "Cómo te ve tu equipo." },
  { id: "look", label: "Aspecto", icon: <IconPalette aria-hidden />, description: "Solo cambia en este dispositivo." },
  { id: "notices", label: "Avisos", icon: <IconBell aria-hidden />, description: "Qué te contamos y cuándo." },
]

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

/** Plantilla de ajustes en un diálogo, con secciones: en escritorio a un lado y en móvil arriba. */
export default function SettingsDialogTemplate() {
  const wide = React.useSyncExternalStore(subscribe, () => window.matchMedia(query).matches, () => true)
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
          <Tabs defaultValue="profile" orientation={wide ? "vertical" : "horizontal"} className="min-h-0 flex-1 md:flex-row md:gap-6">
            <TabsList aria-label="Secciones de ajustes" className="shrink-0 md:-m-1 md:w-40 md:flex-col md:bg-transparent">
              {tabs.map((t) => (
                <TabsTrigger key={t.id} value={t.id} className="gap-2 md:justify-start md:data-[state=active]:bg-accent md:data-[state=active]:shadow-none [&_svg]:size-4 max-md:[&_svg]:hidden">
                  {t.icon}
                  {t.label}
                </TabsTrigger>
              ))}
            </TabsList>
            <DialogBody className="flex flex-col">
              {tabs.map((t) => (
                <TabsContent key={t.id} value={t.id} className="flex flex-col gap-6">
                  <div className="flex flex-col gap-1">
                    <h3 className="text-base font-bold">{t.label}</h3>
                    <p className="text-muted-foreground">{t.description}</p>
                  </div>
                  {t.id === "profile" && (
                    <>
                      <Field><Label>Nombre</Label><Input autoComplete="name" defaultValue="Ana García" /></Field>
                      <Field><Label>Cargo</Label><FieldDescription>Sale junto a tu nombre en los pedidos.</FieldDescription><Input autoComplete="organization-title" defaultValue="Ceramista" /></Field>
                      <SettingsGroup>
                        <SettingsRow title="Idioma">
                          <Select defaultValue="es">
                            <SelectTrigger className="w-36"><SelectValue /></SelectTrigger>
                            <SelectContent>
                              <SelectItem value="es">Español</SelectItem>
                              <SelectItem value="ca">Catalán</SelectItem>
                              <SelectItem value="en">Inglés</SelectItem>
                            </SelectContent>
                          </Select>
                        </SettingsRow>
                        <SettingsRow title="Mostrar mi estado" description="Tu equipo ve si estás en el taller."><Switch defaultChecked /></SettingsRow>
                      </SettingsGroup>
                    </>
                  )}
                  {t.id === "look" && (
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
                  )}
                  {t.id === "notices" && (
                    <SettingsGroup>
                      <SettingsRow title="Pedido nuevo" description="Cuando alguien compra."><Switch defaultChecked /></SettingsRow>
                      <SettingsRow title="Pocas existencias" description="Cuando queden menos de cinco unidades."><Switch defaultChecked /></SettingsRow>
                      <SettingsRow title="Resumen semanal" description="Cada lunes a las 8:00."><Switch /></SettingsRow>
                    </SettingsGroup>
                  )}
                </TabsContent>
              ))}
            </DialogBody>
          </Tabs>
        </DialogContent>
      </Dialog>
      <Toaster />
    </AppShell>
  )
}
