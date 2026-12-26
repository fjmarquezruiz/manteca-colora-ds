import { Button } from "@/components/ui/button"
import { Field, FieldDescription } from "@/components/ui/field"
import { FormActions, FormSection } from "@/components/ui/form-section"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { PageHeader } from "@/components/ui/page-header"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { SettingsGroup, SettingsRow } from "@/components/ui/settings-row"
import { Switch } from "@/components/ui/switch"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Textarea } from "@/components/ui/textarea"
import { Toaster, toast } from "@/components/ui/toast"
import { AppShell } from "./app-shell"

/** Plantilla de ajustes: un formulario con guardado y opciones de efecto inmediato. */
export default function SettingsTemplate() {
  return (
    <AppShell current="Ajustes">
      <PageHeader title="Ajustes" description="Tu perfil y cómo te avisamos." />
      <Tabs defaultValue="profile" variant="line" className="gap-8">
        <TabsList aria-label="Secciones de ajustes">
          <TabsTrigger value="profile">Perfil</TabsTrigger>
          <TabsTrigger value="notifications">Avisos</TabsTrigger>
          <TabsTrigger value="security">Seguridad</TabsTrigger>
        </TabsList>
        <TabsContent value="profile">
          <form
            onSubmit={(e) => {
              e.preventDefault()
              toast.success("Cambios guardados")
            }}
          >
            <FormSection layout="aside" title="Perfil" description="Lo que ve tu equipo.">
              <Field className="max-w-sm">
                <Label>Nombre</Label>
                <Input name="name" autoComplete="name" defaultValue="Ana García" />
              </Field>
              <Field className="max-w-sm">
                <Label>Correo</Label>
                <FieldDescription>Lo usamos para iniciar sesión.</FieldDescription>
                <Input name="email" type="email" autoComplete="email" defaultValue="ana@ejemplo.com" />
              </Field>
              <Field>
                <Label>Sobre ti</Label>
                <Textarea name="bio" defaultValue="Coordino los pedidos de la zona sur." />
              </Field>
              <FormActions>
                <Button type="submit">Guardar cambios</Button>
                <Button type="reset" variant="ghost">Descartar</Button>
              </FormActions>
            </FormSection>
          </form>
        </TabsContent>
        <TabsContent value="notifications">
          <SettingsGroup className="max-w-2xl" title="Avisos" description="Se aplican al momento.">
            <SettingsRow title="Avisos en el navegador" description="Cuando alguien te mencione."><Switch defaultChecked /></SettingsRow>
            <SettingsRow title="Resumen por correo" description="Con lo que te has perdido.">
              <Select defaultValue="week">
                <SelectTrigger className="w-44"><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="day">Cada día</SelectItem>
                  <SelectItem value="week">Cada semana</SelectItem>
                  <SelectItem value="never">Nunca</SelectItem>
                </SelectContent>
              </Select>
            </SettingsRow>
            <SettingsRow title="Novedades del producto"><Switch /></SettingsRow>
          </SettingsGroup>
        </TabsContent>
        <TabsContent value="security">
          <SettingsGroup className="max-w-2xl" title="Seguridad">
            <SettingsRow title="Contraseña" description="Cambiada hace 3 meses."><Button variant="secondary" size="sm">Cambiar contraseña</Button></SettingsRow>
            <SettingsRow title="Verificación en dos pasos" description="Pide un código al entrar."><Switch /></SettingsRow>
          </SettingsGroup>
        </TabsContent>
      </Tabs>
      <Toaster />
    </AppShell>
  )
}
