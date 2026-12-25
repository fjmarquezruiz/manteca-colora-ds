import * as React from "react"
import { Breadcrumb, BreadcrumbEllipsis, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Playground } from "@/docs/playground"

function Examples() {
  return (
    <div className="flex flex-col gap-6">
      {(["sm", "md"] as const).map((size) => (
        <React.Fragment key={size}>
          <Breadcrumb size={size} aria-label={`Miga de pan ${size}`}>
            <BreadcrumbList>
              <BreadcrumbItem><BreadcrumbLink href="#inicio">Inicio</BreadcrumbLink></BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem><BreadcrumbLink href="#componentes">Componentes</BreadcrumbLink></BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem><BreadcrumbPage>Breadcrumb</BreadcrumbPage></BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
          <Breadcrumb size={size} aria-label={`Ruta colapsada ${size}`}>
            <BreadcrumbList>
              <BreadcrumbItem><BreadcrumbLink href="#inicio">Inicio</BreadcrumbLink></BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild><BreadcrumbEllipsis /></DropdownMenuTrigger>
                  <DropdownMenuContent>
                    <DropdownMenuItem asChild><a href="#productos">Productos</a></DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem><BreadcrumbLink href="#componentes">Componentes</BreadcrumbLink></BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem><BreadcrumbPage>Una página con un título bastante largo</BreadcrumbPage></BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </React.Fragment>
      ))}
    </div>
  )
}

export default function Demo() {
  return (
    <>
      <Playground
        name="Breadcrumb"
        controls={{ size: { options: ["sm", "md"], value: "md" }, ellipsis: false }}
        slots={["ellipsis"]}
        body={({ ellipsis }) => `<BreadcrumbList>\n    <BreadcrumbItem><BreadcrumbLink href="/clientes">Clientes</BreadcrumbLink></BreadcrumbItem>\n    <BreadcrumbSeparator />${ellipsis ? '\n    <BreadcrumbItem><BreadcrumbEllipsis aria-label="Más niveles" /></BreadcrumbItem>\n    <BreadcrumbSeparator />' : ""}\n    <BreadcrumbItem><BreadcrumbPage>Ana García</BreadcrumbPage></BreadcrumbItem>\n  </BreadcrumbList>`}
        render={({ size, ellipsis }) => (
        <Breadcrumb aria-label="Ruta de ejemplo" size={size}>
          <BreadcrumbList>
            <BreadcrumbItem><BreadcrumbLink href="#clientes">Clientes</BreadcrumbLink></BreadcrumbItem><BreadcrumbSeparator />
            {ellipsis && <><BreadcrumbItem><BreadcrumbEllipsis aria-label="Más niveles" /></BreadcrumbItem><BreadcrumbSeparator /></>}
            <BreadcrumbItem><BreadcrumbPage>Ana García</BreadcrumbPage></BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
        )}
      />
      <Examples />
    </>
  )
}
