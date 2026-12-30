/**
 * Genera el bloque YAML de `design.md` (formato DESIGN.md) a partir de `globals.css` y del tema de Tailwind.
 * No se edita a mano. `npm run design:tokens` lo escribe; con `--check` solo comprueba que está al día.
 */
import { readFileSync, writeFileSync } from "node:fs"

const file = "../../design.md"
const css = readFileSync("src/styles/globals.css", "utf8").replace(/\/\*[\s\S]*?\*\//g, "")
const tailwind = readFileSync("node_modules/tailwindcss/theme.css", "utf8")

/** Variables `--nombre: valor` de un texto CSS. */
const variables = (text) => new Map([...text.matchAll(/--([\w-]+):\s*([^;]+);/g)].map(([, name, value]) => [name, value.trim()]))
const block = (selector) => {
  const start = css.indexOf(`\n${selector} {`)
  return variables(css.slice(start, css.indexOf("\n}", start)))
}
const light = block(":root")
const dark = block(".dark")
const theme = variables(css)
const base = variables(tailwind)

const quote = (value) => `"${value.replaceAll('"', "'")}"`
const isColor = (value) => /^(#|rgb)/.test(value)
const map = (entries, indent) => entries.map(([name, value]) => `${indent}${name}: ${quote(value)}`)
const colors = (vars) => [...vars].filter(([, value]) => isColor(value))

/** Primer valor de la escala de Tailwind, resuelto a rem. */
const px = (rem) => `${parseFloat(rem) * 16}px`
const lineHeight = (size) => {
  const [a, b] = (base.get(`text-${size}--line-height`).match(/[\d.]+/g) ?? []).map(Number)
  return b === undefined ? String(a) : String(Math.round((a / b) * 1000) / 1000)
}
const family = theme.get("font-sans")
const style = (name, size, weight) => [
  `  ${name}:`,
  `    fontFamily: ${quote(family.split(",")[0])}`,
  `    fontSize: ${quote(px(base.get(`text-${size}`)))}`,
  `    fontWeight: ${weight}`,
  `    lineHeight: ${lineHeight(size)}`,
]

/** Radios de `border/radius/*`: la escala de Tailwind, con `--radius` como `lg`. */
const radii = [["none", "0px"], ...["xs", "sm", "md", "lg", "xl", "2xl", "3xl", "4xl"].map((n) => [n, px(base.get(`radius-${n}`))]), ["full", "9999px"]]
if (radii.find(([n]) => n === "lg")[1] !== px(light.get("radius"))) throw new Error("--radius no coincide con radius-lg")

const step = parseFloat(base.get("spacing")) * 16
const spacing = [0.5, 1, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10, 12, 16, 20, 24].map((n) => [quote(String(n)), `${n * step}px`])

const motion = ["fast", "base", "slow"].flatMap((speed) => [
  `  ${speed}:`,
  `    duration: ${theme.get(`transition-duration-${speed}`)}`,
  `    timingFunction: ${quote(theme.get("ease-standard"))}`,
])
for (const name of ["enter", "exit"])
  motion.push(`  ${name}:`, `    duration: ${theme.get(`transition-duration-${name === "enter" ? "slow" : "base"}`)}`, `    timingFunction: ${quote(theme.get(`ease-${name}`))}`)

/** Piezas principales, con referencias a los tokens. Permiten al validador revisar el contraste. */
const component = (name, background, text, radius, extra = {}) => [
  `  ${name}:`,
  `    backgroundColor: "{colors.${background}}"`,
  `    textColor: "{colors.${text}}"`,
  `    rounded: "{rounded.${radius}}"`,
  ...Object.entries(extra).map(([key, value]) => `    ${key}: ${quote(value)}`),
]
const components = ["light", "dark"].flatMap((mode) => {
  const c = (name) => `${mode}.${name}`
  const suffix = mode === "light" ? "" : "-dark"
  const button = { typography: "{typography.label-sm}", height: "40px" }
  return [
    ...component(`button-primary${suffix}`, c("primary"), c("primary-foreground"), "md", button),
    ...component(`button-primary-hover${suffix}`, c("primary-hover"), c("primary-foreground"), "md"),
    ...component(`button-destructive${suffix}`, c("destructive"), c("destructive-foreground"), "md", button),
    ...component(`input${suffix}`, c("field"), c("foreground"), "md", { height: "40px" }),
    ...component(`card${suffix}`, c("card"), c("card-foreground"), "lg"),
    ...component(`popover${suffix}`, c("popover"), c("popover-foreground"), "md"),
    ...["success", "warning", "info", "danger"].flatMap((tone) => component(`tag-${tone}${suffix}`, c(tone), c(`${tone}-foreground`), "full")),
  ]
})

const yaml = [
  "---",
  "# Generado desde code/manteca-ui/src/styles/globals.css con `npm run design:tokens`. No editar a mano.",
  "version: alpha",
  "name: Manteca Colora",
  `description: ${quote("Sistema de diseño sencillo, personalizable y fácil de aplicar. React, Tailwind v4 y shadcn/ui.")}`,
  "colors:",
  `  primary: ${quote(light.get("primary"))}`,
  "  light:",
  ...map(colors(light), "    "),
  "  dark:",
  ...map(colors(dark), "    "),
  "typography:",
  ...["xs", "sm", "base", "lg"].flatMap((s) => style(`body-${s === "base" ? "md" : s}`, s, 400)),
  ...["sm", "base", "lg"].flatMap((s) => style(`label-${s === "base" ? "md" : s}`, s, 500)),
  ...["lg", "xl", "2xl", "3xl", "4xl", "6xl", "7xl"].flatMap((s) => style(`title-${s}`, s, 600)),
  "rounded:",
  ...map(radii, "  "),
  "spacing:",
  ...map(spacing, "  "),
  "motion:",
  ...motion,
  "components:",
  ...components,
  "---",
  "",
].join("\n")

const text = readFileSync(file, "utf8")
const next = yaml + text.replace(/^---\n[\s\S]*?\n---\n/, "")
if (!process.argv.includes("--check")) writeFileSync(file, next)
else if (next !== text) {
  console.error("✗ Los tokens de design.md no coinciden con globals.css. Ejecuta `npm run design:tokens`.")
  process.exit(1)
}
