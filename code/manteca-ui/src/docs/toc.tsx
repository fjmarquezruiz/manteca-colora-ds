import * as React from "react"
import { Link } from "@/components/ui/link"

type Entry = { id: string; text: string; sub: boolean }

/** Alto de la cabecera fija más un margen: a partir de aquí un apartado cuenta como el actual. */
const offset = 96

/**
 * Índice «En esta página»: los títulos con `data-toc` del panel visible. En ancho va a la derecha
 * y se queda a la vista; por debajo de `xl`, en fila encima del contenido.
 */
export function Toc({ root, tab, base }: { root: React.RefObject<HTMLElement | null>; tab: string; base: string }) {
  const [entries, setEntries] = React.useState<Entry[]>([])
  const [active, setActive] = React.useState("")
  const chosen = React.useRef("")
  // Durante el deslizamiento manda el apartado elegido, no los que van pasando.
  const traveling = React.useRef(0)
  const settle = React.useCallback(() => {
    window.clearTimeout(traveling.current)
    traveling.current = window.setTimeout(() => (traveling.current = 0), 150)
  }, [])

  React.useEffect(() => {
    const headings = [...root.current!.querySelectorAll<HTMLElement>('[role="tabpanel"][data-state="active"] [data-toc]')]
    setEntries(headings.map((h) => ({ id: h.id, text: h.dataset.toc || h.textContent!, sub: h.tagName === "H3" })))
    chosen.current = ""
    const spy = () => {
      if (traveling.current) return settle()
      // Al final de la página los últimos apartados no llegan arriba: cuenta el último.
      const end = window.scrollY > 0 && window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2
      const past = headings.filter((h) => h.getBoundingClientRect().top <= offset)
      if (!end) chosen.current = ""
      setActive(chosen.current || ((end ? headings.at(-1) : (past.at(-1) ?? headings[0]))?.id ?? ""))
    }
    spy()
    const take = () => {
      window.clearTimeout(traveling.current)
      traveling.current = 0
    }
    const inputs = ["wheel", "touchstart", "keydown"] as const
    window.addEventListener("scroll", spy, { passive: true })
    inputs.forEach((i) => window.addEventListener(i, take, { passive: true }))
    return () => {
      take()
      window.removeEventListener("scroll", spy)
      inputs.forEach((i) => window.removeEventListener(i, take))
    }
  }, [root, tab, settle])

  const go = (event: React.MouseEvent, id: string) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey) return
    event.preventDefault()
    history.replaceState(null, "", `#/${base}/${id}`)
    const heading = document.getElementById(id)!
    // El teclado y el lector de pantalla siguen desde el apartado elegido.
    heading.tabIndex = -1
    heading.focus({ preventScroll: true })
    settle()
    heading.scrollIntoView()
    chosen.current = id
    setActive(id)
  }

  if (entries.length < 2) return null
  return (
    <nav aria-label="En esta página" className="flex min-w-0 flex-col gap-2 xl:sticky xl:top-20 xl:col-start-2 xl:row-start-1 xl:max-h-[calc(100svh-(--spacing(24)))] xl:self-start xl:overflow-y-auto xl:p-1">
      <p className="text-xs font-medium text-foreground-subtle">En esta página</p>
      <ul className="flex flex-wrap gap-x-4 gap-y-2 xl:flex-col">
        {entries.map((e) => (
          <li key={e.id} className={e.sub ? "xl:pl-3" : undefined}>
            <Link
              href={`#/${base}/${e.id}`}
              variant="neutral"
              size="sm"
              aria-current={e.id === active ? "location" : undefined}
              className="aria-[current]:font-medium"
              onClick={(event) => go(event, e.id)}
            >
              {e.text}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}
