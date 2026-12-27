import { IconBell, IconMail } from "@tabler/icons-react"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { SettingsGroup, SettingsRow } from "@/components/ui/settings-row"
import { Switch } from "@/components/ui/switch"
import { Example } from "@/docs/example"
import { Playground } from "@/docs/playground"

function Examples() {
  return (
    <>
      <Example title="Con icono y borde">
        <div className="w-[640px] max-w-full">
          <SettingsGroup title="Avisos" description="Se aplican al momento.">
            <SettingsRow icon={<IconBell />} title="Avisos en el navegador" description="Cuando alguien te mencione."><Switch defaultChecked /></SettingsRow>
            <SettingsRow icon={<IconMail />} title="Resumen por correo" description="Con lo que te has perdido.">
              <Select defaultValue="week"><SelectTrigger className="w-44"><SelectValue /></SelectTrigger><SelectContent><SelectItem value="day">Cada día</SelectItem><SelectItem value="week">Cada semana</SelectItem></SelectContent></Select>
            </SettingsRow>
            <SettingsRow icon={<IconMail />} title="Novedades del producto" description="Tu organización lo ha desactivado." disabled><Switch /></SettingsRow>
          </SettingsGroup>
        </div>
      </Example>
      <Example title="Sin borde, tamaño sm">
        <div className="w-[640px] max-w-full">
          <SettingsGroup title="Cuenta" variant="default" size="sm">
            <SettingsRow title="Contraseña" description="Cambiada hace 3 meses."><Button variant="secondary" size="sm">Cambiar</Button></SettingsRow>
            <SettingsRow title="Verificación en dos pasos"><Switch size="sm" /></SettingsRow>
          </SettingsGroup>
        </div>
      </Example>
    </>
  )
}

export default function Demo() {
  return (
    <>
      <Playground
        name="SettingsGroup"
        controls={{ variant: { options: ["outline", "default"], value: "outline" }, size: { options: ["sm", "md"], value: "md" }, title: "Modo silencio", description: "Hasta mañana a las 8:00.", icon: true, disabled: false }}
        slots={["title", "description", "icon", "disabled"]}
        body={({ title, description, icon, disabled }) => `<SettingsRow${icon ? " icon={<IconBell />}" : ""} title=${JSON.stringify(title)}${description && ` description=${JSON.stringify(description)}`}${disabled ? " disabled" : ""}>\n    <Switch />\n  </SettingsRow>`}
        render={({ variant, size, icon, ...args }) => (
        <SettingsGroup className="w-full max-w-lg" variant={variant} size={size}><SettingsRow icon={icon ? <IconBell /> : undefined} {...args}><Switch /></SettingsRow></SettingsGroup>
        )}
      />
      <Examples />
    </>
  )
}
