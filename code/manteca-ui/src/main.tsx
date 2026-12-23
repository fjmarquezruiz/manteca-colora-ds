import * as React from "react"
import { createRoot } from "react-dom/client"
import App from "./App"
import AppP1 from "./AppP1"
import "./styles/globals.css"

const params = new URLSearchParams(location.search)
if (params.has("dark")) document.documentElement.classList.add("dark")

/** Demos por componente en `src/demos/`: `?c=nombre`. */
const demos = import.meta.glob<{ default: React.ComponentType }>("./demos/*.tsx", { eager: true })
const Demo = demos[`./demos/${params.get("c")}.tsx`]?.default

createRoot(document.getElementById("root")!).render(
  Demo ? (
    <main className="flex min-h-screen flex-col items-start gap-6 bg-background p-4 text-foreground">
      <h1 className="text-xl font-bold">{params.get("c")}</h1>
      <Demo />
    </main>
  ) : params.has("p1") ? <AppP1 /> : <App />
)
