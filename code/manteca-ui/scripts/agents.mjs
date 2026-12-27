/**
 * Genera `code/agents/AGENTS.md`: las instrucciones para agentes de los proyectos que usan el sistema.
 * La lista de componentes y plantillas sale de las tablas de `design.md`, el inventario y las fichas.
 * Las reglas de layout son «En corto», de `design/layout.md`; también se copian en la skill de diseño.
 * Con `--check` solo comprueba que está al día.
 */
import { mkdirSync, readFileSync, writeFileSync } from "node:fs"

const root = new URL("../../../", import.meta.url)
const read = (path) => readFileSync(new URL(path, root), "utf8")
const repo = "fjmarquezruiz/manteca-colora-ds"
const raw = `https://raw.githubusercontent.com/${repo}/main`
const out = "code/agents/AGENTS.md"

const design = read("design.md")
const cells = (row) => row.split("|").slice(1, -1).map((c) => c.trim())

/** Archivo de `components/ui` y ficha de cada componente, por nombre. */
const sheets = new Map(
  design.split("\n").flatMap((l) => {
    const sheet = l.match(/\((design\/componentes\/([\w-]+)\.md)\) \|$/)
    if (!sheet) return []
    const [name, , code] = cells(l)
    const file = code.match(/`([\w-]+)\.tsx`/)
    return file ? [[name, { file: file[1], slug: sheet[2] }]] : []
  }),
)

const used = new Set()
const groups = read("inventario/componentes.md").split(/^## /m).slice(1).flatMap((section) => {
  if (!section.includes("\n| Componente |")) return []
  const rows = section.split("\n").filter((l) => /^\| (?!Componente|---)/.test(l)).flatMap((l) => {
    const [full, summary] = cells(l)
    const name = full.split(" / ")[0]
    const sheet = sheets.get(name)
    if (!sheet) return []
    used.add(name)
    return [`| ${name} | \`${sheet.file}\` | ${summary} | \`${sheet.slug}\` |`]
  })
  const title = section.split("\n")[0].replace(/ \(.*\)/, "")
  return rows.length ? [`### ${title}\n\n| Componente | Instalar | Para qué | Ficha |\n| --- | --- | --- | --- |\n${rows.join("\n")}\n`] : []
})
const missing = [...sheets.keys()].filter((name) => !used.has(name))
if (missing.length) throw new Error(`En design.md y no en el inventario: ${missing.join(", ")}`)

const templates = design.split("\n").flatMap((l) => {
  const sheet = l.match(/\((design\/plantillas\/([\w-]+)\.md)\) \|$/)
  return sheet ? [`| ${cells(l)[0]} | \`${sheet[2]}\` | ${read(sheet[1]).split("\n\n")[2]} |`] : []
})

/** Reglas de layout: su única fuente es `design/layout.md`. */
const layout = read("design/layout.md").match(/^## En corto\n\n([\s\S]*?)\n\n?## /m)[1].trim()

const text = `# Manteca Colora: instrucciones para agentes

<!-- Generado desde ${repo} con \`npm run agents\`. No editar a mano. -->

Este proyecto usa el sistema de diseño Manteca Colora (React, Tailwind v4 y shadcn/ui). Síguelo al crear o cambiar interfaces.

## Reglas

1. Antes de crear un componente, busca en las tablas de abajo. Si existe, instálalo y úsalo; no lo reescribas.
2. Lee su ficha antes de usarlo: \`${raw}/design/componentes/<ficha>.md\`.
3. Colores solo con las clases de los tokens (\`bg-background\`, \`bg-card\`, \`text-foreground\`, \`text-muted-foreground\`, \`bg-primary\`, \`border-border\`…). Sin valores sueltos.
4. Inter en 400, 500 y 600. Iconos solo de Tabler (\`@tabler/icons-react\`); un botón de solo icono lleva nombre accesible.
5. El color nunca es la única señal.
6. \`brand\` y \`brand-secondary\` son de identidad: nunca en botones ni controles.
7. Todo funciona a 360 px, en claro y oscuro y con teclado, con contraste AA.
8. Textos claros y concretos; los botones dicen la acción.
9. Si falta un componente o un token, propónlo antes de crearlo.

## Layout

${layout}

Completo: \`${raw}/design/layout.md\`.

## Instalar

\`\`\`bash
npx shadcn@latest add ${repo}/<nombre>
\`\`\`

Preparación del proyecto y tokens: \`${raw}/design/usar-en-otros-proyectos.md\`.

## Plantillas

Antes de montar una pantalla desde cero, mira si hay una plantilla.

| Plantilla | Instalar | Qué es |
| --- | --- | --- |
${templates.join("\n")}

## Componentes

${groups.join("\n")}`

const skill = ".claude/skills/manteca-colora-diseno/SKILL.md"
const block = /(<!-- layout:[^\n]*-->\n)[\s\S]*?(\n<!-- \/layout -->)/
if (!block.test(read(skill))) throw new Error(`${skill}: faltan las marcas de layout`)
const skillText = read(skill).replace(block, (_, start, end) => start + layout + end)

if (process.argv.includes("--check")) {
  const old = [[out, text], [skill, skillText]].filter(([file, now]) => read(file) !== now)
  if (old.length) {
    console.error(`${old.map(([file]) => file).join(" y ")}: no está al día. Ejecuta \`npm run agents\`.`)
    process.exit(1)
  }
  console.log("AGENTS.md y la skill, al día.")
} else {
  mkdirSync(new URL("code/agents/", root), { recursive: true })
  writeFileSync(new URL(out, root), text)
  writeFileSync(new URL(skill, root), skillText)
}
