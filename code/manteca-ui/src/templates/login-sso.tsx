import * as React from "react"
import { IconArrowLeft, IconShieldLock } from "@tabler/icons-react"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Field, FieldDescription, FieldMessage } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Item, ItemContent, ItemDescription, ItemMedia, ItemTitle } from "@/components/ui/item"
import { Label } from "@/components/ui/label"
import { Link } from "@/components/ui/link"
import { PasswordInput } from "@/components/ui/password-input"
import { Toaster, toast } from "@/components/ui/toast"
import { Brand } from "./app-shell"

/** Dominios con inicio único. Sustitúyelo por la consulta a tu proveedor. */
const organizations: Record<string, { name: string; initials: string }> = {
  "ceramicaalba.com": { name: "Cerámica Alba", initials: "CA" },
}

/**
 * Plantilla de acceso de empresa: primero el correo y, según su dominio, inicio único (SSO) o contraseña.
 * Con los datos de ejemplo, `ana@ceramicaalba.com` usa SSO.
 */
export default function LoginSsoTemplate() {
  const [email, setEmail] = React.useState("")
  const [step, setStep] = React.useState<"email" | "sso" | "password">("email")
  const [error, setError] = React.useState("")
  const [loading, setLoading] = React.useState(false)
  const heading = React.useRef<HTMLHeadingElement>(null)
  const organization = organizations[email.split("@")[1]?.toLowerCase()]

  // Al cambiar de paso, el foco va al título para que se lea dónde estás.
  const moved = React.useRef(false)
  React.useEffect(() => {
    if (moved.current) heading.current?.focus()
    moved.current = true
  }, [step])

  const submit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (step === "email") {
      if (!/^\S+@\S+\.\S+$/.test(email)) {
        setError("Escribe tu correo de trabajo, como nombre@tuempresa.com")
        return (event.currentTarget.elements.namedItem("email") as HTMLElement).focus()
      }
      setError("")
      return setStep(organization ? "sso" : "password")
    }
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      toast.success("Sesión iniciada")
    }, 600)
  }

  return (
    <main className="flex min-h-svh flex-col items-center justify-center gap-6 bg-layer-02 p-4 text-foreground md:p-8">
      <p className="text-xl font-bold"><Brand /></p>
      <Card className="w-full max-w-sm gap-6">
        <div className="flex flex-col gap-1">
          <h1 ref={heading} tabIndex={-1} className="text-xl font-bold outline-none">{step === "password" ? "Escribe tu contraseña" : "Entra en tu empresa"}</h1>
          <p className="text-sm text-muted-foreground">{step === "email" ? "Usa tu correo de trabajo." : email}</p>
        </div>
        <form noValidate className="flex flex-col gap-4" onSubmit={submit}>
          {step === "email" && (
            <Field>
              <Label>Correo de trabajo</Label>
              <FieldDescription>Si tu empresa usa inicio único, te llevamos a él.</FieldDescription>
              <Input name="email" type="email" autoComplete="username" placeholder="nombre@tuempresa.com" value={email} onChange={(e) => setEmail(e.target.value)} />
              {error && <FieldMessage>{error}</FieldMessage>}
            </Field>
          )}
          {step === "sso" && organization && (
            <Item variant="outline">
              <ItemMedia aria-hidden><Avatar><AvatarFallback>{organization.initials}</AvatarFallback></Avatar></ItemMedia>
              <ItemContent>
                <ItemTitle>{organization.name}</ItemTitle>
                <ItemDescription>Entra con la cuenta de tu empresa.</ItemDescription>
              </ItemContent>
            </Item>
          )}
          {step === "password" && (
            <Field>
              <Label>Contraseña</Label>
              <PasswordInput name="password" autoComplete="current-password" required />
            </Field>
          )}
          <Button type="submit" loading={loading}>
            {step === "sso" && <IconShieldLock aria-hidden />}
            {step === "email" ? "Continuar" : step === "sso" ? "Continuar con SSO" : "Iniciar sesión"}
          </Button>
          {step !== "email" && (
            <Button variant="ghost" onClick={() => setStep("email")}><IconArrowLeft aria-hidden />Usar otro correo</Button>
          )}
        </form>
      </Card>
      <p className="text-sm text-muted-foreground">
        ¿No puedes entrar? <Link href="#ayuda">Pide acceso a tu equipo</Link>
      </p>
      <Toaster />
    </main>
  )
}
