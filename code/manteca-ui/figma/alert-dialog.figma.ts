// url=https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2052-1172
// source=src/components/ui/alert-dialog.tsx
// component=AlertDialog
// Generado por scripts/code-connect.mjs: no editar.
import figma from "figma"

const instance = figma.selectedInstance
const vSize = instance.getEnum("size", {"sm":"sm","md":"md"})
const vVariant = instance.getEnum("type", {"default":"primary","destructive":"destructive"})

export default {
  id: "alert-dialog",
  example: figma.code`<AlertDialog>
  <AlertDialogTrigger asChild>
    <Button variant="destructive">Borrar proyecto</Button>
  </AlertDialogTrigger>
  <AlertDialogContent size="${vSize}">
    <AlertDialogTitle>¿Borrar el proyecto?</AlertDialogTitle>
    <AlertDialogDescription>No se puede deshacer.</AlertDialogDescription>
    <AlertDialogFooter>
      <AlertDialogCancel />
      <AlertDialogAction variant="${vVariant}">Borrar</AlertDialogAction>
    </AlertDialogFooter>
  </AlertDialogContent>
</AlertDialog>`,
  imports: ["import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogTitle, AlertDialogTrigger } from \"@/components/ui/alert-dialog\"","import { Button } from \"@/components/ui/button\""],
  metadata: { nestable: true },
}
