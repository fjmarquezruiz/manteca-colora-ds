import { IconBell, IconMail } from "@tabler/icons-react"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { SettingsGroup, SettingsRow } from "@/components/ui/settings-row"
import { Switch } from "@/components/ui/switch"
import { Playground } from "@/docs/playground"

function Examples() {
  return (
    <div className="flex w-[640px] max-w-full flex-col gap-10">
      <SettingsGroup title="Avisos" description="Se aplican al momento.">
        <SettingsRow icon={<IconBell />} title="Avisos en el navegador" description="Cuando alguien te mencione."><Switch defaultChecked /></SettingsRow>
        <SettingsRow icon={<IconMail />} title="Resumen por correo" description="Con lo que te has perdido.">
          <Select defaultValue="week"><SelectTrigger className="w-44"><SelectValue /></SelectTrigger><SelectContent><SelectItem value="day">Cada día</SelectItem><SelectItem value="week">Cada semana</SelectItem></SelectContent></Select>
        </SettingsRow>
        <SettingsRow icon={<IconMail />} title="Novedades del producto" description="Tu organización lo ha desactivado." disabled><Switch /></SettingsRow>
      </SettingsGroup>
      <SettingsGroup title="Cuenta" variant="default" size="sm">
        <SettingsRow title="Contraseña" description="Cambiada hace 3 meses."><Button variant="secondary" size="sm">Cambiar</Button></SettingsRow>
        <SettingsRow title="Verificación en dos pasos"><Switch size="sm" /></SettingsRow>
      </SettingsGroup>
    </div>
  )
}

export default function Demo() {
  return (
    <>
      <Playground
        name="SettingsRow"
        fixed='icon={<IconBell />}'
        controls={{ title: "Modo silencio", description: "Hasta mañana a las 8:00.", disabled: false }}
        body={'<Switch />'}
        render={(args) => (
        <SettingsGroup className="w-full max-w-lg"><SettingsRow icon={<IconBell />} {...args}><Switch /></SettingsRow></SettingsGroup>
        )}
      />
      <Examples />
    </>
  )
}
