import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Playground } from "@/docs/playground"

function Examples() {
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

export default function Demo() {
  return (
    <>
      <Playground
        name="Card"
        controls={{ variant: { options: ["outline", "elevated"], value: "outline" }, size: { options: ["sm", "md"], value: "md" }, description: true, footer: true, link: false }}
        slots={["description", "footer", "link"]}
        code={({ description, footer, link }, props) => {
          const header = `<CardHeader>\n    <CardTitle>Plan Equipo</CardTitle>${description ? "\n    <CardDescription>Hasta diez personas.</CardDescription>" : ""}\n  </CardHeader>\n  <CardContent>Se renueva el 1 de enero.</CardContent>`
          if (link) return `<Card asChild${props}>\n  <a href="/plan">\n  ${header.replace(/\n/g, "\n  ")}\n  </a>\n</Card>`
          return `<Card${props}>\n  ${header}${footer ? '\n  <CardFooter>\n    <Button size="sm">Cambiar plan</Button>\n  </CardFooter>' : ""}\n</Card>`
        }}
        render={({ description, footer, link, ...args }) => {
          const header = <><CardHeader><CardTitle>Plan Equipo</CardTitle>{description && <CardDescription>Hasta diez personas.</CardDescription>}</CardHeader><CardContent>Se renueva el 1 de enero.</CardContent></>
          return link ? (
            <Card asChild className="w-full max-w-sm" {...args}><a href="#plan">{header}</a></Card>
          ) : (
            <Card className="w-full max-w-sm" {...args}>{header}{footer && <CardFooter><Button size="sm">Cambiar plan</Button></CardFooter>}</Card>
          )
        }}
      />
      <Examples />
    </>
  )
}
