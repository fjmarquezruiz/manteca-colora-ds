import { IconDownload, IconPlus } from "@tabler/icons-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { CodeBlock } from "@/components/ui/code-block"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { DocsPage, DocsSection } from "./page-parts"

const outline = [
  { id: "uso", label: "Uso" },
  { id: "practicas", label: "Buenas prácticas" },
  { id: "variantes", label: "Variantes" },
  { id: "accesibilidad", label: "Accesibilidad" },
]

const practices = [
  { yes: true, text: "Una sola acción primaria en cada vista." },
  { yes: true, text: "Verbo y objeto en el texto: «Guardar cambios»." },
  { yes: false, text: "Usar un botón para ir a otra página: para eso está el enlace." },
  { yes: false, text: "Esconder el texto de una acción que no se entiende solo con el icono." },
]

const variants = [
  { name: "primary", use: "La acción principal de la vista." },
  { name: "secondary", use: "Acciones alternativas, junto a la principal." },
  { name: "ghost", use: "Acciones discretas y barras de herramientas." },
  { name: "destructive", use: "Solo lo que borra y no se puede deshacer." },
]

const code = `<div className="flex flex-wrap gap-2">
  <Button>Guardar cambios</Button>
  <Button variant="secondary">Cancelar</Button>
</div>`

/** Plantilla de documentación de diseño: la ficha de un componente, con muestra, normas e índice. */
export default function DocumentationDesignTemplate() {
  return (
    <DocsPage title="Botón" meta="Actualizado el 28 de diciembre de 2026" outline={outline}>
      <Tabs defaultValue="muestra" variant="line" size="sm">
        <TabsList aria-label="Ejemplo">
          <TabsTrigger value="muestra">Muestra</TabsTrigger>
          <TabsTrigger value="codigo">Código</TabsTrigger>
        </TabsList>
        <TabsContent value="muestra">
          <div className="flex min-h-64 flex-wrap items-center justify-center gap-2 rounded-lg bg-layer-02 p-6">
            <Button><IconPlus aria-hidden />Nuevo producto</Button>
            <Button variant="secondary"><IconDownload aria-hidden />Exportar</Button>
            <Button variant="ghost">Cancelar</Button>
          </div>
        </TabsContent>
        <TabsContent value="codigo">
          <CodeBlock code={code} language="xml" title="ejemplo.tsx" />
        </TabsContent>
      </Tabs>
      <DocsSection id="uso" title="Uso">
        <p className="max-w-prose text-base">Un botón ejecuta una acción: guardar, enviar, borrar o abrir algo en la misma página. Si lo que hace es llevar a otro sitio, usa un enlace.</p>
      </DocsSection>
      <DocsSection id="practicas" title="Buenas prácticas">
        <Table label="Buenas prácticas">
          <TableHeader>
            <TableRow>
              <TableHead>Guía</TableHead>
              <TableHead>Práctica</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {practices.map((p) => (
              <TableRow key={p.text}>
                <TableCell><Badge variant={p.yes ? "success" : "danger"}>{p.yes ? "Sí" : "No"}</Badge></TableCell>
                <TableCell className="whitespace-normal">{p.text}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </DocsSection>
      <DocsSection id="variantes" title="Variantes">
        <Table label="Variantes">
          <TableHeader>
            <TableRow>
              <TableHead>Variante</TableHead>
              <TableHead>Cuándo</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {variants.map((v) => (
              <TableRow key={v.name}>
                <TableCell className="font-mono">{v.name}</TableCell>
                <TableCell className="whitespace-normal">{v.use}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </DocsSection>
      <DocsSection id="accesibilidad" title="Accesibilidad">
        <ul className="flex max-w-prose list-disc flex-col gap-2 pl-5 text-base">
          <li>Se activa con Enter y con la barra espaciadora.</li>
          <li>Un botón solo con icono lleva <code className="font-mono text-sm">aria-label</code>.</li>
          <li>El anillo de foco se ve siempre al navegar con teclado.</li>
        </ul>
      </DocsSection>
    </DocsPage>
  )
}
