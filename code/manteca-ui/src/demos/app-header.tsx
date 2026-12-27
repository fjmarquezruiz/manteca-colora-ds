import { AppHeader } from "@/components/ui/app-header"
import { NotificationCenter } from "@/components/ui/notification-center"
import { SearchField } from "@/components/ui/search-field"
import { UserMenu } from "@/components/ui/user-menu"
import { sample } from "./notification-center"
import { Example } from "@/docs/example"
import { Playground } from "@/docs/playground"

function Examples() {
  return (
    <div className="min-h-96 w-full">
      <AppHeader
        brand="Manteca"
        contentId="contenido"
        navigation={[
          { label: "Inicio", href: "#inicio", active: true },
          { label: "Productos", items: [{ label: "Analítica", href: "#analitica", description: "Informes y métricas de uso." }, { label: "Automatización", href: "#auto", description: "Flujos sin escribir código." }] },
          { label: "Clientes", href: "#clientes" },
        ]}
        search={<SearchField size="sm" aria-label="Buscar en la aplicación" />}
        actions={
          <>
            <NotificationCenter notifications={sample} onSelect={() => {}} onReadAll={() => {}} />
            <UserMenu name="Ana García" detail="ana@ejemplo.com" onSignOut={() => {}} />
          </>
        }
      />
      <p id="contenido" tabIndex={-1} className="p-4 outline-none">Contenido de la página.</p>
    </div>
  )
}

export default function Demo() {
  return (
    <>
      <Playground
        name="AppHeader"
        controls={{ brand: "Manteca", search: true, actions: false }}
        code={({ brand, search, actions }) => `<AppHeader\n  brand=${JSON.stringify(brand)}\n  navigation={enlaces}${search ? '\n  search={<SearchField size="sm" aria-label="Buscar" />}' : ""}${actions ? '\n  actions={<UserMenu name="Ana García" />}' : ""}\n/>`}
        render={(args) => (
        <AppHeader aria-label="Cabecera de ejemplo" brand={args.brand} navigation={[{ label: "Inicio", href: "#inicio", active: true }, { label: "Clientes", href: "#clientes" }]} search={args.search && <SearchField size="sm" aria-label="Buscar en el ejemplo" />} actions={args.actions && <UserMenu name="Ana García" />} />
        )}
      />
      <Example title="Con avisos y cuenta"><Examples /></Example>
    </>
  )
}
