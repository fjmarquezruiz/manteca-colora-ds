// url=https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2052-964
// source=src/components/ui/dialog.tsx
// component=Dialog
// Generado por scripts/code-connect.mjs: no editar.
import figma from "figma"

const instance = figma.selectedInstance
const title = instance.getString("title")
const description = instance.getString("description")
const vSize = instance.getEnum("size", {"sm":"sm","md":"md","lg":"lg","xl":"xl","fullscreen":"fullscreen"})

export default {
  id: "dialog",
  example: figma.code`<Dialog>
  <DialogTrigger asChild><Button>Invitar</Button></DialogTrigger>
  <DialogContent size="${vSize}">
    <DialogTitle>${title}</DialogTitle>
    <DialogDescription>${description}</DialogDescription>
    <DialogFooter><Button>Enviar invitación</Button></DialogFooter>
  </DialogContent>
</Dialog>`,
  imports: ["import { Button } from \"@/components/ui/button\"","import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogTitle, DialogTrigger } from \"@/components/ui/dialog\""],
  metadata: { nestable: true },
}
