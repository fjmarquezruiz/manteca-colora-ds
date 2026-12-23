import { CodeBlock } from "@/components/ui/code-block"
import { Playground } from "@/docs/playground"

const snippets = { ts: "const pan: string = \"mollete\"", python: "pan = \"mollete\"", bash: "echo \"mollete\"", css: ".pan { color: orange; }" }

const ts = `// Suma dos importes
export function suma(a: number, b = 0): string {
  const unidad = "€"
  return \`\${a + b} \${unidad}\`
}`

function Examples() {
  return (
    <div className="flex w-[480px] max-w-full flex-col gap-4">
      <CodeBlock title="suma.ts" language="ts" lineNumbers code={ts} />
      <CodeBlock language="python" code={'def saludo(nombre: str) -> str:\n    """Devuelve un saludo."""\n    return f"Hola, {nombre}" * 2'} />
      <CodeBlock code="npm install manteca-colora-ui --save-exact --no-audit --no-fund --loglevel=error" />
    </div>
  )
}

export default function Demo() {
  return (
    <>
      <Playground
        name="CodeBlock"
        controls={{ language: { options: ["ts", "python", "bash", "css"], value: "ts" }, title: "ejemplo", lineNumbers: false }}
        code={({ language, title, lineNumbers }) => `<CodeBlock language="${language}"${title && ` title=${JSON.stringify(title)}`}${lineNumbers ? " lineNumbers" : ""} code={codigo} />`}
        render={(args) => (
        <CodeBlock className="max-w-md" code={snippets[args.language]} {...args} title={args.title || undefined} />
        )}
      />
      <Examples />
    </>
  )
}
