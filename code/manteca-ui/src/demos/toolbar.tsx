import * as React from "react"
import { IconAlignCenter, IconAlignLeft, IconAlignRight, IconArrowBackUp, IconArrowForwardUp, IconBold, IconChevronDown, IconItalic } from "@tabler/icons-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Toolbar, ToolbarButton, ToolbarIconButton, ToolbarSeparator, ToolbarToggleGroup, ToolbarToggleItem } from "@/components/ui/toolbar"
import { Playground } from "@/docs/playground"

function Examples() {
  const [last, setLast] = React.useState("")
  return (
    <div className="flex flex-col items-start gap-4">
      {([["sm", "horizontal"], ["md", "horizontal"], ["lg", "horizontal"], ["sm", "vertical"]] as const).map(([size, orientation]) => (
        <Toolbar key={size + orientation} size={size} orientation={orientation} aria-label={`Formato ${size} ${orientation}`}>
          <ToolbarIconButton aria-label="Deshacer" onClick={() => setLast("deshacer")}><IconArrowBackUp aria-hidden /></ToolbarIconButton>
          <ToolbarIconButton aria-label="Rehacer" disabled><IconArrowForwardUp aria-hidden /></ToolbarIconButton>
          <ToolbarSeparator />
          <ToolbarToggleGroup type="multiple" defaultValue={["bold"]} aria-label="Estilo">
            <ToolbarToggleItem value="bold" aria-label="Negrita"><IconBold aria-hidden /></ToolbarToggleItem>
            <ToolbarToggleItem value="italic" aria-label="Cursiva"><IconItalic aria-hidden /></ToolbarToggleItem>
          </ToolbarToggleGroup>
          <ToolbarSeparator />
          <ToolbarToggleGroup type="single" defaultValue="left" aria-label="Alineación">
            <ToolbarToggleItem value="left" aria-label="Izquierda"><IconAlignLeft aria-hidden /></ToolbarToggleItem>
            <ToolbarToggleItem value="center" aria-label="Centro"><IconAlignCenter aria-hidden /></ToolbarToggleItem>
            <ToolbarToggleItem value="right" aria-label="Derecha"><IconAlignRight aria-hidden /></ToolbarToggleItem>
          </ToolbarToggleGroup>
          {orientation === "horizontal" && (
            <>
              <ToolbarSeparator />
              <DropdownMenu>
                <DropdownMenuTrigger asChild><ToolbarButton>Insertar<IconChevronDown aria-hidden /></ToolbarButton></DropdownMenuTrigger>
                <DropdownMenuContent>
                  <DropdownMenuItem onSelect={() => setLast("tabla")}>Tabla</DropdownMenuItem>
                  <DropdownMenuItem onSelect={() => setLast("imagen")}>Imagen</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
              <ToolbarButton variant="primary" onClick={() => setLast("guardar")}>Guardar</ToolbarButton>
            </>
          )}
        </Toolbar>
      ))}
      <p role="status" className="text-sm">{last}</p>
    </div>
  )
}

export default function Demo() {
  return (
    <>
      <Playground
        name="Toolbar"
        fixed='aria-label="Formato"'
        controls={{ size: { options: ["sm", "md", "lg"], value: "sm" }, orientation: { options: ["horizontal", "vertical"], value: "horizontal" } }}
        body={'<ToolbarIconButton aria-label="Negrita">…</ToolbarIconButton>'}
        render={(args) => (
        <Toolbar aria-label="Barra de ejemplo" {...args}><ToolbarIconButton aria-label="Negrita"><IconBold aria-hidden /></ToolbarIconButton><ToolbarIconButton aria-label="Cursiva"><IconItalic aria-hidden /></ToolbarIconButton><ToolbarSeparator /><ToolbarButton>Insertar</ToolbarButton></Toolbar>
        )}
      />
      <Examples />
    </>
  )
}
