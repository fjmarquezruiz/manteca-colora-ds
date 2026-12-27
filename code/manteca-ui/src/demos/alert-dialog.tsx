import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog"
import { Button } from "@/components/ui/button"
import { Example } from "@/docs/example"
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
        controls={{ size: { options: ["sm", "md"], value: "md" }, action: { options: ["primary", "destructive"], value: "primary" } }}
        slots={["action"]}
        body={({ action }) => `<AlertDialogTitle>¿Salir sin guardar?</AlertDialogTitle>\n  <AlertDialogDescription>Perderás los cambios de esta página.</AlertDialogDescription>\n  <AlertDialogFooter>\n    <AlertDialogCancel />\n    <AlertDialogAction${action === "destructive" ? ' variant="destructive"' : ""}>Salir</AlertDialogAction>\n  </AlertDialogFooter>`}
        render={({ size, action }) => (
        <AlertDialog>
          <AlertDialogTrigger asChild><Button>Abrir</Button></AlertDialogTrigger>
          <AlertDialogContent size={size}>
            <AlertDialogTitle>¿Salir sin guardar?</AlertDialogTitle>
            <AlertDialogDescription>Perderás los cambios de esta página.</AlertDialogDescription>
            <AlertDialogFooter><AlertDialogCancel /><AlertDialogAction variant={action}>Salir</AlertDialogAction></AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
        )}
      />
      <Example title="Destructivo (md) y normal (sm)"><Examples /></Example>
    </>
  )
}
