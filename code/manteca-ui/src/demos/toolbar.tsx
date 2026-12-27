import * as React from "react"
import { IconAlignCenter, IconAlignLeft, IconAlignRight, IconArrowBackUp, IconArrowForwardUp, IconBold, IconChevronDown, IconItalic } from "@tabler/icons-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Toolbar, ToolbarButton, ToolbarIconButton, ToolbarSeparator, ToolbarToggleGroup, ToolbarToggleItem } from "@/components/ui/toolbar"
import { Example } from "@/docs/example"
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
        controls={{ size: { options: ["sm", "md", "lg"], value: "sm" }, orientation: { options: ["horizontal", "vertical"], value: "horizontal" }, toggles: false, disabled: false }}
        slots={["toggles", "disabled"]}
        body={({ toggles, disabled }) => {
          const off = disabled ? " disabled" : ""
          return [`<ToolbarIconButton aria-label="Negrita"${off}><IconBold aria-hidden /></ToolbarIconButton>`, toggles && `<ToolbarToggleGroup type="single" aria-label="Alineación">\n    <ToolbarToggleItem value="izquierda" aria-label="Izquierda"${off}><IconAlignLeft aria-hidden /></ToolbarToggleItem>\n    <ToolbarToggleItem value="centro" aria-label="Centro"${off}><IconAlignCenter aria-hidden /></ToolbarToggleItem>\n  </ToolbarToggleGroup>`, "<ToolbarSeparator />", `<ToolbarButton${off}>Insertar</ToolbarButton>`].filter(Boolean).join("\n  ")
        }}
        render={({ toggles, disabled, ...args }) => (
        <Toolbar aria-label="Barra de ejemplo" {...args}>
          <ToolbarIconButton aria-label="Negrita" disabled={disabled}><IconBold aria-hidden /></ToolbarIconButton>
          {toggles && <ToolbarToggleGroup type="single" aria-label="Alineación"><ToolbarToggleItem value="izquierda" aria-label="Izquierda" disabled={disabled}><IconAlignLeft aria-hidden /></ToolbarToggleItem><ToolbarToggleItem value="centro" aria-label="Centro" disabled={disabled}><IconAlignCenter aria-hidden /></ToolbarToggleItem></ToolbarToggleGroup>}
          <ToolbarSeparator />
          <ToolbarButton disabled={disabled}>Insertar</ToolbarButton>
        </Toolbar>
        )}
      />
      <Example title="Tamaños y vertical"><Examples /></Example>
    </>
  )
}
