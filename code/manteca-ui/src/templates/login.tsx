import * as React from "react"
import { Alert } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"
import { Field, FieldMessage } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Link } from "@/components/ui/link"
import { PasswordInput } from "@/components/ui/password-input"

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
    <div className="grid min-h-svh bg-background text-foreground lg:grid-cols-5">
      {/* Panel de marca: identidad, sin controles. */}
      <div className="hidden flex-col justify-between bg-brand p-8 text-brand-foreground lg:col-span-2 lg:flex">
        <p className="text-xl font-bold">Manteca</p>
        <p className="max-w-xs text-3xl font-bold text-balance">Tu tienda, en orden.</p>
      </div>
      <main className="flex flex-col items-center justify-center gap-8 p-4 md:p-8 lg:col-span-3">
        <div className="flex w-full max-w-sm flex-col gap-6">
          <p className="mb-2 flex items-center gap-2 text-xl font-bold lg:hidden">
            <span aria-hidden className="size-3 rounded-full bg-brand" />
            Manteca
          </p>
          <div className="flex flex-col gap-1">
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
              <PasswordInput name="password" autoComplete="current-password" placeholder="Tu contraseña" />
              {errors.password && <FieldMessage>{errors.password}</FieldMessage>}
            </Field>
            <Link href="#recuperar" className="min-h-6 self-end">¿Has olvidado tu contraseña?</Link>
            <Button type="submit" loading={loading}>{loading ? "Entrando…" : "Iniciar sesión"}</Button>
          </form>
          <p className="text-sm text-foreground-subtle">
            ¿No tienes cuenta? <Link href="#registro">Crea una</Link>
          </p>
        </div>
      </main>
    </div>
  )
}
