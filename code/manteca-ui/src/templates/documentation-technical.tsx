import { Alert } from "@/components/ui/alert"
import { CodeBlock } from "@/components/ui/code-block"
import { Link } from "@/components/ui/link"
import { ScrollArea } from "@/components/ui/scroll-area"
import { DocsPage, DocsSection } from "./page-parts"

const outline = [
  { id: "requisitos", label: "Antes de empezar" },
  { id: "instalar", label: "Instala el paquete" },
  { id: "pedidos", label: "Lee tus pedidos" },
  { id: "respuesta", label: "Respuesta" },
  { id: "siguiente", label: "Siguientes pasos" },
]

const request = `const { Manteca } = await import("@manteca/sdk")

const tienda = new Manteca(process.env.MANTECA_KEY)

const pedidos = await tienda.pedidos.listar({ estado: "pendiente" })`

const response = JSON.stringify(
  {
    total: 2,
    pedidos: [
      { id: "PED-1042", cliente: "Ana García", importe: 48.5, moneda: "EUR", estado: "pendiente", lineas: [{ producto: "Cuenco de gres", unidades: 2 }] },
      { id: "PED-1043", cliente: "Leo Martín", importe: 22, moneda: "EUR", estado: "pendiente", lineas: [{ producto: "Taza naranja", unidades: 1 }] },
    ],
  },
  null,
  2,
)

/** Plantilla de documentación técnica: pasos con código, avisos, una respuesta larga e índice. */
export default function DocumentationTechnicalTemplate() {
  return (
    <DocsPage title="Conecta tu tienda con la API" meta="5 minutos · Actualizado el 28 de diciembre de 2026" outline={outline}>
      <DocsSection id="requisitos" title="Antes de empezar">
        <ul className="flex list-disc flex-col gap-2 pl-5 text-base">
          <li>Node.js 20 o posterior.</li>
          <li>Una tienda activa en Manteca.</li>
          <li>Una clave de API, desde Ajustes.</li>
        </ul>
      </DocsSection>
      <DocsSection id="instalar" title="Instala el paquete">
        <p className="max-w-prose text-base">El paquete trae los tipos y repite las peticiones que fallan por la red.</p>
        <CodeBlock code="npm install @manteca/sdk" language="bash" title="Terminal" />
        <Alert variant="warning" title="La clave da acceso a tus ventas">Guárdala en una variable de entorno y no la subas al repositorio.</Alert>
      </DocsSection>
      <DocsSection id="pedidos" title="Lee tus pedidos">
        <p className="max-w-prose text-base">Pide los pedidos pendientes. Puedes filtrar por estado y por fecha.</p>
        <CodeBlock code={request} language="javascript" title="pedidos.js" lineNumbers />
      </DocsSection>
      <DocsSection id="respuesta" title="Respuesta">
        <p className="max-w-prose text-base">Recibes el total y una lista con las líneas de cada pedido.</p>
        <ScrollArea aria-label="Respuesta de ejemplo" variant="soft" orientation="both" className="h-72 rounded-lg border bg-layer-02">
          <pre className="p-4 font-mono text-sm">{response}</pre>
        </ScrollArea>
      </DocsSection>
      <DocsSection id="siguiente" title="Siguientes pasos">
        <ul className="flex flex-col items-start gap-2">
          <li><Link href="?t=documentation" size="lg">Recibe un aviso con cada venta</Link></li>
          <li><Link href="?t=documentation" size="lg">Actualiza las existencias</Link></li>
          <li><Link href="?t=documentation" size="lg">Límites y errores</Link></li>
        </ul>
      </DocsSection>
    </DocsPage>
  )
}
