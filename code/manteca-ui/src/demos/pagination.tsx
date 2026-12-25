import * as React from "react"
import { Pagination } from "@/components/ui/pagination"
import { Playground } from "@/docs/playground"

function Examples() {
  const [page, setPage] = React.useState(1)
  return (
    <div className="flex flex-col items-start gap-6">
      <Pagination aria-label="Resultados" page={page} pageCount={12} onPageChange={setPage} />
      <Pagination aria-label="Intermedia sm" size="sm" page={6} pageCount={12} />
      <Pagination aria-label="Con enlaces" page={12} pageCount={12} getHref={(n) => `#p${n}`} />
      <Pagination aria-label="Compacta sm" size="sm" layout="compact" page={2} pageCount={12} />
      <Pagination aria-label="Compacta md" layout="compact" page={1} pageCount={12} />
    </div>
  )
}

export default function Demo() {
  return (
    <>
      <Playground
        name="Pagination"
        fixed='onPageChange={cambiar}'
        controls={{ size: { options: ["sm", "md"], value: "md" }, layout: { options: ["numbers", "compact"], value: "numbers" }, page: { value: 3, min: 1, max: 12 }, pageCount: { value: 12, min: 12, max: 99 } }}
        render={(args) => (
        <Pagination aria-label="Páginas de ejemplo" {...args} />
        )}
      />
      <Examples />
    </>
  )
}
