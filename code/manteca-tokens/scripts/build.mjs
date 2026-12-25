/**
 * Genera `theme.css` a partir de `globals.css`, la única copia de los tokens.
 * Quita `@import "tailwindcss"`: lo pone cada proyecto.
 */
import { readFileSync, writeFileSync } from "node:fs"

const source = new URL("../../manteca-ui/src/styles/globals.css", import.meta.url)
const css = readFileSync(source, "utf8")
const line = '@import "tailwindcss";\n'
if (!css.includes(line)) throw new Error(`globals.css ya no contiene ${line}`)
writeFileSync(new URL("../theme.css", import.meta.url), css.replace(line, ""))
