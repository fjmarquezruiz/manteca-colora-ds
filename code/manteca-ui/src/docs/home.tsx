import * as React from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Field, FieldContent, FieldDescription } from "@/components/ui/field"
import { Item, ItemContent, ItemDescription, ItemGroup, ItemTitle } from "@/components/ui/item"
import { Label } from "@/components/ui/label"
import { Slider } from "@/components/ui/slider"
import { Switch } from "@/components/ui/switch"
import { toast, Toaster } from "@/components/ui/toast"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { cn } from "@/lib/utils"
import { figma, groups, repository, total } from "./content"
import { TonePicker, useTone } from "./tone"

const spice = (level: number) => (level === 0 ? "Sin pimentón" : level < 40 ? "Suave" : level < 80 ? "Colorá" : "Muy colorá")

/** Un formulario que funciona, para probar el sistema nada más entrar. */
function Breakfast() {
  const [bread, setBread] = React.useState("Mollete")
  const [level, setLevel] = React.useState(60)
  const [toasted, setToasted] = React.useState(true)
  return (
    <Card variant="elevated" className="w-full max-w-md">
      <CardHeader><CardTitle>Tu desayuno</CardTitle><CardDescription>Todo lo que tocas aquí es del sistema.</CardDescription></CardHeader>
      <CardContent className="flex flex-col gap-6">
        <ToggleGroup type="single" size="sm" variant="outline" aria-label="Pan" value={bread} onValueChange={(v) => v && setBread(v)}>
          {["Mollete", "Viena", "Rebanada"].map((b) => <ToggleGroupItem key={b} value={b}>{b}</ToggleGroupItem>)}
        </ToggleGroup>
        <div className="flex flex-col gap-3">
          <div className="flex justify-between text-sm"><span className="font-medium">Pimentón</span><span className="text-foreground-subtle">{spice(level)}</span></div>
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
  const { band } = useTone()
  return (
    <>
      <div className={cn("flex flex-wrap items-center justify-between gap-x-12 gap-y-10 px-4 py-10 transition-colors duration-slow motion-reduce:transition-none md:px-8 md:py-16", band)}>
        <div className="flex min-w-0 flex-col items-start gap-8">
          <h1 className="text-7xl leading-none font-bold tracking-tighter sm:text-8xl xl:text-9xl xl:leading-none">Manteca<br />Colora</h1>
          <p className="max-w-md text-lg">Un sistema de diseño para untar en cualquier producto: {total} componentes, sus tokens y cómo usarlos.</p>
          <div className="flex flex-col gap-2">
            <span aria-hidden className="text-sm font-medium">Dale color</span>
            <TonePicker />
          </div>
        </div>
        <Breakfast />
      </div>
      <div className="mx-auto flex max-w-7xl flex-col gap-12 px-4 py-10 md:px-8 md:py-16">
        {groups.map(([group, list]) => (
          <section key={group} aria-label={group} className="grid gap-4 border-t-2 border-foreground pt-4 lg:grid-cols-4">
            <div className="flex items-baseline justify-between gap-2 lg:flex-col lg:justify-start">
              <h2 className="text-2xl font-bold">{group}</h2>
              <span className="text-sm text-foreground-subtle">{list.length} {group === "Fundamentos" || group === "Guías" ? "páginas" : "componentes"}</span>
            </div>
            <ItemGroup className="grid gap-x-4 sm:grid-cols-2 lg:col-span-3 xl:grid-cols-3">
              {list.map((p) => (
                <Item key={p.path} asChild size="sm" className="h-full items-start">
                  <a href={`#/${p.path}`}><ItemContent><ItemTitle className="text-lg">{p.title}</ItemTitle><ItemDescription className="text-sm group-data-[size=sm]/item:text-sm">{p.summary}</ItemDescription></ItemContent></a>
                </Item>
              ))}
            </ItemGroup>
          </section>
        ))}
        <div className="flex flex-wrap gap-2">
          <Button asChild variant="secondary"><a href={figma} target="_blank" rel="noreferrer">Abrir en Figma</a></Button>
          <Button asChild variant="secondary"><a href={repository} target="_blank" rel="noreferrer">Ver en GitHub</a></Button>
        </div>
      </div>
      <Toaster />
    </>
  )
}
