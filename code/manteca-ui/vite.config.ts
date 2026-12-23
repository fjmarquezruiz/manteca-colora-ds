import path from "node:path"
import { defineConfig } from "vite"
import react from "@vitejs/plugin-react"
import tailwindcss from "@tailwindcss/vite"

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: { alias: { "@": path.resolve(import.meta.dirname, "src") } },
  // El catálogo lee la documentación de la raíz del repositorio.
  server: { fs: { allow: [path.resolve(import.meta.dirname, "../..")] } },
})
