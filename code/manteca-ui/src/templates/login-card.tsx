import * as React from "react"
import { IconBrandApple, IconBrandGoogle } from "@tabler/icons-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Field, FieldMessage } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Link } from "@/components/ui/link"
import { PasswordInput } from "@/components/ui/password-input"
import { Separator } from "@/components/ui/separator"
import { Toaster, toast } from "@/components/ui/toast"
import { Brand } from "./app-shell"

/** Plantilla de acceso en una tarjeta centrada: correo y contraseña, o una cuenta de Google o Apple. */
export default function LoginCardTemplate() {
  const [errors, setErrors] = React.useState<{ email?: string; password?: string }>({})

  const submit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)
    const next = {
      email: /^\S+@\S+\.\S+$/.test(String(data.get("email"))) ? undefined : "Escribe tu correo, como nombre@ejemplo.com",
      password: data.get("password") ? undefined : "Escribe tu contraseña",
    }
    setErrors(next)
    const invalid = next.email ? "email" : next.password ? "password" : null
    if (invalid) return (form.elements.namedItem(invalid) as HTMLElement).focus()
    toast.success("Sesión iniciada")
  }

  return (
    <main className="flex min-h-svh flex-col items-center justify-center gap-6 bg-layer-02 p-4 text-foreground md:p-8">
      <p className="text-xl font-bold"><Brand /></p>
      <Card className="w-full max-w-sm gap-6">
        <div className="flex flex-col gap-1">
          <h1 className="text-xl font-bold">Inicia sesión</h1>
          <p className="text-sm text-muted-foreground">Entra en tu tienda.</p>
        </div>
        <div className="flex flex-col gap-2">
          <Button variant="secondary" onClick={() => toast.info("Conecta aquí el acceso con Google")}><IconBrandGoogle aria-hidden />Continuar con Google</Button>
          <Button variant="secondary" onClick={() => toast.info("Conecta aquí el acceso con Apple")}><IconBrandApple aria-hidden />Continuar con Apple</Button>
        </div>
        <Separator>o con tu correo</Separator>
        <form noValidate className="flex flex-col gap-4" onSubmit={submit}>
          <Field>
            <Label>Correo</Label>
            <Input name="email" type="email" autoComplete="username" placeholder="nombre@ejemplo.com" />
            {errors.email && <FieldMessage>{errors.email}</FieldMessage>}
          </Field>
          <Field>
            <Label>Contraseña</Label>
            <PasswordInput name="password" autoComplete="current-password" placeholder="Tu contraseña" />
            {errors.password && <FieldMessage>{errors.password}</FieldMessage>}
          </Field>
          <Link href="#recuperar" className="min-h-6 self-end">¿Has olvidado tu contraseña?</Link>
          <Button type="submit">Iniciar sesión</Button>
        </form>
        <p className="text-sm text-muted-foreground">
          ¿No tienes cuenta? <Link href="#registro">Crea una</Link>
        </p>
      </Card>
      <p className="max-w-sm text-center text-xs text-muted-foreground">
        Al continuar aceptas las <Link href="#condiciones" size="sm">condiciones</Link> y la <Link href="#privacidad" size="sm">política de privacidad</Link>.
      </p>
      <Toaster />
    </main>
  )
}
