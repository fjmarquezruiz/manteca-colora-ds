/**
 * Compara `code/structure.figma.json` (variantes y medidas de Figma) con el código:
 * - cada propiedad de variante tiene una prop con los mismos valores (lo comprueba `tsc`);
 * - espaciado, radios, breakpoints, contenedores, texto y movimiento valen lo mismo que en Tailwind.
 * Un set o una propiedad nuevos en Figma fallan hasta declararlos aquí. La copia se regenera con `export-figma.js`.
 */
import { execFileSync } from "node:child_process"
import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs"
import { map } from "./figma-map.mjs"

const { sets, tokens } = JSON.parse(readFileSync("../structure.figma.json", "utf8"))
const failures = []

// Propiedades que no son props: estados de interacción o cosas que en código salen del contenido o del ancho.
const visual = ["state", "viewport", "filled", "selected", "open", "checked", "position", "expanded", "unread", "applied", "selection", "control", "marker"]

// Ejes sin prop porque el código los resuelve componiendo (ver los comentarios de arriba).
const composed = ["_ButtonFocusRing", "Button.size", "IconButton.size", "Button Group.type", "Button Group.size", "Input Group.addon", "Slider.type", "Breadcrumb Item.type", "Breadcrumb.collapsed", "Navigation Menu Item.type", "Pagination Item.type", "Step.status", "Avatar.type", "Chart.series", "Choice Card.type", "Separator.type", "Table Cell.type", "Table Cell.align", "Table Cell.size", "Table Row.size", "Tree Item.type", "Tree Branch.type", "Tree View.showLines", "Tree View.showIcons", "Aspect Ratio.ratio", "Resizable.orientation", "Code Block.showHeader", "Code Block.showLineNumbers", "Code Block.showHighlight", "Message Scroller.position", "Questionnaire.type", "Page Header.type", "Filter Bar.size", "User Menu Content.type", "Sidebar Item.collapsed", "Sidebar.collapsed"]

const checks = []
const check = (label, [file, name], prop, values) => checks.push({ label, file, name, prop, values })
for (const [set, axes] of Object.entries(sets)) {
  if (composed.includes(set)) continue
  if (!map[set]) { failures.push(`${set}: set nuevo en Figma sin declarar en check-figma.mjs`); continue }
  for (const [axis, values] of Object.entries(axes)) {
    const rule = map[set][axis]
    if (!rule) {
      if (!visual.includes(axis) && !composed.includes(`${set}.${axis}`)) failures.push(`${set}: la propiedad ${axis} no está declarada en check-figma.mjs`)
      continue
    }
    const [component, prop, { skip = [], extra = [], map: rename = {} } = {}] = rule
    check(`${set}.${axis}`, component, prop, [...values.filter((v) => !skip.includes(v)).map((v) => rename[v] ?? v), ...extra])
  }
}
for (const set of Object.keys(map)) if (!sets[set]) failures.push(`${set}: ya no está en Figma`)
check("Button.size + IconButton.size", ["button", "Button"], "size", [...sets.Button.size, ...sets.IconButton.size.map((s) => `icon-${s}`)])

const out = "tmp-figma"
rmSync(out, { recursive: true, force: true })
mkdirSync(out)
const lines = [
  `import type * as React from "react"`,
  ...[...new Set(checks.map((c) => `import type { ${c.name} } from "@/components/ui/${c.file}"`))],
  `type Values<T, K extends keyof T> = Extract<NonNullable<T[K]>, string>`,
  `type Same<Figma, Code> = [Exclude<Figma, Code>, Exclude<Code, Figma>] extends [never, never] ? true : { soloEnFigma: Exclude<Figma, Code>; soloEnCodigo: Exclude<Code, Figma> }`,
]
const first = lines.length
for (const [i, c] of checks.entries())
  lines.push(`export const c${i}: Same<${c.values.map((v) => JSON.stringify(v)).join(" | ")}, Values<React.ComponentProps<typeof ${c.name}>, ${JSON.stringify(c.prop)}>> = true`)
writeFileSync(`${out}/variants.tsx`, lines.join("\n"))
writeFileSync(`${out}/tsconfig.json`, JSON.stringify({ extends: "../tsconfig.json", compilerOptions: { paths: { "@/*": ["../src/*"] } }, include: ["variants.tsx"] }))
try {
  execFileSync("npx", ["tsc", "-p", `${out}/tsconfig.json`, "--pretty", "false"], { stdio: "pipe" })
} catch (error) {
  for (const line of String(error.stdout).trim().split("\n")) {
    const n = Number(line.match(/variants\.tsx\((\d+),/)?.[1])
    const c = checks[n - first - 1]
    failures.push(c ? `${c.label}: Figma [${c.values.join(", ")}] no coincide con ${c.name}.${c.prop}` : line)
  }
}

// Medidas: el valor de globals.css manda sobre el de Tailwind.
const theme = readFileSync("node_modules/tailwindcss/theme.css", "utf8") + readFileSync("src/styles/globals.css", "utf8")
const variable = (name) => [...theme.matchAll(new RegExp(`${name}:\\s*([^;]+);`, "g"))].at(-1)?.[1].trim()
const px = (value) => {
  if (value === undefined) return undefined
  const calc = value.match(/^calc\(([\d.]+) \/ ([\d.]+)\)$/)
  if (calc) return calc[1] / calc[2]
  return value.endsWith("rem") ? parseFloat(value) * 16 : value.endsWith("ms") ? parseFloat(value) : value.endsWith("px") ? parseFloat(value) : value
}
for (const [token, figma] of Object.entries(tokens)) {
  const [group, a, b] = token.split("/")
  let code
  if (group === "space") code = a === "px" ? 1 : Number(a.replace(",", ".")) * px(variable("--spacing"))
  else if (group === "border" && a === "radius") code = b === "none" ? 0 : b === "full" ? 999 : px(variable(`--radius-${b}`))
  else if (group === "border") code = b === "none" ? 0 : Number(b)
  else if (group === "breakpoints") code = px(variable(`--breakpoint-${a}`))
  else if (group === "containers") code = px(variable(`--container-${a}`))
  else if (group === "font" && a === "size") code = px(variable(`--text-${b}`))
  else if (group === "font") {
    const height = variable(`--text-${b}--line-height`)
    const size = px(variable(`--text-${b}`))
    const calc = height?.match(/^calc\(([\d.]+) \/ ([\d.]+)\)$/)
    code = Math.round(calc ? (calc[1] / calc[2]) * size : Number(height) * size)
  } else if (a === "duration") code = px(variable(`--transition-duration-${b}`))
  else code = variable(`--ease-${b}`)
  if (code !== figma) failures.push(`${token}: Figma ${figma}, código ${code}`)
}

for (const f of failures) console.error(`✗ ${f}`)
console.log(failures.length ? `${failures.length} diferencias.` : `${checks.length} propiedades y ${Object.keys(tokens).length} medidas iguales en Figma y en código.`)
if (!failures.length) rmSync(out, { recursive: true })
process.exit(failures.length ? 1 : 0)
