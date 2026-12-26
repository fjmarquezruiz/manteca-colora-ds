import * as React from "react"
import { IconPackage } from "@tabler/icons-react"
import { Alert } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Field, FieldMessage } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Link } from "@/components/ui/link"

/**
 * Plantilla de inicio de sesión. Sustituye la espera de ejemplo por tu llamada de acceso.
 * Con los datos de ejemplo, cualquier contraseña de menos de 8 caracteres da error de acceso.
 */
export default function LoginTemplate() {
  const [errors, setErrors] = React.useState<{ email?: string; password?: string; access?: boolean }>({})
  const [loading, setLoading] = React.useState(false)

  const submit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)
    const email = String(data.get("email"))
    const password = String(data.get("password"))
    const next = {
      email: /^\S+@\S+\.\S+$/.test(email) ? undefined : "Escribe tu correo, como nombre@ejemplo.com",
      password: password ? undefined : "Escribe tu contraseña",
    }
    setErrors(next)
    const invalid = next.email ? "email" : next.password ? "password" : null
    if (invalid) return (form.elements.namedItem(invalid) as HTMLElement).focus()
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      setErrors({ access: password.length < 8 })
    }, 600)
  }

  return (
    <main className="flex min-h-svh flex-col items-center justify-center gap-6 bg-layer-02 p-4 text-foreground md:p-8">
      <p className="flex flex-col items-center gap-2 font-bold">
        <IconPackage aria-hidden className="size-6" />
        Manteca
      </p>
      <Card className="w-full max-w-sm gap-6">
        <div className="flex flex-col gap-1 text-center">
          <h1 className="text-xl font-bold">Inicia sesión</h1>
          <p className="text-sm text-foreground-subtle">Entra con tu correo y tu contraseña.</p>
        </div>
        {errors.access && (
          <Alert variant="danger" role="alert" title="No hemos podido entrar">
            Revisa el correo y la contraseña.
          </Alert>
        )}
        <form noValidate className="flex flex-col gap-4" onSubmit={submit}>
          <Field>
            <Label>Correo</Label>
            <Input name="email" type="email" autoComplete="username" placeholder="nombre@ejemplo.com" />
            {errors.email && <FieldMessage>{errors.email}</FieldMessage>}
          </Field>
          <Field>
            <Label>Contraseña</Label>
            <Input name="password" type="password" autoComplete="current-password" placeholder="Tu contraseña" />
            {errors.password && <FieldMessage>{errors.password}</FieldMessage>}
          </Field>
          <Link href="#recuperar" size="sm" className="min-h-6 self-end">¿Has olvidado tu contraseña?</Link>
          <Button type="submit" loading={loading}>{loading ? "Entrando…" : "Iniciar sesión"}</Button>
        </form>
      </Card>
      <p className="text-sm text-foreground-subtle">
        ¿No tienes cuenta? <Link href="#registro" size="sm">Crea una</Link>
      </p>
    </main>
  )
}
