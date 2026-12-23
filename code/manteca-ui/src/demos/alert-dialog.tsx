import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog"
import { Button } from "@/components/ui/button"

export default function Demo() {
  return (
    <div className="flex flex-wrap gap-3">
      <AlertDialog>
        <AlertDialogTrigger asChild><Button variant="destructive">Eliminar proyecto</Button></AlertDialogTrigger>
        <AlertDialogContent>
          <AlertDialogTitle>¿Eliminar el proyecto?</AlertDialogTitle>
          <AlertDialogDescription>Se borrarán sus archivos. No se puede deshacer.</AlertDialogDescription>
          <AlertDialogFooter><AlertDialogCancel /><AlertDialogAction variant="destructive">Eliminar proyecto</AlertDialogAction></AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
      <AlertDialog>
        <AlertDialogTrigger asChild><Button variant="secondary">Publicar</Button></AlertDialogTrigger>
        <AlertDialogContent size="sm">
          <AlertDialogTitle>¿Publicar los cambios?</AlertDialogTitle>
          <AlertDialogDescription>Los verá todo el equipo.</AlertDialogDescription>
          <AlertDialogFooter><AlertDialogCancel /><AlertDialogAction>Publicar</AlertDialogAction></AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}
