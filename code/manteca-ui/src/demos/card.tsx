import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Example } from "@/docs/example"
import { Playground } from "@/docs/playground"

function Examples() {
  return (
    <>
      <Example title="Tamaños">
        <div className="grid w-full max-w-3xl items-start gap-6 md:grid-cols-2">
          {(["sm", "md"] as const).map((size) => (
            <Card key={size} size={size}>
              <CardHeader><CardTitle>Plan Equipo</CardTitle><CardDescription>Hasta diez personas.</CardDescription></CardHeader>
              <CardContent>Se renueva el 1 de enero.</CardContent>
              <CardFooter><Button size={size}>Cambiar plan</Button><Button size={size} variant="ghost">Cancelar</Button></CardFooter>
            </Card>
          ))}
        </div>
      </Example>
      <Example title="Toda la tarjeta es un enlace">
        <Card asChild className="w-full max-w-sm">
          <a href="#facturas"><CardHeader><CardTitle>Facturas</CardTitle><CardDescription>Las de los últimos doce meses.</CardDescription></CardHeader></a>
        </Card>
      </Example>
    </>
  )
}

export default function Demo() {
  return (
    <>
      <Playground
        name="Card"
        controls={{ size: { options: ["sm", "md"], value: "md" }, description: true, footer: true, link: false }}
        slots={["description", "footer", "link"]}
        code={({ description, footer, link }, props) => {
          const header = `<CardHeader>\n    <CardTitle>Plan Equipo</CardTitle>${description ? "\n    <CardDescription>Hasta diez personas.</CardDescription>" : ""}\n  </CardHeader>\n  <CardContent>Se renueva el 1 de enero.</CardContent>`
          if (link) return `<Card asChild${props}>\n  <a href="/plan">\n  ${header.replace(/\n/g, "\n  ")}\n  </a>\n</Card>`
          return `<Card${props}>\n  ${header}${footer ? `\n  <CardFooter>\n    <Button${props.includes('size="sm"') ? ' size="sm"' : ""}>Cambiar plan</Button>\n  </CardFooter>` : ""}\n</Card>`
        }}
        render={({ description, footer, link, ...args }) => {
          const header = <><CardHeader><CardTitle>Plan Equipo</CardTitle>{description && <CardDescription>Hasta diez personas.</CardDescription>}</CardHeader><CardContent>Se renueva el 1 de enero.</CardContent></>
          return link ? (
            <Card asChild className="w-full max-w-sm" {...args}><a href="#plan">{header}</a></Card>
          ) : (
            <Card className="w-full max-w-sm" {...args}>{header}{footer && <CardFooter><Button size={args.size === "sm" ? "sm" : "md"}>Cambiar plan</Button></CardFooter>}</Card>
          )
        }}
      />
      <Examples />
    </>
  )
}
