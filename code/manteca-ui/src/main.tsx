import * as React from "react"
import { createRoot } from "react-dom/client"
import "./styles/globals.css"

const params = new URLSearchParams(location.search)
const name = params.get("c")

/** Demos por componente en `src/demos/`: `?c=nombre`. Con `&embed`, sin título ni margen, para el marco del catálogo. */
const demos = import.meta.glob<{ default: React.ComponentType }>("./demos/*.tsx")

/** Plantillas de página en `src/templates/`: `?t=id`. Sin parámetros, el catálogo. */
const templates = import.meta.glob<{ default: React.ComponentType }>(["./templates/*.tsx", "!./templates/app-shell.tsx", "!./templates/page-parts.tsx"])

async function view() {
  const template = templates[`./templates/${params.get("t")}.tsx`]
  if (template) {
    const { default: Template } = await template()
    return <Template />
  }
  const demo = demos[`./demos/${name}.tsx`]
  if (demo) {
    const { default: Demo } = await demo()
    if (params.has("embed")) return <main className="flex flex-col items-start gap-6 p-1"><Demo /></main>
    return (
      <main className="flex min-h-screen flex-col items-start gap-6 bg-background p-4 text-foreground">
        <h1 className="text-xl font-bold">{name}</h1>
        <Demo />
      </main>
    )
  }
  const { default: Page } = await import("./docs/catalog")
  return <Page />
}

if (params.has("dark")) document.documentElement.classList.add("dark")
view().then((page) => createRoot(document.getElementById("root")!).render(page))
