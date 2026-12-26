/**
 * Tabla de propiedades de cada componente, leída de los tipos de `src/components/ui`.
 * Es un plugin de Vite (`virtual:props`): el catálogo no guarda ninguna copia.
 * Usa TypeScript 5 (`typescript5`) porque TypeScript 7 no tiene API.
 */
import { readdirSync } from "node:fs"
import path from "node:path"
import ts from "typescript5"
import library from "./prop-descriptions.mjs"

const root = path.resolve(import.meta.dirname, "..")
const ui = path.join(root, "src/components/ui")

/** Las props del DOM y de React (`className`, `onClick`…) se resumen en una nota, no en la tabla. */
const native = (symbol) => {
  const declarations = symbol.getDeclarations() ?? []
  return declarations.length > 0 && declarations.every((d) => /node_modules\/(@types\/react|typescript5?)\//.test(d.getSourceFile().fileName))
}

/** Objetos de react-day-picker que TypeScript expande entero: se muestran por su nombre. */
const named = {
  classNames: "Partial<ClassNames>",
  components: "Partial<CustomComponents>",
  dateLib: "Partial<DateLib>",
  formatters: "Partial<Formatters>",
  labels: "Partial<Labels>",
  locale: "Partial<DayPickerLocale>",
  styles: "Partial<Styles>",
}

/** Valores por defecto: los de la desestructuración y los `defaultVariants` de `cva`. */
function defaults(source, component) {
  const found = new Map()
  const visit = (node) => {
    if (ts.isPropertyAssignment(node) && node.name.getText() === "defaultVariants" && ts.isObjectLiteralExpression(node.initializer))
      for (const p of node.initializer.properties) if (ts.isPropertyAssignment(p)) found.set(p.name.getText(), p.initializer.getText())
    ts.forEachChild(node, visit)
  }
  visit(source)
  const pattern = component.parameters[0]?.name
  if (pattern && ts.isObjectBindingPattern(pattern))
    for (const e of pattern.elements) if (e.initializer) found.set((e.propertyName ?? e.name).getText(), e.initializer.getText())
  return found
}

/** `{ archivo: [{ name, props: [{ name, type, default, required, description }] }] }` */
export function readProps() {
  const { config } = ts.readConfigFile(path.join(root, "tsconfig.json"), ts.sys.readFile)
  const { options } = ts.parseJsonConfigFileContent(config, ts.sys, root)
  const files = readdirSync(ui).filter((f) => f.endsWith(".tsx")).map((f) => path.join(ui, f))
  const program = ts.createProgram(files, options)
  const checker = program.getTypeChecker()
  const flags = ts.TypeFormatFlags.NoTruncation | ts.TypeFormatFlags.InTypeAlias
  // `ReactNode` se expande en una unión ilegible y algunos tipos arrastran la ruta del disco.
  const short = (text) =>
    text
      .replace(/string \| number \| bigint \| boolean \| React\.ReactElement<.*?\| Iterable<React\.ReactNode> \| React\.ReactPortal \| Promise<.*?null \| undefined>/g, "React.ReactNode")
      .replace(/import\("[^"]+"\)\./g, "")
      .replace(/^"symbol" \| "object" \|.*$/, "React.ElementType")
      .replace(/^.*\(instance: (\w+) \| null\) => void.*UNDEFINED_VOID_ONLY.*$/, "React.Ref<$1>")
  const show = (type, node) => short(checker.typeToString(type, node, flags).replace(/ \| undefined$/, ""))
  /** El JSDoc del sistema manda; las props de una librería toman la descripción de `prop-descriptions.mjs`. */
  const src = path.join(root, "src").replaceAll("\\", "/")
  const describe = (symbol, component) => {
    // Solo el JSDoc escrito en `src`: `aria-label` redeclarada hereda si no el texto en inglés de React.
    const own = (symbol.getDeclarations() ?? [])
      .filter((d) => d.getSourceFile().fileName.startsWith(src))
      .flatMap((d) => ts.getJSDocCommentsAndTags(d).map((c) => ts.getTextOfJSDocComment(c.comment) ?? ""))
      .join(" ")
      .replace(/\s+/g, " ")
      .trim()
    // Las variantes de `cva` no tienen declaración propia, pero sí el comentario de su clave.
    const inherited = symbol.getDeclarations()?.length ? "" : ts.displayPartsToString(symbol.getDocumentationComment(checker))
    return own || inherited.replace(/\s+/g, " ") || library[`${component}.${symbol.name}`] || library[symbol.name] || ""
  }

  return Object.fromEntries(
    files.map((file) => {
      const source = program.getSourceFile(file)
      const components = checker.getExportsOfModule(checker.getSymbolAtLocation(source)).flatMap((exported) => {
        const node = exported.valueDeclaration
        if (!/^[A-Z][a-z]/.test(exported.name) || !node || !ts.isFunctionDeclaration(node) || !node.parameters.length) return []
        const fallback = defaults(source, node)
        const props = checker.getTypeAtLocation(node.parameters[0]).getProperties()
          .filter((p) => !native(p))
          .map((p) => {
            const type = checker.getNonNullableType(checker.getTypeOfSymbolAtLocation(p, node))
            const text = (exported.name === "Calendar" && named[p.name]) || show(type, node)
            return {
              name: p.name,
              // Los alias de uniones cortas se escriben con sus valores.
              type: type.isUnion() && type.types.every((t) => t.isStringLiteral()) ? type.types.map((t) => `"${t.value}"`).join(" | ") : text,
              default: fallback.get(p.name) ?? "",
              required: !(p.flags & ts.SymbolFlags.Optional),
              description: describe(p, exported.name),
            }
          })
          .filter((p) => p.type !== "never")
        return [{ name: exported.name, order: node.pos, props }]
      })
      return [path.basename(file, ".tsx"), components.sort((a, b) => a.order - b.order).map(({ name, props }) => ({ name, props }))]
    })
  )
}

export default function props() {
  const id = "\0virtual:props"
  return {
    name: "manteca-props",
    resolveId: (source) => (source === "virtual:props" ? id : undefined),
    load(source) {
      if (source !== id) return
      return `export default ${JSON.stringify(readProps())}`
    },
    handleHotUpdate({ file, server }) {
      const module = server.moduleGraph.getModuleById(id)
      if (module && file.startsWith(ui)) server.moduleGraph.invalidateModule(module)
    },
  }
}
