import * as React from "react"
import { AspectRatio } from "@/components/ui/aspect-ratio"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Field, FieldDescription, FieldMessage } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Link } from "@/components/ui/link"
import { Toaster, toast } from "@/components/ui/toast"
import { Brand, Photo } from "./app-shell"

/** Plantilla de acceso a dos columnas: enlace por correo, sin contraseña, junto a las novedades de la tienda. */
export default function LoginSplitTemplate() {
  const [error, setError] = React.useState("")
  const [sent, setSent] = React.useState("")

  const submit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const input = event.currentTarget.elements.namedItem("email") as HTMLInputElement
    if (!/^\S+@\S+\.\S+$/.test(input.value)) {
      setError("Escribe tu correo, como nombre@ejemplo.com")
      return input.focus()
    }
    setError("")
    setSent(input.value)
  }

  return (
    <main className="flex min-h-svh flex-col items-center justify-center bg-layer-02 p-4 text-foreground md:p-8">
      <Card className="grid w-full max-w-4xl gap-0 overflow-hidden p-0 md:grid-cols-2">
        <div className="flex flex-col justify-between gap-12 p-6 md:p-8">
          <p className="text-xl font-bold"><Brand /></p>
          <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-1">
              <h1 className="text-xl font-bold">{sent ? "Revisa tu correo" : "Entra sin contraseña"}</h1>
              <p aria-live="polite" className="text-sm text-muted-foreground">
                {sent ? `Hemos enviado un enlace a ${sent}. Caduca en 15 minutos.` : "Te enviamos un enlace de un solo uso."}
              </p>
            </div>
            {sent ? (
              <div className="flex flex-wrap gap-2">
                <Button variant="secondary" onClick={() => toast.success("Enlace enviado otra vez")}>Enviar otra vez</Button>
                <Button variant="ghost" onClick={() => setSent("")}>Cambiar correo</Button>
              </div>
            ) : (
              <form noValidate className="flex flex-col gap-4" onSubmit={submit}>
                <Field>
                  <Label>Correo</Label>
                  <FieldDescription>El mismo con el que creaste la tienda.</FieldDescription>
                  <Input name="email" type="email" autoComplete="email" placeholder="nombre@ejemplo.com" />
                  {error && <FieldMessage>{error}</FieldMessage>}
                </Field>
                <Button type="submit">Enviar enlace</Button>
              </form>
            )}
          </div>
          <p className="text-sm text-muted-foreground">
            ¿No tienes cuenta? <Link href="#registro">Crea una</Link>
          </p>
        </div>
        <div className="flex flex-col border-t md:border-t-0 md:border-l">
          <AspectRatio ratio={4 / 3} className="md:flex-1">
            <Photo name="plate" focus={[0.5, 0.6]} />
          </AspectRatio>
          <div className="flex flex-col gap-1 border-t p-6 md:p-8">
            <h2 className="text-base font-bold">Nuevo: recogida en taller</h2>
            <p className="text-sm text-muted-foreground">Tus clientes compran en línea y pasan a por el pedido. Actívalo en Ajustes.</p>
          </div>
        </div>
      </Card>
      <Toaster />
    </main>
  )
}
