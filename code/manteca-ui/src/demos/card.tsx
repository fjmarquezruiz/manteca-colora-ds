import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"

export default function Demo() {
  return (
    <div className="grid w-full max-w-3xl gap-6 md:grid-cols-2">
      {(["outline", "elevated"] as const).map((variant) =>
        (["sm", "md"] as const).map((size) => (
          <Card key={variant + size} variant={variant} size={size}>
            <CardHeader><CardTitle>Plan Equipo</CardTitle><CardDescription>Hasta diez personas.</CardDescription></CardHeader>
            <CardContent>Se renueva el 1 de enero.</CardContent>
            <CardFooter><Button size="sm">Cambiar plan</Button><Button size="sm" variant="ghost">Cancelar</Button></CardFooter>
          </Card>
        ))
      )}
      <Card asChild>
        <a href="#facturas"><CardHeader><CardTitle>Facturas</CardTitle><CardDescription>Toda la tarjeta es un enlace.</CardDescription></CardHeader></a>
      </Card>
    </div>
  )
}
