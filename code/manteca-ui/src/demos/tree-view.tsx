import { TreeView } from "@/components/ui/tree-view"

const nodes = [
  { id: "p", label: "Proyectos", children: [
    { id: "m", label: "Manteca", children: [{ id: "t", label: "tokens.json" }, { id: "g", label: "guia.md" }] },
    { id: "a", label: "Archivo", children: [{ id: "v", label: "viejo.md" }] },
  ] },
  { id: "n", label: "notas.txt" },
]

export default function Demo() {
  return <TreeView aria-label="Archivos" className="w-72" nodes={nodes} defaultExpanded={["p", "m"]} />
}
