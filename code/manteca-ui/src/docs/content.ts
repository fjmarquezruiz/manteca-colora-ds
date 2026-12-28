/** Lee la documentación del repositorio. El catálogo no guarda ninguna copia. */
import changelog from "../../../../CHANGELOG.md?raw"
import design from "../../../../design.md?raw"
import inventory from "../../../../inventario/componentes.md?raw"
import plan from "../../../../inventario/plantillas.md?raw"
import readme from "../../README.md?raw"

const files = import.meta.glob<string>("../../../../design/**/*.md", { query: "?raw", import: "default", eager: true })

/** Markdown por su ruta en el repositorio. */
const docs: Record<string, string> = {
  "design.md": design,
  "inventario/componentes.md": inventory,
  "inventario/plantillas.md": plan,
  "CHANGELOG.md": changelog,
  "code/manteca-ui/README.md": readme,
  ...Object.fromEntries(Object.entries(files).map(([file, text]) => [file.replace("../../../../", ""), text])),
}

export const repository = "https://github.com/fjmarquezruiz/manteca-colora-ds"
export const figma = design.match(/\((https:\/\/www\.figma\.com[^)]+)\)/)![1]

export type Page = {
  /** Dirección en el catálogo: `#/componentes/button`. */
  path: string
  title: string
  /** Archivo del repositorio. */
  file: string
  group: string
  /** Texto breve, en Markdown. */
  summary: string
  /** Nombre de la demo, solo en componentes. */
  demo?: string
  /** Archivo de `src/templates/`, solo en plantillas. */
  template?: string
  /** Con la que se filtra en el índice de plantillas. */
  category?: string
}

const cells = (row: string) => row.split("|").slice(1, -1).map((c) => c.trim())

/** Grupo y uso de cada componente, en el orden del inventario. */
const listed = inventory.split(/^## /m).slice(1).flatMap((section) => {
  const group = section.split("\n")[0].replace(/ \(.*\)/, "")
  if (!section.includes("\n| Componente |")) return []
  return section.split("\n").filter((l) => /^\| (?!Componente|---)/.test(l)).map((l) => {
    const [name, summary] = cells(l)
    return { name: name.split(" / ")[0], group, summary }
  })
})
/** Ficha de cada componente, de la tabla de `design.md`. */
const sheets = new Map(
  design.split("\n").flatMap((l) => {
    const sheet = l.match(/^\| ([^|]+?) \|.*\((design\/componentes\/([\w-]+)\.md)\) \|$/)
    return sheet ? [[sheet[1], { file: sheet[2], slug: sheet[3] }] as const] : []
  })
)

/** Componentes del inventario, incluido Icon. */
export const total = listed.length

export const components: Page[] = listed.flatMap(({ name, group, summary }) => {
  if (name === "Icon") return [] // Tiene su página en Fundamentos.
  const sheet = sheets.get(name)
  if (!sheet) {
    console.warn(`${name} está en el inventario y no en la tabla de design.md`)
    return []
  }
  return [{ path: `componentes/${sheet.slug}`, title: name, file: sheet.file, group, summary, demo: sheet.slug }]
})

export const foundations: Page[] = [
  { path: "fundamentos/colores", title: "Colores", file: "design/tokens.md", group: "Fundamentos", summary: "Tokens de color en claro y oscuro" },
  { path: "fundamentos/medidas", title: "Medidas y efectos", file: "design/tokens.md", group: "Fundamentos", summary: "Espaciado, radios, bordes, sombras y animación" },
  { path: "fundamentos/layout", title: "Layout", file: "design/layout.md", group: "Fundamentos", summary: "Cuadrícula, espaciado, alineación y puntos de corte" },
  { path: "fundamentos/tipografia-e-iconos", title: "Tipografía e iconos", file: "design/tipografia-e-iconos.md", group: "Fundamentos", summary: "Fuentes, estilos de texto e iconos" },
]
export const guides: Page[] = [
  { path: "guias/sistema", title: "Reglas y estado", file: "design.md", group: "Guías", summary: "Reglas del sistema, organización y pendientes" },
  { path: "guias/usar-en-otros-proyectos", title: "Usar en otros proyectos", file: "design/usar-en-otros-proyectos.md", group: "Guías", summary: "Instalar y personalizar el sistema" },
  { path: "guias/agentes", title: "Agentes", file: "design/agentes.md", group: "Guías", summary: "AGENTS.md y la skill de diseño" },
  { path: "guias/contribuir", title: "Contribuir", file: "design/contribuir.md", group: "Guías", summary: "Cómo crear o modificar un componente" },
  { path: "guias/inventario", title: "Inventario", file: "inventario/componentes.md", group: "Guías", summary: "Componentes, para qué sirven y referencias" },
  { path: "guias/plan-de-plantillas", title: "Plan de plantillas", file: "inventario/plantillas.md", group: "Guías", summary: "Las 58 plantillas, por fases" },
  { path: "guias/cambios", title: "Registro de cambios", file: "CHANGELOG.md", group: "Guías", summary: "Qué cambia en cada versión" },
  { path: "guias/codigo", title: "Proyecto en código", file: "code/manteca-ui/README.md", group: "Guías", summary: "Instalación, demos y comprobaciones" },
]
/** Categoría de cada plantilla, de la columna del plan. */
const categories = new Map([...plan.matchAll(/^\| [^|]+ \| `([\w-]+)` \| ([^|]+?) \|/gm)].map((m) => [m[1], m[2]]))

