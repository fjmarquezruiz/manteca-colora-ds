import { CodeBlock } from "@/components/ui/code-block"

const ts = `// Suma dos importes
export function suma(a: number, b = 0): string {
  const unidad = "€"
  return \`\${a + b} \${unidad}\`
}`

export default function Demo() {
  return (
    <div className="flex w-[480px] max-w-full flex-col gap-4">
      <CodeBlock title="suma.ts" language="ts" lineNumbers code={ts} />
      <CodeBlock language="python" code={'def saludo(nombre: str) -> str:\n    """Devuelve un saludo."""\n    return f"Hola, {nombre}" * 2'} />
      <CodeBlock code="npm install manteca-colora-ui --save-exact --no-audit --no-fund --loglevel=error" />
    </div>
  )
}
