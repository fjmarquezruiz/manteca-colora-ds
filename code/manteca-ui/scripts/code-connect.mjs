/**
 * Genera las plantillas de Code Connect (`figma/*.figma.ts`) a partir de:
 * - `figma/nodes.json`: id de cada componente e icono en Figma;
 * - `scripts/figma-map.mjs`: qué prop corresponde a cada variante;
 * - el primer ejemplo de cada ficha (`design/componentes/`).
 * `--check` falla si no están al día. Siempre compila los ejemplos resultantes con todos los valores.
 */
import { execFileSync } from "node:child_process"
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs"
import { map } from "./figma-map.mjs"

const FILE = "https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New"
const { components, icons } = JSON.parse(readFileSync("figma/nodes.json", "utf8"))
const { sets } = JSON.parse(readFileSync("../structure.figma.json", "utf8"))
const slug = (name) => name.toLowerCase().replace(/[^a-z0-9]+/g, "-")
const pascal = (name) => name.split("-").map((part) => part[0].toUpperCase() + part.slice(1)).join("")

/** Componentes cuya ficha se llama de otra forma. */
const sheetOf = {
  IconButton: "icon-button", "Menu Item": "dropdown-menu", "Radio Group Item": "radio-group", "Tabs Trigger": "tabs",
  "Description Item": "description-list", "Timeline Item": "timeline", "Trace Step": "trace", "Settings Group": "settings-row",
  "File Upload Item": "file-upload",
}
/** Aceptan `disabled` cuando Figma está en ese estado. */
const canDisable = ["Button", "IconButton", "Input", "Textarea", "Checkbox", "Switch", "Toggle"]
/** Variantes solo de Figma (piezas unidas dentro de un grupo): la prop que corresponde en código. */
const figmaOnly = { Button: { joined: "secondary" }, Toggle: { joined: "outline", grouped: "default" } }
/** Textos del ejemplo que salen de una propiedad de texto de Figma. */
const texts = {
  Alert: { "Tu plan caduca pronto": "title", "Renueva antes del 31 de diciembre.": "description" },
  Banner: { "Mantenimiento el sábado a las 22:00.": "message" },
  Card: { "Plan Pro": "title", "Se renueva en enero.": "description", "Proyectos ilimitados.": "content" },
  Dialog: { "Invitar a una persona": "title", "Recibirá un correo.": "description" },
  Empty: { "Aún no hay proyectos": "title", "Crea el primero para empezar.": "description" },
  Item: { "Facturación": "title", "Tarjeta acabada en 4242": "description" },
  "Page Header": { "Proyectos": "title", "Todo tu trabajo.": "description" },
  "Stat Card": { "Ingresos": "label", "12.400 €": "value" },
  Tooltip: { ">Descargar<": "label" },
  "User Menu": { "Ana Ruiz": "name", "ana@ejemplo.com": "detail" },
}
/** Componentes cuyo ejemplo se arma desde sus propiedades de Figma. `{x}` es la variable `x`. */
const icon = (prop, show) => [`${prop}Node`, `${show ? `instance.getBoolean("${show}") ? ` : ""}instance.getInstanceSwap("${prop}")${show ? " : undefined" : ""}`]
const child = (node) => `${node} && ${node}.type === "INSTANCE" ? ${node}.executeTemplate().example : undefined`
const text = (name) => [name, `instance.getString("${name}")`]
const custom = {
  Button: {
    vars: [text("label"), icon("iconLeft", "showIconLeft"), ["left", child("iconLeftNode")], icon("iconRight", "showIconRight"), ["right", child("iconRightNode")]],
    body: `<Button>{left}{label}{right}</Button>`,
  },
  IconButton: { vars: [icon("icon"), ["glyph", child("iconNode")]], body: `<Button aria-label="Describe la acción">{glyph}</Button>` },
  Link: {
    vars: [text("label"), icon("iconRight", "showIconRight"), ["right", child("iconRightNode")]],
    body: `<Link href="/ayuda">{label}{right}</Link>`,
  },
  Tag: {
    vars: [text("label"), icon("iconLeft", "showIconLeft"), ["left", child("iconLeftNode")], icon("iconRight", "showIconRight"), ["right", child("iconRightNode")]],
    body: `<Badge>{left}{label}{right}</Badge>`,
  },
}

