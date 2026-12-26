"use client"

import * as React from "react"
import { IconCheck, IconCopy } from "@tabler/icons-react"
import { common, createLowlight } from "lowlight"
import { cn } from "@/lib/utils"
import { Button } from "./button"

const lowlight = createLowlight(common)
type Node = ReturnType<typeof lowlight.highlight>["children"][number]
type Token = { text: string; tone?: string }

/** Clases de highlight.js agrupadas en los tokens `syntax-*`. El resto hereda el color del texto. */
const tones: Record<string, string> = {
  keyword: "text-syntax-keyword", "selector-tag": "text-syntax-keyword", name: "text-syntax-keyword",
  string: "text-syntax-string", regexp: "text-syntax-string", addition: "text-syntax-string",
  number: "text-syntax-number", literal: "text-syntax-number", symbol: "text-syntax-number", attr: "text-syntax-number", attribute: "text-syntax-number",
  title: "text-syntax-function", type: "text-syntax-function", built_in: "text-syntax-function", "selector-class": "text-syntax-function", "selector-id": "text-syntax-function",
  comment: "text-foreground-subtle", quote: "text-foreground-subtle", meta: "text-foreground-subtle", deletion: "text-syntax-keyword",
}

/** Aplana el árbol de highlight.js en líneas de tramos con color. */
function toLines(nodes: Node[]) {
  const lines: Token[][] = [[]]
  const walk = (node: Node, tone?: string) => {
    if (node.type === "text") {
      node.value.split("\n").forEach((text, i) => {
        if (i) lines.push([])
        if (text) lines[lines.length - 1].push({ text, tone })
      })
    } else if (node.type === "element") {
      const name = String((node.properties.className as string[] | undefined)?.[0] ?? "").replace("hljs-", "")
      node.children.forEach((child) => walk(child as Node, tones[name] ?? tone))
    }
  }
  nodes.forEach((n) => walk(n))
  return lines
}

export interface CodeBlockProps extends Omit<React.ComponentProps<"figure">, "children"> {
  /** Código que se muestra y se copia. */
  code: string
  /** Lenguaje para colorear (`ts`, `python`, `bash`…). Sin él, o si no se reconoce, va sin color. */
  language?: string
  /** Archivo o lenguaje. Muestra la cabecera y nombra la zona de código. */
  title?: string
  /** Numera las líneas. */
  lineNumbers?: boolean
}

/** Bloque de código con copiar y sintaxis coloreada. */
export function CodeBlock({ code, language, title, lineNumbers, className, ...props }: CodeBlockProps) {
  const [status, setStatus] = React.useState<"" | "ok" | "error">("")
  const timer = React.useRef(0)
  React.useEffect(() => () => window.clearTimeout(timer.current), [])

  const lines = React.useMemo(
    () => toLines(language && lowlight.registered(language) ? lowlight.highlight(language, code).children : [{ type: "text", value: code }]),
    [code, language]
  )

  const copy = async () => {
    window.clearTimeout(timer.current)
    try {
      await navigator.clipboard.writeText(code)
      setStatus("ok")
    } catch {
      setStatus("error")
    }
    timer.current = window.setTimeout(() => setStatus(""), 2000)
  }

  const button = (
    <Button variant="ghost" size="icon-sm" aria-label="Copiar código" className={cn("shrink-0", !title && "absolute top-1 right-1 bg-layer-02")} onClick={copy}>
      {status === "ok" ? <IconCheck aria-hidden /> : <IconCopy aria-hidden />}
    </Button>
  )

  return (
    <figure data-slot="code-block" className={cn("relative w-full min-w-0 overflow-hidden rounded-lg border bg-layer-02 text-sm", className)} {...props}>
      {title && (
        <figcaption className="flex items-center justify-between gap-2 border-b py-1 pr-1 pl-4">
          <span className="truncate font-medium">{title}</span>
          {button}
        </figcaption>
      )}
      <pre tabIndex={0} role="region" aria-label={title ? `Código: ${title}` : language ? `Código ${language}` : "Código"} dir="ltr" className={cn("overflow-x-auto p-4 font-mono outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset", !title && "pr-12")}>
        <code>
          {lines.map((line, i) => (
            <React.Fragment key={i}>
              {lineNumbers && (
                <span aria-hidden className="mr-4 inline-block w-6 text-right text-foreground-subtle select-none">
                  {i + 1}
                </span>
              )}
              {line.map((t, j) => (
                <span key={j} className={t.tone}>
                  {t.text}
                </span>
              ))}
              {i < lines.length - 1 && "\n"}
            </React.Fragment>
          ))}
        </code>
      </pre>
      {!title && button}
      <span role="status" className="sr-only">
        {status === "ok" ? "Código copiado" : status === "error" ? "No se pudo copiar" : ""}
      </span>
    </figure>
  )
}
