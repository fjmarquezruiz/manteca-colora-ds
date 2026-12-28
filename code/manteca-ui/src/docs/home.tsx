import * as React from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Field, FieldContent, FieldDescription } from "@/components/ui/field"
import { Label } from "@/components/ui/label"
import { Slider } from "@/components/ui/slider"
import { Switch } from "@/components/ui/switch"
import { toast, Toaster } from "@/components/ui/toast"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { components, figma, groups, repository, templateIndex } from "./content"

const spice = (level: number) => (level === 0 ? "Sin pimentón" : level < 40 ? "Suave" : level < 80 ? "Colorá" : "Muy colorá")

/** Un formulario que funciona, para probar el sistema nada más entrar. */
function Breakfast() {
  const [bread, setBread] = React.useState("Mollete")
  const [level, setLevel] = React.useState(60)
  const [toasted, setToasted] = React.useState(true)
  return (
    <Card className="w-full max-w-md">
      <CardHeader><CardTitle>Tu desayuno</CardTitle><CardDescription>Todo lo que tocas aquí es del sistema.</CardDescription></CardHeader>
      <CardContent className="flex flex-col gap-6">
        <ToggleGroup type="single" variant="outline" aria-label="Pan" value={bread} onValueChange={(v) => v && setBread(v)}>
          {["Mollete", "Viena", "Rebanada"].map((b) => <ToggleGroupItem key={b} value={b}>{b}</ToggleGroupItem>)}
        </ToggleGroup>
        <div className="flex flex-col gap-3">
          <div className="flex justify-between text-sm"><span className="font-medium">Pimentón</span><span className="text-muted-foreground">{spice(level)}</span></div>
          <Slider value={[level]} onValueChange={([v]) => setLevel(v)} step={10} thumbLabels={["Pimentón"]} getValueText={spice} />
        </div>
        <Field orientation="horizontal">
          <FieldContent><Label>Pan tostado</Label><FieldDescription>Por las dos caras</FieldDescription></FieldContent>
          <Switch checked={toasted} onCheckedChange={setToasted} />
        </Field>
      </CardContent>
      <CardFooter>
        <Button onClick={() => toast.success("¡Marchando!", { description: `${bread}${toasted ? " con el pan tostado" : ""}. Manteca: ${spice(level).toLowerCase()}.` })}>Pedir</Button>
        <Button variant="ghost" onClick={() => { setBread("Mollete"); setLevel(60); setToasted(true) }}>Empezar de nuevo</Button>
      </CardFooter>
    </Card>
  )
}

/** Portada: la marca en grande, el sistema funcionando y el índice completo. */
export function Home() {
  return (
    <>
      <div className="mx-auto flex max-w-7xl flex-col px-4 md:px-8">
        <div className="grid gap-8 py-12 lg:grid-cols-4">
          {/* La marca ya está en la cabecera: el título queda para el lector de pantalla. */}
          <h1 className="sr-only">Manteca Colora</h1>
          <p className="max-w-sm self-start text-2xl text-muted-foreground lg:col-span-2">Un sistema de diseño para untar en cualquier producto: {components.length} componentes, iconos, tokens y cómo usarlos.</p>
          <div className="flex justify-end lg:col-span-2"><Breakfast /></div>
        </div>
        {groups.map(([group, list], i) => (
          <section key={group} aria-label={group} className="grid gap-4 border-t py-4 lg:grid-cols-4">
            <div className="flex items-baseline gap-3 self-start text-sm lg:pt-2">
              <span className="font-mono text-muted-foreground">{String(i + 1).padStart(2, "0")}</span>
              <h2 className="font-medium">{group}</h2>
              <span className="text-muted-foreground">{list.filter((p) => p !== templateIndex).length}</span>
            </div>
            {/* Cada fila pinta una línea a todo el ancho; el recorte quita la de la primera y lo que sobra por los lados. */}
            <ul className="-ml-1 grid gap-x-4 overflow-clip pl-1 sm:grid-cols-2 lg:col-span-3 lg:grid-cols-3">
              {list.map((p) => (
                <li key={p.path} className="relative before:absolute before:-top-px before:left-0 before:h-px before:w-screen before:bg-border"><a href={`#/${p.path}`} className="mr-1 block rounded-sm py-2 text-sm hover:underline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring">{p.title}</a></li>
              ))}
            </ul>
          </section>
        ))}
        <div className="flex flex-wrap gap-2 py-8">
          <Button asChild variant="secondary"><a href={figma} target="_blank" rel="noreferrer">Abrir en Figma</a></Button>
          <Button asChild variant="secondary"><a href={repository} target="_blank" rel="noreferrer">Ver en GitHub</a></Button>
        </div>
      </div>
      <Toaster />
    </>
  )
}
