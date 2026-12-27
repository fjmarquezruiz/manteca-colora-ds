import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow, TableFooter } from "@/components/ui/table"
import { Example } from "@/docs/example"
import { Playground } from "@/docs/playground"

const rows = [["Ana Ruiz", "Pagado", "120,00 €"], ["Luis Gil", "Pendiente", "75,50 €"], ["Eva Soto", "Pagado", "310,00 €"]]

function Examples() {
  return (
    <>
      <Example title="Tamaños">
        <div className="flex w-[640px] max-w-full flex-col gap-8">
          {(["sm", "md"] as const).map((size) => (
            <Table key={size} size={size} label={`Facturas ${size}`}>
              <TableCaption>Facturas del último mes.</TableCaption>
              <TableHeader><TableRow><TableHead>Cliente</TableHead><TableHead>Estado</TableHead><TableHead className="text-right">Importe</TableHead></TableRow></TableHeader>
              <TableBody>
                {rows.map(([a, b, c], i) => (
                  <TableRow key={a} data-state={i === 1 ? "selected" : undefined}><TableCell>{a}</TableCell><TableCell>{b}</TableCell><TableCell className="text-right">{c}</TableCell></TableRow>
                ))}
              </TableBody>
            </Table>
          ))}
        </div>
      </Example>
      <Example title="Más ancha que su hueco">
        <div className="flex w-[480px] max-w-full flex-col gap-8">
          <Table label="Tabla ancha">
            <TableHeader><TableRow>{["Referencia", "Cliente", "Dirección de envío", "Método de pago", "Fecha de emisión", "Importe"].map((h) => <TableHead key={h}>{h}</TableHead>)}</TableRow></TableHeader>
            <TableBody><TableRow>{["F-0001", "Ana Ruiz", "Calle Mayor 1", "Bizum", "22/12/2026", "120,00 €"].map((h) => <TableCell key={h} className="whitespace-nowrap">{h}</TableCell>)}</TableRow></TableBody>
          </Table>
        </div>
      </Example>
    </>
  )
}

export default function Demo() {
  return (
    <>
      <Playground
        name="Table"
        fixed='label="Panes"'
        controls={{ size: { options: ["sm", "md"], value: "md" }, caption: false, footer: false }}
        slots={["caption", "footer"]}
        body={({ caption, footer }) => [caption && "<TableCaption>Precios de hoy</TableCaption>", "<TableHeader>\n    <TableRow><TableHead>Pan</TableHead><TableHead>Precio</TableHead></TableRow>\n  </TableHeader>\n  <TableBody>\n    <TableRow><TableCell>Mollete</TableCell><TableCell>1,20 €</TableCell></TableRow>\n  </TableBody>", footer && "<TableFooter>\n    <TableRow><TableCell>Total</TableCell><TableCell>1,20 €</TableCell></TableRow>\n  </TableFooter>"].filter(Boolean).join("\n  ")}
        render={({ size, caption, footer }) => (
        <Table label="Tabla de ejemplo" size={size}>
          {caption && <TableCaption>Precios de hoy</TableCaption>}
          <TableHeader><TableRow><TableHead>Pan</TableHead><TableHead>Precio</TableHead></TableRow></TableHeader>
          <TableBody><TableRow><TableCell>Mollete</TableCell><TableCell>1,20 €</TableCell></TableRow><TableRow><TableCell>Viena</TableCell><TableCell>1,00 €</TableCell></TableRow></TableBody>
          {footer && <TableFooter><TableRow><TableCell>Total</TableCell><TableCell>2,20 €</TableCell></TableRow></TableFooter>}
        </Table>
        )}
      />
      <Examples />
    </>
  )
}
