/**
 * Genera `registry.json` (raíz del repositorio), el registro de shadcn que lee
 * `npx shadcn add fjmarquezruiz/manteca-colora-ds/<nombre>`.
 * Las dependencias salen de los `import` de cada archivo. Con `--check` solo comprueba que está al día.
 */
import { readdirSync, readFileSync, writeFileSync } from "node:fs"

const repo = "fjmarquezruiz/manteca-colora-ds"
const app = "code/manteca-ui"
const root = new URL("../../../", import.meta.url)
const read = (path) => readFileSync(new URL(path, root), "utf8")
const versions = JSON.parse(read(`${app}/package.json`)).dependencies
const address = (name) => `${repo}/${name}`
const packageName = (spec) => spec.split("/").slice(0, spec.startsWith("@") ? 2 : 1).join("/")
const withVersion = (name) => {
  if (!versions[name]) throw new Error(`Falta ${name} en package.json`)
  return `${name}@${versions[name]}`
}

/** Un elemento del registro a partir de un archivo y sus imports. */
function item(path, type) {
  const name = path.split("/").pop().replace(/\.tsx?$/, "")
  const dependencies = new Set()
  const registryDependencies = new Set()
  for (const [, spec] of read(path).matchAll(/(?:\bfrom|^import)\s+["']([^"']+)["']/gm)) {
    if (spec.startsWith(".") || spec.startsWith("@/")) registryDependencies.add(address(spec.split("/").pop()))
    else if (spec !== "react" && spec !== "react-dom") dependencies.add(withVersion(packageName(spec)))
  }
  return {
    name,
    type,
    ...(dependencies.size && { dependencies: [...dependencies].sort() }),
    ...(registryDependencies.size && { registryDependencies: [...registryDependencies].sort() }),
    files: [{ path, type }],
  }
}

const components = readdirSync(new URL(`${app}/src/components/ui/`, root))
  .sort()
  .map((file) => item(`${app}/src/components/ui/${file}`, "registry:ui"))

/** Plantillas de página: bloques que se copian en el proyecto. */
const templates = readdirSync(new URL(`${app}/src/templates/`, root))
  .sort()
  .map((file) => item(`${app}/src/templates/${file}`, "registry:block"))
// En el registro, los bloques son archivos de componente; no `registry:block`.
for (const t of templates) t.files[0].type = "registry:component"

const theme = {
  name: "theme",
  type: "registry:file",
  description: "Tokens, fuentes y estilos base, copiados en el proyecto (alternativa al paquete npm).",
  dependencies: ["@fontsource/inter", "@fontsource/google-sans-code", "tw-animate-css"].map(withVersion),
  files: [{ path: `${app}/src/styles/globals.css`, type: "registry:file", target: "~/src/styles/manteca-colora.css" }],
}

const agents = {
  name: "agents",
  type: "registry:file",
  description: "AGENTS.md con las reglas y los componentes, para los agentes del proyecto.",
  files: [{ path: "code/agents/AGENTS.md", type: "registry:file", target: "~/AGENTS.md" }],
}

const all = {
  name: "all",
  type: "registry:ui",
  description: "Todos los componentes.",
  registryDependencies: components.map(({ name }) => address(name)),
}

const json = JSON.stringify(
  {
    $schema: "https://ui.shadcn.com/schema/registry.json",
    name: "manteca-colora",
    homepage: `https://github.com/${repo}`,
    items: [theme, agents, item(`${app}/src/lib/utils.ts`, "registry:lib"), ...components, all, ...templates],
  },
  null,
  2,
) + "\n"

if (process.argv.includes("--check")) {
  if (read("registry.json") !== json) {
    console.error("registry.json no está al día: ejecuta `npm run registry`.")
    process.exit(1)
  }
  console.log("registry.json al día.")
} else {
  writeFileSync(new URL("registry.json", root), json)
}
