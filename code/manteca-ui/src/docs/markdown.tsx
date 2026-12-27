import * as React from "react"
import ReactMarkdown, { type Components } from "react-markdown"
import remarkGfm from "remark-gfm"
import { CodeBlock } from "@/components/ui/code-block"
import { Link } from "@/components/ui/link"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { resolve, slug } from "./content"

type Node = { type: string; value?: string; tagName?: string; children?: Node[] }
const text = (node?: Node): string => node?.value ?? node?.children?.map(text).join("") ?? ""
const find = (node: Node | undefined, tag: string): Node[] =>
  node?.children?.flatMap((c) => (c.tagName === tag ? [c] : find(c, tag))) ?? []

const base: Components = {
  h1: () => null,
  h2: ({ node, children }) => <h2 id={slug(text(node as Node))} data-toc="" className="rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring mt-8 scroll-mt-20 border-t pt-8 text-lg font-bold first:mt-0 first:border-t-0 first:pt-0">{children}</h2>,
  h3: ({ node, children }) => <h3 id={slug(text(node as Node))} className="mt-4 scroll-mt-20 text-base font-bold">{children}</h3>,
  p: ({ children }) => <p className="max-w-prose">{children}</p>,
  ul: ({ children }) => <ul className="flex max-w-prose list-disc flex-col gap-2 pl-5">{children}</ul>,
  ol: ({ children }) => <ol className="flex max-w-prose list-decimal flex-col gap-2 pl-5">{children}</ol>,
  li: ({ children }) => <li className="[&>ul]:mt-2">{children}</li>,
  strong: ({ children }) => <strong className="font-bold">{children}</strong>,
  // Los tokens saltan de línea tras una barra, no a mitad de palabra.
  code: ({ children }) => <code className="rounded-sm bg-muted px-1 font-mono text-sm wrap-break-word text-foreground">{typeof children === "string" ? children.split(/(?<=[/_])/).flatMap((part, i) => (i ? [<wbr key={i} />, part] : part)) : children}</code>,
  pre: ({ node }) => {
    const code = find(node as Node, "code")[0] as Node & { properties?: { className?: string[] } }
    return <CodeBlock code={text(code).trimEnd()} language={code.properties?.className?.[0]?.replace("language-", "")} className="text-xs [&_pre]:whitespace-pre-wrap [&_pre]:wrap-break-word" />
  },
  table: ({ node, children }) => <Table label={`Tabla: ${find(node as Node, "th").map(text).join(", ")}`}>{children}</Table>,
  thead: ({ children }) => <TableHeader>{children}</TableHeader>,
  tbody: ({ children }) => <TableBody>{children}</TableBody>,
  tr: ({ children }) => <TableRow>{children}</TableRow>,
  th: ({ children }) => <TableHead>{children}</TableHead>,
  // En móvil la primera columna se queda a la vista mientras se desplaza el resto.
  td: ({ children }) => <TableCell className="py-2 max-sm:first:sticky max-sm:first:left-0 max-sm:first:z-10 max-sm:first:bg-inherit">{children}</TableCell>,
}

/** Markdown del repositorio con los componentes del sistema. `inline` quita el párrafo, para usarlo dentro de otro texto. */
export function Markdown({ children, file, inline }: { children: string; file: string; inline?: boolean }) {
  const components = React.useMemo<Components>(
    () => ({
      ...base,
      a: ({ href = "", children }) => <Link href={resolve(href, file)} className="inline text-[length:inherit] wrap-anywhere">{children}</Link>,
      ...(inline && { p: ({ children }: { children?: React.ReactNode }) => <>{children}</> }),
    }),
    [file, inline]
  )
  const content = <ReactMarkdown remarkPlugins={[remarkGfm]} components={components}>{children}</ReactMarkdown>
  return inline ? content : <div className="flex min-w-0 flex-col gap-4 text-base">{content}</div>
}
