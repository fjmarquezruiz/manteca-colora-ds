/**
 * Compara el aspecto de cada demo (claro y oscuro) entre dos compilaciones: `node scripts/check-visual.mjs <dist-antes> <dist-después>`.
 * Deja las capturas «antes», «después» y «diferencia» de lo que cambia en `visual/`. Informa, no falla:
 * quien revisa el PR decide si el cambio es el esperado. Al usar la misma máquina no hay imágenes de referencia que mantener.
 * CHROMIUM_PATH indica un navegador ya instalado.
 */
import { appendFileSync, mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs"
import { resolve } from "node:path"
import pixelmatch from "pixelmatch"
import { chromium } from "playwright-core"
import { PNG } from "pngjs"
import { preview } from "vite"

const [before, after = "dist"] = process.argv.slice(2)
if (!before) throw new Error("Uso: node scripts/check-visual.mjs <dist-antes> [dist-después]")

const serve = (outDir) => preview({ build: { outDir: resolve(outDir) }, preview: { port: 0 }, logLevel: "error" })
const servers = [await serve(before), await serve(after)]
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH })
rmSync("visual", { recursive: true, force: true })
mkdirSync("visual")

async function shot(server, query) {
  const context = await browser.newContext({ viewport: { width: 1280, height: 900 }, reducedMotion: "reduce" })
  const page = await context.newPage()
  // Reloj fijo: calendarios y fechas no cambian entre las dos capturas.
  await page.clock.setFixedTime(new Date("2026-01-15T10:00:00"))
  await page.goto(`${server.resolvedUrls.local[0]}?${query}`, { waitUntil: "networkidle" })
  await page.evaluate(() => document.fonts.ready)
  const image = PNG.sync.read(await page.screenshot({ fullPage: true, animations: "disabled", caret: "hide" }))
  await context.close()
  return image
}

const changed = []
const queue = readdirSync("src/demos").flatMap((file) => {
  const name = file.replace(".tsx", "")
  return [[name, `c=${name}`], [`${name}-oscuro`, `c=${name}&dark`]]
})
const total = queue.length

async function compare([name, query]) {
  const [a, b] = [await shot(servers[0], query), await shot(servers[1], query)]
  const sameSize = a.width === b.width && a.height === b.height
  const diff = sameSize ? new PNG({ width: a.width, height: a.height }) : null
  const pixels = diff ? pixelmatch(a.data, b.data, diff.data, a.width, a.height, { threshold: 0.1 }) : null
  if (pixels === 0) return
  changed.push(`${name}: ${pixels === null ? `tamaño ${a.width}×${a.height} → ${b.width}×${b.height}` : `${pixels} píxeles`}`)
  writeFileSync(`visual/${name}-antes.png`, PNG.sync.write(a))
  writeFileSync(`visual/${name}-despues.png`, PNG.sync.write(b))
  if (diff) writeFileSync(`visual/${name}-diferencia.png`, PNG.sync.write(diff))
}

await Promise.all(Array.from({ length: 4 }, async () => { while (queue.length) await compare(queue.shift()) }))
await browser.close()
for (const server of servers) await server.close()

const summary = changed.length ? `${changed.length} de ${total} capturas cambian:\n\n${changed.sort().map((c) => `- ${c}`).join("\n")}` : `${total} capturas sin cambios.`
console.log(summary)
if (process.env.GITHUB_STEP_SUMMARY) appendFileSync(process.env.GITHUB_STEP_SUMMARY, `## Comparación visual\n\n${summary}\n`)
