import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog"
import { Button } from "@/components/ui/button"
import { Playground } from "@/docs/playground"

function Examples() {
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

export default function Demo() {
  return (
    <>
      <Playground
        name="AlertDialogContent"
        controls={{ size: { options: ["sm", "md"], value: "md" } }}
        body={'<AlertDialogTitle>¿Salir sin guardar?</AlertDialogTitle>\n  …'}
        render={(args) => (
        <AlertDialog>
          <AlertDialogTrigger asChild><Button>Abrir</Button></AlertDialogTrigger>
          <AlertDialogContent {...args}>
            <AlertDialogTitle>¿Salir sin guardar?</AlertDialogTitle>
            <AlertDialogDescription>Perderás los cambios de esta página.</AlertDialogDescription>
            <AlertDialogFooter><AlertDialogCancel /><AlertDialogAction>Salir</AlertDialogAction></AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
        )}
      />
      <Examples />
    </>
  )
}