const sheet = (name) => {
  const file = `../../design/componentes/${sheetOf[name] ?? slug(name)}.md`
  if (!existsSync(file)) return
  const code = readFileSync(file, "utf8").match(/^```tsx\n([\s\S]*?)^```/m)?.[1]
  if (!code) return
  const lines = code.trimEnd().split("\n")
  return { imports: lines.filter((l) => l.startsWith("import ")), body: lines.filter((l) => !l.startsWith("import ")).join("\n").trim() }
}
/** Añade o cambia una prop en la primera etiqueta `<Tag`; `null` si el ejemplo no la usa. */
const setProp = (body, tag, prop, value) => {
  const open = body.match(new RegExp(`<${tag}(?=[\\s/>])(?:[^<>{}]|\\{(?:[^{}]|\\{[^{}]*\\})*\\}|=>)*?/?>`))
  if (!open) return null
  const clean = open[0].replace(new RegExp(`\\s${prop}=("[^"]*"|\\{[^{}]*\\})`), "")
  return body.replace(open[0], clean.replace(`<${tag}`, `<${tag}${value}`))
}

function build(name) {
  const source = sheet(name)
  if (!source) return
  const spec = custom[name]
  const vars = [...(spec?.vars ?? [])]
  let body = spec?.body ?? source.body
  const tokens = new Set(vars.map(([v]) => v))

  for (const [literal, prop] of Object.entries(texts[name] ?? {})) {
    if (!body.includes(literal)) throw new Error(`${name}: el ejemplo ya no tiene «${literal}»`)
    const wrap = literal.startsWith(">") ? [">", "<"] : ["", ""]
    // Dentro de una prop entre comillas va como valor; en el contenido, como texto.
    body = body.replaceAll(`"${literal}"`, `"{${prop}}"`).replaceAll(literal, `${wrap[0]}{${prop}}${wrap[1]}`)
    vars.push(text(prop))
    tokens.add(prop)
  }

  const rootOf = body.match(/<([A-Z]\w*)/)?.[1]
  const axes = { ...map[name] }
  if (name === "Button") axes.size = [["button", "Button"], "size"]
  if (name === "IconButton") axes.size = [["button", "Button"], "size", { map: Object.fromEntries(sets.IconButton.size.map((s) => [s, `icon-${s}`])) }]
  // El ejemplo de Toggle es solo con icono: usa el tamaño cuadrado.
  if (name === "Toggle") axes.size = [["toggle", "Toggle"], "size", { map: Object.fromEntries(sets.Toggle.size.map((s) => [s, `icon-${s}`])) }]
  for (const [axis, [[, tag], prop, { skip = [], map: rename = {} } = {}]] of Object.entries(axes)) {
    const values = sets[name]?.[axis]
    if (!values) continue
    const id = `v${pascal(slug(prop))}`
    const next = setProp(body, body.includes(`<${tag}`) ? tag : rootOf, prop, ` ${prop}="{${id}}"`)
    if (next === null || !body.match(new RegExp(`<${tag}(?=[\\s/>])`))) continue
    body = next
    vars.push([id, `instance.getEnum("${axis}", ${JSON.stringify(Object.fromEntries(values.map((v) => [v, skip.includes(v) ? figmaOnly[name]?.[v] : (rename[v] ?? v)])))})`])
    tokens.add(id)
  }
  if (canDisable.includes(name) && sets[name]?.state?.includes("disabled")) {
    const tag = { IconButton: "Button" }[name] ?? name
    const next = setProp(body, tag, "disabled", "{off}")
    if (next !== null) {
      body = next
      vars.push(["off", `instance.getEnum("state", { disabled: " disabled" })`])
      tokens.add("off")
    }
  }
  const imports = [...source.imports]
  if (spec && name === "IconButton") imports.splice(0, imports.length, `import { Button } from "@/components/ui/button"`)
  return { name, vars, tokens, body, imports }
}

