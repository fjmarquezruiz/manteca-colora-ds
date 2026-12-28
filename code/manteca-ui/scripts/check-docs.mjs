/**
 * Comprueba las fichas de `design/componentes/`: secciones de la plantilla (ver `design/contribuir.md`)
 * en su orden y ejemplos `tsx` que compilan contra los componentes reales. Y que toda prop tenga descripción.
 */
import { execFileSync } from "node:child_process"
import { mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs"
import { readProps } from "./props.mjs"

const sheets = "../../design/componentes"
const out = "tmp-docs"
const first = ["Variantes", "Uso", "Sí y no", "Anatomía", "Ejemplo", "Comportamiento y accesibilidad"]
/** «Anatomía» solo hace falta en piezas compuestas. */
const required = [...first.filter((t) => t !== "Anatomía"), "Tokens"]
const last = ["Redimensionado (Figma)", "Composición", "Tokens", "Pendientes"]
/** Posición en la plantilla. Las secciones propias de un componente van en el 6. */
const rank = (title) => {
  const start = first.indexOf(title.replace(/ \(.*\)$/, ""))
  return start >= 0 ? start : last.includes(title) ? 7 + last.indexOf(title) : 6
}

const failures = []

// Ninguna prop de la tabla del catálogo se queda sin explicar.
for (const [file, parts] of Object.entries(readProps()))
  for (const { name, props } of parts)
    for (const p of props)
      if (!p.description) failures.push(`${file}.tsx: ${name}.${p.name} sin descripción (JSDoc, o scripts/prop-descriptions.mjs si es de una librería)`)
rmSync(out, { recursive: true, force: true })
mkdirSync(out)

for (const file of readdirSync(sheets)) {
  const text = readFileSync(`${sheets}/${file}`, "utf8")
  const titles = [...text.matchAll(/^## (.+)$/gm)].map((m) => m[1])
  for (const name of required)
    if (!titles.some((t) => t.replace(/ \(.*\)$/, "") === name)) failures.push(`${file}: falta «## ${name}»`)
  const ranks = titles.map(rank)
  if (ranks.some((r, i) => r < ranks[i - 1])) failures.push(`${file}: secciones fuera de orden`)

  const examples = [...text.matchAll(/^```tsx\n([\s\S]*?)^```/gm)].map((m) => m[1])
  if (!examples.length) failures.push(`${file}: falta un ejemplo tsx`)
  examples.forEach((code, i) => {
    const lines = code.split("\n")
    const imports = lines.filter((l) => l.startsWith("import "))
    const body = lines.filter((l) => !l.startsWith("import ")).join("\n").trim()
    const content = body.startsWith("<") ? `return (<>\n${body}\n</>)` : body
    writeFileSync(`${out}/${file.replace(".md", "")}-${i}.tsx`, `${imports.join("\n")}\n\nexport default function Ejemplo() {\n${content}\n}\n`)
  })
}

writeFileSync(`${out}/tsconfig.json`, JSON.stringify({ extends: "../tsconfig.json", compilerOptions: { paths: { "@/*": ["../src/*"] } }, include: ["*.tsx"] }))
try {
  execFileSync("npx", ["tsc", "-p", `${out}/tsconfig.json`], { stdio: "pipe" })
} catch (error) {
  failures.push(...String(error.stdout).trim().split("\n"))
}

// Solo hay dos barras de scroll (Scroll Area): fuera de `globals.css` no se estila ninguna. Ocultarla sí se puede.
for (const dir of ["src/components/ui", "src/templates"])
  for (const file of readdirSync(dir).filter((f) => f.endsWith(".tsx"))) {
    const own = readFileSync(`${dir}/${file}`, "utf8").replaceAll("[scrollbar-width:none]", "").match(/::-webkit-scrollbar|scrollbar-(width|color|thumb|track)/)
    if (own) failures.push(`${dir}/${file}: barra de scroll propia (${own[0]}). Usa el scroll nativo o Scroll Area.`)
  }

// El scroll suave lo pone `globals.css` para todo el sistema: ningún componente ni plantilla lo cambia por su cuenta.
if (!/prefers-reduced-motion: no-preference[^}]*\{[^}]*scroll-behavior: smooth/.test(readFileSync("src/styles/globals.css", "utf8")))
  failures.push("src/styles/globals.css: falta `scroll-behavior: smooth` (con movimiento reducido, no).")
for (const dir of ["src/components/ui", "src/templates"])
  for (const file of readdirSync(dir).filter((f) => f.endsWith(".tsx"))) {
    const own = readFileSync(`${dir}/${file}`, "utf8").match(/\bscroll-(smooth|auto)\b|scroll-?[bB]ehavior:|behavior: "smooth"/)
    if (own) failures.push(`${dir}/${file}: scroll propio (${own[0]}). El suave ya viene de globals.css.`)
  }

// El índice de plantillas filtra por la categoría del plan: ninguna se queda sin ella.
const plan = readFileSync("../../inventario/plantillas.md", "utf8")
for (const file of readdirSync("src/templates").filter((f) => f.endsWith(".tsx") && f !== "app-shell.tsx" && f !== "page-parts.tsx"))
  if (!new RegExp(`^\\| [^|]+ \\| \`${file.replace(".tsx", "")}\` \\| [^|\`]+ \\|`, "m").test(plan))
    failures.push(`src/templates/${file}: falta su categoría en inventario/plantillas.md`)

for (const f of failures) console.error(`✗ ${f}`)
console.log(failures.length ? `${failures.length} fallos en las fichas.` : "Fichas completas y ejemplos compilados.")
if (!failures.length) rmSync(out, { recursive: true })
process.exit(failures.length ? 1 : 0)
