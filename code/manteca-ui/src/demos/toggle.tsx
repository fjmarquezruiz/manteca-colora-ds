import { IconHeart } from "@tabler/icons-react"
import { Toggle } from "@/components/ui/toggle"
import { Playground } from "@/docs/playground"

function Examples() {
  return (
    <>
      {(["default", "outline"] as const).map((v) =>
        (["sm", "md", "lg"] as const).map((s) => (
          <div key={v + s} className="flex flex-wrap items-center gap-3">
            <Toggle variant={v} size={s}><IconHeart aria-hidden />Favorito</Toggle>
            <Toggle variant={v} size={s} defaultPressed><IconHeart aria-hidden />Favorito</Toggle>
            <Toggle variant={v} size={s} aria-label={`Favorito ${v} ${s}`}><IconHeart aria-hidden /></Toggle>
            <Toggle variant={v} size={s} disabled>Desactivado</Toggle>
            <Toggle variant={v} size={s} disabled defaultPressed>Activado</Toggle>
          </div>
        ))
      )}
    </>
  )
}

export default function Demo() {
  return (
    <>
      <Playground
        name="Toggle"
        controls={{ variant: { options: ["default", "outline"], value: "default" }, size: { options: ["sm", "md", "lg"], value: "md" }, disabled: false, children: "Favorito" }}
        render={(args) => (
        <Toggle {...args} />
        )}
      />
      <Examples />
    </>
  )
}
