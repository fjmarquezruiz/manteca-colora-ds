/**
 * Abre cada demo y las páginas principales del catálogo en Chromium y falla si hay errores de axe, avisos en la consola o desbordamiento a 360 px.
 * Necesita la compilación (`npm run build`). `npm run check:a11y -- field toast` revisa solo esas demos.
 * CHROMIUM_PATH indica un navegador ya instalado.
 */
import { existsSync, readdirSync, readFileSync } from "node:fs"
import AxeBuilder from "@axe-core/playwright"
import { chromium } from "playwright-core"
import { preview } from "vite"

const only = process.argv.slice(2)
const catalog = ["", "fundamentos/colores", "fundamentos/medidas", "fundamentos/tipografia-e-iconos", "guias/sistema", "guias/contribuir", "guias/inventario", "guias/agentes", "guias/plan-de-plantillas", "guias/cambios", "guias/codigo", "componentes/button", "componentes/button/propiedades", "componentes/button/accesibilidad", "componentes/data-table/propiedades", "componentes/toast", "plantillas"]
const templates = readdirSync("src/templates").map((f) => f.replace(".tsx", "")).filter((t) => t !== "app-shell" && t !== "page-parts")
const all = [...templates.map((t) => `t=${t}`), ...templates.map((t) => `catalogo#/plantillas/${t}`), ...readdirSync("src/demos").map((f) => `c=${f.replace(".tsx", "")}`), ...catalog.map((path) => `catalogo#/${path}`)]
const pages = only.length ? all.filter((p) => only.includes(p.replace(/^[ct]=|#.*/g, ""))) : all
if (!pages.length) throw new Error(`No hay demos con ese nombre: ${only.join(", ")}`)

// Reglas de página completa: las demos son piezas sueltas.
const ignored = ["region", "landmark-one-main", "landmark-unique", "page-has-heading-one", "heading-order"]

const server = await preview({ preview: { port: 0 }, logLevel: "error" })
const base = server.resolvedUrls.local[0]
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH })
const failures = []

// Cada ficha tiene su demo y cada demo, su player.
for (const sheet of readdirSync("../../design/componentes")) {
  const demo = `src/demos/${sheet.replace(".md", ".tsx")}`
  if (!existsSync(demo)) failures.push(`${sheet}: falta ${demo}`)
  else if (!readFileSync(demo, "utf8").includes("<Playground")) failures.push(`${demo}: falta el Playground`)
}

async function check(name) {
  for (const dark of [false, true]) {
    const where = `${name}${dark ? " (oscuro)" : ""}`
    const context = await browser.newContext({ viewport: { width: 1280, height: 900 }, reducedMotion: "reduce" })
    const page = await context.newPage()
    page.on("console", (m) => ["error", "warning"].includes(m.type()) && failures.push(`${where}: consola: ${m.text().slice(0, 200)}`))
    page.on("pageerror", (e) => failures.push(`${where}: error: ${e.message.slice(0, 200)}`))
    const [query, hash] = name.split("#")
    await page.goto(`${base}?${query}${dark ? "&dark" : ""}${hash ? `#${hash}` : ""}`, { waitUntil: "networkidle" })
    const { violations } = await new AxeBuilder({ page }).disableRules(ignored).analyze()
    for (const v of violations) failures.push(`${where}: axe ${v.id} (${v.impact}) ×${v.nodes.length}: ${v.nodes[0].html.slice(0, 160)}`)
    if (!dark) {
      await page.setViewportSize({ width: 360, height: 740 })
      // Lo que cambia con matchMedia (Sidebar) se vuelve a dibujar un instante después de cambiar el ancho.
      await page.waitForFunction(() => document.documentElement.scrollWidth <= innerWidth, null, { timeout: 1000 }).catch(() => {})
      const extra = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)
      if (extra > 0) failures.push(`${where}: sobresale ${extra} px a 360 px`)
    }
    await context.close()
  }
}

const queue = [...pages]
await Promise.all(Array.from({ length: 4 }, async () => { while (queue.length) await check(queue.shift()) }))
await browser.close()
await server.close()

for (const f of failures) console.error(`✗ ${f}`)
console.log(failures.length ? `${failures.length} fallos en ${pages.length} páginas.` : `Sin fallos en ${pages.length} páginas, en claro y oscuro.`)
process.exit(failures.length ? 1 : 0)
