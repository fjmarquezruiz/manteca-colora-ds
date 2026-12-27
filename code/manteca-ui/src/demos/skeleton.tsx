import { Skeleton } from "@/components/ui/skeleton"
import { Example } from "@/docs/example"
import { Playground } from "@/docs/playground"

function Examples() {
  return (
    <>
      <Example title="Texto y círculo">
        <div aria-busy="true" className="flex w-full max-w-sm flex-col gap-4">
          <span role="status" className="sr-only">Cargando</span>
          {(["sm", "md", "lg"] as const).map((s) => (
            <div key={s} className="flex items-center gap-4">
              <Skeleton variant="circle" size={s} />
              <span className="flex flex-1 flex-col gap-2"><Skeleton size={s} /><Skeleton size="sm" className="w-2/3" /></span>
            </div>
          ))}
        </div>
      </Example>
      <Example title="Bloque">
        <div aria-busy="true" className="flex w-full max-w-sm flex-col gap-4">{(["sm", "md", "lg"] as const).map((s) => <Skeleton key={s} variant="block" size={s} />)}</div>
      </Example>
    </>
  )
}

export default function Demo() {
  return (
    <>
      <Playground
        name="Skeleton"
        controls={{ variant: { options: ["text", "circle", "block"], value: "text" }, size: { options: ["sm", "md", "lg"], value: "md" } }}
        render={(args) => (
        <div className="flex w-full max-w-xs justify-center"><Skeleton {...args} /></div>
        )}
      />
      <Examples />
    </>
  )
}
