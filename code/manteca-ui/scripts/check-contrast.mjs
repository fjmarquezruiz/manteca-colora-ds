/**
 * Contraste WCAG de cada par de tokens que se pinta junto, en reposo, hover y pressed, en claro y oscuro.
 * axe solo ve el reposo. Texto: 4,5:1. Bordes, foco y series: 3:1. Lo desactivado queda fuera (WCAG 1.4.3).
 * `outline-border` queda fuera a propósito: el texto o el icono identifican el control (ver design.md).
 */
import { readFileSync } from "node:fs"

const css = readFileSync("src/styles/globals.css", "utf8").replace(/\/\*[\s\S]*?\*\//g, "")
const block = (selector) => {
  const start = css.indexOf(`\n${selector} {`)
  return new Map([...css.slice(start, css.indexOf("\n}", start)).matchAll(/--([\w-]+):\s*([^;]+);/g)].map(([, name, value]) => [name, value.trim()]))
}
const modes = { claro: block(":root"), oscuro: block(".dark") }

const states = ["", "-hover", "-pressed"]
const surfaces = ["background", "card", "popover"]
const pairs = [] // [primer plano, fondo, mínimo]
const add = (foregrounds, backgrounds, min = 4.5) => {
  for (const f of [foregrounds].flat()) for (const b of [backgrounds].flat()) pairs.push([f, b, min])
}

// Botones: cada estado con su relleno.
for (const s of states) {
  for (const type of ["primary", "destructive", "brand", "brand-secondary"]) add(`${type}-foreground${s}`, `${type}${s}`)
  add([`link${s}`, `danger-link${s}`], surfaces)
}
add("outline-foreground", "background")
add("outline-foreground-hover", "outline-hover")
add("outline-foreground-pressed", "outline-pressed")
add("ghost-foreground", surfaces)
add("ghost-foreground-hover", "accent")
add("ghost-foreground-pressed", "accent-pressed")
add("secondary-foreground", ["secondary", "secondary-hover"])
add("accent-foreground", ["accent", "accent-pressed"])
// Texto sobre superficies y filas resaltadas.
add(["foreground", "foreground-subtle"], [...surfaces, "muted", "accent", "accent-pressed", "layer-02", "layer-03"])
add("muted-foreground", [...surfaces, "muted", "accent"])
add("foreground-danger", surfaces)
// Campos.
add("field-foreground", ["field", "field-hover", "field-pressed", "field-readonly"])
add(["field-foreground-secondary", "field-placeholder"], ["field", "field-hover"])
add(["field-helper", "field-helper-error", "field-helper-success", "field-helper-warning"], surfaces)
// Estados.
for (const status of ["success", "warning", "info"]) {
  add(`${status}-foreground`, [status, `${status}-hover`])
  add(`${status}-border`, [status, "background"], 3)
}
add(["syntax-keyword", "syntax-string", "syntax-number", "syntax-function"], "layer-02")
// Límites de control, foco y gráficos.
add("ring", [...surfaces, "field"], 3)
add(["input", "field-border-hover", "field-border-pressed", "field-border-focus", "field-border-error", "field-border-success", "field-border-warning"], ["field", "background"], 3)
add(["chart-1", "chart-2", "chart-3", "chart-4", "chart-5"], "background", 3)

const luminance = (hex) => {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4))
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

const failures = []
for (const [mode, tokens] of Object.entries(modes))
  for (const [f, b, min] of pairs) {
    const [fg, bg] = [tokens.get(f), tokens.get(b)]
    if (!/^#[0-9a-f]{6}$/i.test(fg) || !/^#[0-9a-f]{6}$/i.test(bg)) {
      failures.push(`${mode}: ${f} sobre ${b}: falta el token o no es un color opaco`)
      continue
    }
    const [hi, lo] = [luminance(fg), luminance(bg)].sort((x, y) => y - x)
    const ratio = (hi + 0.05) / (lo + 0.05)
    if (ratio < min) failures.push(`${mode}: ${f} (${fg}) sobre ${b} (${bg}): ${ratio.toFixed(2)}:1, mínimo ${min}`)
  }

for (const f of failures) console.error(`✗ ${f}`)
console.log(failures.length ? `${failures.length} pares sin contraste de ${pairs.length * 2}.` : `${pairs.length * 2} pares con contraste suficiente.`)
process.exit(failures.length ? 1 : 0)