/** Texto de la plantilla: se escapa lo que no sea una variable nuestra. */
const literal = ({ body, tokens }) =>
  body
    .replace(/\\/g, "\\\\").replace(/`/g, "\\`").replace(/\$\{/g, "\\${")
    .replace(/\{(\w+)\}/g, (match, id) => (tokens.has(id) ? `\${${["off", "left", "right", "glyph"].includes(id) ? `${id} ?? ""` : id}}` : match))

const header = (node, sourcePath, component) =>
  `// url=${FILE}?node-id=${node.replace(":", "-")}\n// source=${sourcePath}\n// component=${component}\n// Generado por scripts/code-connect.mjs: no editar.\nimport figma from "figma"\n`

const files = new Map()
const built = []
const skipped = []
for (const [name, node] of Object.entries(components)) {
  const template = build(name)
  if (!template) { skipped.push(name); continue }
  built.push(template)
  const sheetName = sheetOf[name] ?? slug(name)
  const ui = template.imports.map((l) => l.match(/@\/components\/ui\/([\w-]+)/)?.[1]).filter(Boolean)
  const main = ui.find((file) => file === sheetName) ?? ui[0] ?? "button"
  files.set(`figma/${slug(name)}.figma.ts`, [
    header(node, `src/components/ui/${main}.tsx`, pascal(main)),
    ...(template.vars.length ? ["const instance = figma.selectedInstance", ...template.vars.map(([v, expr]) => `const ${v} = ${expr}`), ""] : [""]),
    "export default {",
    `  id: "${slug(name)}",`,
    `  example: figma.code\`${literal(template)}\`,`,
    `  imports: ${JSON.stringify(template.imports)},`,
    "  metadata: { nestable: true },",
    "}",
    "",
  ].join("\n"))
}
for (const [name, node] of Object.entries(icons)) {
  const component = `Icon${pascal(name)}`
  files.set(`figma/icons/${name}.figma.ts`, `${header(node, "@tabler/icons-react", component)}
export default {
  id: "icon-${name}",
  example: figma.code\`<${component} aria-hidden />\`,
  imports: ['import { ${component} } from "@tabler/icons-react"'],
  metadata: { nestable: true },
}
`)
}

// Cada plantilla se ejecuta con cada valor posible y el resultado se compila contra los componentes reales.
const out = "tmp-connect"
rmSync(out, { recursive: true, force: true })
mkdirSync(out)
let examples = 0
for (const [path, content] of files) {
  if (path.startsWith("figma/icons/")) continue
  const run = new Function("figma", content.replace(/^import figma from "figma"$/m, "").replace("export default", "return"))
  const enums = [...content.matchAll(/getEnum\("[^"]+", (\{[^}]*\})\)/g)].map((m) => Object.keys(new Function(`return ${m[1]}`)()).length)
  for (let i = 0; i < Math.max(1, ...enums); i++) {
    const instance = {
      getString: () => "Texto",
      getBoolean: () => false,
      getEnum: (_, values) => Object.values(values)[i % Object.values(values).length],
      getInstanceSwap: () => null,
    }
    const result = run({ selectedInstance: instance, code: (strings, ...values) => String.raw({ raw: strings }, ...values) })
    const body = result.example
    const content_ = body.startsWith("<") ? `return (<>\n${body}\n</>)` : body
    writeFileSync(`${out}/${path.slice(6, -9)}-${i}.tsx`, `${result.imports.join("\n")}\n\nexport default function Ejemplo() {\n${content_}\n}\n`)
    examples++
  }
}
writeFileSync(`${out}/tsconfig.json`, JSON.stringify({ extends: "../tsconfig.json", compilerOptions: { paths: { "@/*": ["../src/*"] } }, include: ["*.tsx"] }))
try {
  execFileSync("npx", ["tsc", "-p", `${out}/tsconfig.json`, "--pretty", "false"], { stdio: "pipe" })
} catch (error) {
  console.error(String(error.stdout))
  process.exit(1)
}
rmSync(out, { recursive: true })

const current = (dir) => (existsSync(dir) ? readdirSync(dir).filter((f) => f.endsWith(".figma.ts")).map((f) => `${dir}/${f}`) : [])
if (process.argv.includes("--check")) {
  const stale = [...files].filter(([path, content]) => !existsSync(path) || readFileSync(path, "utf8") !== content).map(([path]) => path)
  const extra = [...current("figma"), ...current("figma/icons")].filter((path) => !files.has(path))
  if (stale.length || extra.length) {
    console.error(`Plantillas sin actualizar: ${[...stale, ...extra].join(", ")}. Ejecuta \`npm run code-connect\`.`)
    process.exit(1)
  }
} else {
  mkdirSync("figma/icons", { recursive: true })
  for (const path of [...current("figma"), ...current("figma/icons")]) if (!files.has(path)) rmSync(path)
  for (const [path, content] of files) writeFileSync(path, content)
}
console.log(`${built.length} componentes y ${Object.keys(icons).length} iconos; ${examples} ejemplos compilados.${skipped.length ? ` Sin ficha: ${skipped.join(", ")}.` : ""}`)
