import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function Demo() {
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
