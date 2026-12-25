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
        controls={{ variant: { options: ["default", "line"], value: "default" }, size: { options: ["sm", "md"], value: "md" }, disabledTab: false }}
        slots={["disabledTab"]}
        body={({ disabledTab }) => `<TabsList aria-label="Ajustes">\n    <TabsTrigger value="cuenta">Cuenta</TabsTrigger>\n    <TabsTrigger value="avisos"${disabledTab ? " disabled" : ""}>Avisos</TabsTrigger>\n  </TabsList>\n  <TabsContent value="cuenta">Nombre, correo e idioma.</TabsContent>\n  <TabsContent value="avisos">Correo y móvil.</TabsContent>`}
        render={({ disabledTab, ...args }) => (
        <Tabs defaultValue="cuenta" {...args}>
          <TabsList aria-label="Ajustes"><TabsTrigger value="cuenta">Cuenta</TabsTrigger><TabsTrigger value="avisos" disabled={disabledTab}>Avisos</TabsTrigger></TabsList>
          <TabsContent value="cuenta">Nombre, correo e idioma.</TabsContent><TabsContent value="avisos">Correo y móvil.</TabsContent>
        </Tabs>
        )}
      />
      <Examples />
    </>
  )
}
