import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Playground } from "@/docs/playground"

function Examples() {
  return (
    <div className="grid w-full max-w-3xl gap-8 md:grid-cols-2">
      {(["default", "line"] as const).map((variant) =>
        (["sm", "md"] as const).map((size) => (
          <Tabs key={variant + size} variant={variant} size={size} defaultValue="cuenta">
            <TabsList aria-label={`Ajustes, ${variant} ${size}`}>
              <TabsTrigger value="cuenta">Cuenta</TabsTrigger>
              <TabsTrigger value="seguridad">Seguridad</TabsTrigger>
              <TabsTrigger value="avisos" disabled>Avisos</TabsTrigger>
            </TabsList>
            <TabsContent value="cuenta">Nombre, correo e idioma.</TabsContent>
            <TabsContent value="seguridad">Contraseña y sesiones abiertas.</TabsContent>
          </Tabs>
        ))
      )}
    </div>
  )
}

export default function Demo() {
  return (
    <>
      <Playground
        name="Tabs"
        fixed='defaultValue="cuenta"'
        controls={{ variant: { options: ["default", "line"], value: "default" }, size: { options: ["sm", "md"], value: "md" } }}
        body={'<TabsList>…</TabsList>\n  <TabsContent value="cuenta">…</TabsContent>'}
        render={(args) => (
        <Tabs defaultValue="cuenta" {...args}>
          <TabsList aria-label="Ajustes"><TabsTrigger value="cuenta">Cuenta</TabsTrigger><TabsTrigger value="seguridad">Seguridad</TabsTrigger><TabsTrigger value="avisos">Avisos</TabsTrigger></TabsList>
          <TabsContent value="cuenta">Nombre, correo e idioma.</TabsContent><TabsContent value="seguridad">Contraseña y sesiones.</TabsContent><TabsContent value="avisos">Correo y móvil.</TabsContent>
        </Tabs>
        )}
      />
      <Examples />
    </>
  )
}
