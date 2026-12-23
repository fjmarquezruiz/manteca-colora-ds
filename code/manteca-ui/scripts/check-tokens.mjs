/**
 * Compara los colores de globals.css con `code/tokens.figma.json`, la copia de las variables de Figma.
 * También falla si a una variable le falta un modo o su color de Tailwind, o si un componente usa un color suelto.
 */
import { readdirSync, readFileSync } from "node:fs"

const css = readFileSync("src/styles/globals.css", "utf8").replace(/\/\*[\s\S]*?\*\//g, "")
const { colors, withoutCode, aliases } = JSON.parse(readFileSync("../tokens.figma.json", "utf8"))
const failures = []

const block = (selector) => {
  const start = css.indexOf(`\n${selector} {`)
  const body = css.slice(start, css.indexOf("\n}", start))
  return new Map([...body.matchAll(/(--[\w-]+):\s*([^;]+);/g)].map(([, name, value]) => [name, normal(value)]))
}
/** `rgb(12 12 13 / 0.5)` y `#0c0c0d/0.5` pasan a la misma forma. */
function normal(value) {
  const rgb = value.match(/^rgb\((\d+) (\d+) (\d+) \/ ([\d.]+)\)$/)
  if (!rgb) return value.trim().toUpperCase()
  return `#${rgb.slice(1, 4).map((n) => Number(n).toString(16).padStart(2, "0")).join("")}/${Number(rgb[4])}`.toUpperCase()
}

const light = block(":root")
const dark = block(".dark")
light.delete("--radius")

const inFigma = new Set(Object.keys(aliases))
for (const [token, [name, l, d]] of Object.entries(colors)) {
  inFigma.add(name)
  if (!light.has(name)) failures.push(`${token}: ${name} no existe en globals.css`)
  else {
    if (light.get(name) !== l) failures.push(`${token}: en claro, Figma ${l} y ${name} ${light.get(name)}`)
    if (dark.get(name) !== d) failures.push(`${token}: en oscuro, Figma ${d} y ${name} ${dark.get(name)}`)
  }
}
for (const [name, source] of Object.entries(aliases))
  if (light.get(name) !== light.get(source) || dark.get(name) !== dark.get(source)) failures.push(`${name} debe valer lo mismo que ${source}`)
for (const name of light.keys()) {
  if (!inFigma.has(name)) failures.push(`${name} no está en Figma`)
  if (!dark.has(name)) failures.push(`${name} no tiene valor en oscuro`)
  if (!css.includes(`--color-${name.slice(2)}: var(${name})`)) failures.push(`${name} no tiene color de Tailwind`)
}
for (const name of dark.keys()) if (!light.has(name)) failures.push(`${name} no tiene valor en claro`)

const dir = "src/components/ui"
for (const file of readdirSync(dir)) {
  const loose = readFileSync(`${dir}/${file}`, "utf8").match(/\[(?:#[0-9a-f]{3,8}|(?:rgb|hsl|oklch)a?\()|-(?:red|blue|green|gray|neutral|zinc|slate|orange|yellow|amber)-\d{2,3}\b/gi)
  if (loose) failures.push(`${file}: color suelto ${[...new Set(loose)].join(", ")}`)
}

for (const f of failures) console.error(`✗ ${f}`)
console.log(failures.length ? `${failures.length} diferencias.` : `${Object.keys(colors).length} colores iguales en Figma y en código. ${withoutCode.length} de Figma no se usan en código.`)
process.exit(failures.length ? 1 : 0)
