import { Spinner } from "@/components/ui/spinner"
import { Example } from "@/docs/example"
import { Playground } from "@/docs/playground"

function Examples() {
  return (
    <>
      <Example title="Tamaños">
        <div className="flex flex-wrap items-center gap-6">
          {(["sm", "md", "lg", "xl"] as const).map((size) => <Spinner key={size} size={size} />)}
        </div>
      </Example>
      <Example title="Con texto">
        <p className="flex items-center gap-2 text-sm text-foreground-subtle"><Spinner size="sm" aria-hidden />Cargando facturas…</p>
      </Example>
    </>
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
