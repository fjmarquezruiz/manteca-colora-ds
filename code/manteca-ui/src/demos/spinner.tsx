import { Spinner } from "@/components/ui/spinner"
import { Playground } from "@/docs/playground"

function Examples() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center gap-6">{(["sm", "md", "lg", "xl"] as const).map((size) => <Spinner key={size} size={size} />)}</div>
      <p className="flex items-center gap-2 text-sm text-foreground-subtle"><Spinner size="sm" aria-hidden />Cargando facturas…</p>
    </div>
  )
}

export default function Demo() {
  return (
    <>
      <Playground
        name="Spinner"
        controls={{ size: { options: ["sm", "md", "lg", "xl"], value: "md" } }}
        render={(args) => (
        <Spinner {...args} />
        )}
      />
      <Examples />
    </>
  )
}