/** Plantillas de página, de la tabla de `design.md`. */
export const templates: Page[] = design.split("\n").flatMap((l) => {
  const row = l.match(/^\| ([^|]+?) \|.*\((design\/plantillas\/([\w-]+)\.md)\) \|$/)
  return row ? [{ path: `plantillas/${row[3]}`, title: row[1], file: row[2], group: "Plantillas", summary: "Plantilla de página", template: row[3], category: categories.get(row[3]) ?? "Otras" }] : []
})

export const templateIndex: Page = { path: "plantillas", title: "Todas las plantillas", file: "design.md", group: "Plantillas", summary: "Pantallas completas para partir de ellas. Filtra por una o varias categorías." }

export const pages = [...foundations, ...guides, ...components, templateIndex, ...templates]

/** Páginas agrupadas, en orden. */
export const groups = [...Map.groupBy(pages, (p) => p.group)]

const spanish: Record<string, string> = {
  Overview: "Resumen", Colors: "Color", Typography: "Tipografía", Layout: "Maquetación", "Elevation & Depth": "Elevación",
  Shapes: "Formas", "Motion & Micro-interaction": "Movimiento", "Voice & Content Strategy": "Voz y contenido",
  Components: "Componentes", "Do's and Don'ts": "Qué hacer y qué evitar",
}

/** Bloques de una ficha: enlaces, resumen y resto. Las demás guías solo pierden el título. */
export function read(page: Page) {
  // El YAML inicial de `design.md` es para agentes: el catálogo no lo muestra.
  let text = docs[page.file].replace(/^---\n[\s\S]*?\n---\n/, "").trim()
  // `design.md` usa los títulos en inglés que pide su formato y habla a los agentes: aquí, en español y sin esas notas.
  if (page.file === "design.md") {
    text = text.replace(/^## (.+)$/gm, (line, title: string) => (title in spanish ? `## ${spanish[title]}` : line)).replace(/^(Este archivo es el índice|Los tokens van en el YAML).*\n\n/gm, "")
  }
  const blocks = text.split(/\n{2,}/)
  if (!page.demo && !page.template) return { body: blocks.slice(1).join("\n\n") }
  return { links: blocks[1], lead: blocks[2], body: blocks.slice(3).join("\n\n") }
}

/** Secciones `##` cuyo título cumple la condición. */
export const sections = (body: string, keep: (title: string) => boolean) =>
  body.split(/^(?=## )/m).filter((s) => keep(s.startsWith("## ") ? s.slice(3).split("\n")[0] : "")).join("")

/** Ancla de un título, igual que en GitHub. */
export const slug = (text: string) => text.trim().toLowerCase().replace(/[^\p{L}\p{N}\s_-]/gu, "").replace(/\s/g, "-")

/** Convierte un enlace de un documento en una dirección del catálogo o, si no es una página, de GitHub. */
export function resolve(href: string, from: string) {
  if (/^[a-z]+:/i.test(href)) return href
  const { pathname, hash } = new URL(href, `https://repo/${from}`)
  const file = decodeURIComponent(pathname.slice(1))
  const page = pages.find((p) => p.file === file)
  if (page) return `#/${page.path}${hash && `/${hash.slice(1)}`}`
  return `${repository}/${file.endsWith("/") ? "tree" : "blob"}/main/${file}${hash}`
}
