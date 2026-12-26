// url=https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2100-59
// source=src/components/ui/resizable.tsx
// component=Resizable
// Generado por scripts/code-connect.mjs: no editar.
import figma from "figma"


export default {
  id: "resizable",
  example: figma.code`<ResizablePanelGroup orientation="horizontal">
  <ResizablePanel defaultSize="30%">Lista</ResizablePanel>
  <ResizableHandle withHandle aria-label="Cambiar el ancho de la lista" />
  <ResizablePanel>Detalle</ResizablePanel>
</ResizablePanelGroup>`,
  imports: ["import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from \"@/components/ui/resizable\""],
  metadata: { nestable: true },
}
