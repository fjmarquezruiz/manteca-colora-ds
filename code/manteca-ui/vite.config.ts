import path from "node:path"
import { defineConfig } from "vite"
import react from "@vitejs/plugin-react"
import tailwindcss from "@tailwindcss/vite"
import props from "./scripts/props.mjs"

export default defineConfig({
  plugins: [react(), tailwindcss(), props()],
  resolve: { alias: { "@": path.resolve(import.meta.dirname, "src") } },
  // El catálogo lee la documentación de la raíz del repositorio.
  server: { fs: { allow: [path.resolve(import.meta.dirname, "../..")] } },
})
