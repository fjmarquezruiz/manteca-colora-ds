import * as React from "react"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Field, FieldContent, FieldDescription } from "@/components/ui/field"
import { FormActions, FormSection } from "@/components/ui/form-section"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { PageHeader } from "@/components/ui/page-header"
import { SearchField } from "@/components/ui/search-field"
import { Toaster, toast } from "@/components/ui/toast"
import { cn } from "@/lib/utils"
import { AppShell } from "./app-shell"

const sections = ["Perfil", "Cuenta", "Equipo", "Facturación", "Facturas", "API"]

const options = [
  { name: "export", label: "Exportar datos", description: "Permite descargar tus datos y copias de seguridad." },
  { name: "invite", label: "Los administradores añaden personas", description: "Pueden invitar y gestionar al equipo." },
  { name: "2fa", label: "Verificación en dos pasos", description: "Pide un código al iniciar sesión." },
]

/** Un bloque de ajustes con su propio guardado. */
function Block({ title, description, divider, children }: { title: string; description: string; divider?: boolean; children: React.ReactNode }) {
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault()
        toast.success("Cambios guardados")
      }}
    >
      <FormSection layout="aside" divider={divider} title={title} description={description}>
        {children}
        <FormActions><Button type="submit">Guardar</Button></FormActions>
      </FormSection>
    </form>
  )
}

/** Plantilla de ajustes: menú de secciones y bloques con descripción a un lado. */
export default function SettingsTemplate() {
  const [section, setSection] = React.useState(sections[0])
  return (
    <AppShell current="Ajustes">
      <PageHeader title="Ajustes" actions={<SearchField size="sm" className="w-64" aria-label="Buscar en ajustes" placeholder="Buscar ajustes…" />} />
      <div className="flex flex-col gap-8 lg:flex-row">
        <nav aria-label="Secciones de ajustes" className="-m-1 flex gap-1 overflow-x-auto p-1 lg:w-48 lg:shrink-0 lg:flex-col">
          {sections.map((s) => (
            <Button
              key={s}
              variant="ghost"
              size="sm"
              aria-current={s === section ? "page" : undefined}
              className={cn("justify-start", s === section && "bg-accent")}
              onClick={() => setSection(s)}
            >
              {s}
            </Button>
          ))}
        </nav>
        <div className="flex min-w-0 flex-1 flex-col gap-8">
          {section === "Perfil" ? (
            <>
              <Block title="Datos básicos" description="Lo que ve tu equipo.">
                <Field><Label>Usuario</Label><Input name="user" autoComplete="username" defaultValue="anagarcia" /></Field>
                <Field><Label>Nombre</Label><Input name="name" autoComplete="given-name" defaultValue="Ana" /></Field>
                <Field><Label>Apellidos</Label><Input name="surname" autoComplete="family-name" defaultValue="García" /></Field>
                <Field><Label>Correo</Label><Input name="email" type="email" autoComplete="email" defaultValue="ana@ejemplo.com" /></Field>
              </Block>
              <Block divider title="Contraseña" description="Cámbiala para mantener tu cuenta segura.">
                <Field><Label>Contraseña actual</Label><Input type="password" autoComplete="current-password" /></Field>
                <Field><Label>Contraseña nueva</Label><FieldDescription>Al menos 8 caracteres.</FieldDescription><Input type="password" autoComplete="new-password" /></Field>
                <Field><Label>Repite la contraseña nueva</Label><Input type="password" autoComplete="new-password" /></Field>
              </Block>
              <Block divider title="Avanzado" description="Permisos y seguridad de la cuenta.">
                {options.map((o) => (
                  <Field key={o.name} orientation="horizontal" className="justify-start gap-3">
                    <Checkbox name={o.name} />
                    <FieldContent>
                      <Label>{o.label}</Label>
                      <FieldDescription>{o.description}</FieldDescription>
                    </FieldContent>
                  </Field>
                ))}
              </Block>
            </>
          ) : (
            <FormSection title={section} description="Añade aquí los ajustes de esta sección.">{null}</FormSection>
          )}
        </div>
      </div>
      <Toaster />
    </AppShell>
  )
}
