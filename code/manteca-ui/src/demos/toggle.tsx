import { IconHeart } from "@tabler/icons-react"
import { Toggle } from "@/components/ui/toggle"
import { Example } from "@/docs/example"
import { Playground } from "@/docs/playground"

function Examples() {
  return (
    <>
      <Example title="Variantes">
        <div className="flex flex-wrap items-center gap-3">
          {(["default", "outline"] as const).map((v) => [
            <Toggle key={v} variant={v}><IconHeart aria-hidden />Favorito</Toggle>,
            <Toggle key={`${v}-on`} variant={v} defaultPressed><IconHeart aria-hidden />Favorito</Toggle>,
          ])}
        </div>
      </Example>
      <Example title="Tamaños">
        <div className="flex flex-wrap items-center gap-3">
          {(["sm", "md", "lg"] as const).map((s) => [
            <Toggle key={s} variant="outline" size={s}><IconHeart aria-hidden />Favorito</Toggle>,
            <Toggle key={`icon-${s}`} variant="outline" size={`icon-${s}`} aria-label={`Favorito ${s}`}><IconHeart aria-hidden /></Toggle>,
          ])}
        </div>
      </Example>
      <Example title="Desactivado">
        <div className="flex flex-wrap items-center gap-3">
          {(["default", "outline"] as const).map((v) => [
            <Toggle key={v} variant={v} disabled>Desactivado</Toggle>,
            <Toggle key={`${v}-on`} variant={v} disabled defaultPressed>Activado</Toggle>,
          ])}
        </div>
      </Example>
    </>
  )
}

export default function Demo() {
  return (
    <>
      <Playground
        name="Toggle"
        controls={{ variant: { options: ["default", "outline"], value: "default" }, size: { options: ["sm", "md", "lg"], value: "md" }, pressed: false, disabled: false, label: "Favorito", icon: false }}
        slots={["pressed", "label", "icon"]}
        fixed={({ pressed }) => (pressed ? "defaultPressed" : "")}
        body={({ label, icon }) => [icon && "<IconHeart aria-hidden />", label].filter(Boolean).join("\n  ")}
        render={({ pressed, label, icon, ...args }) => (
        <Toggle key={String(pressed)} defaultPressed={pressed} {...args}>{icon && <IconHeart aria-hidden />}{label}</Toggle>
        )}
      />
      <Examples />
    </>
  )
}
