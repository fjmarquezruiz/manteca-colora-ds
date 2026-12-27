import { IconExternalLink } from "@tabler/icons-react"
import { Link } from "@/components/ui/link"
import { Example } from "@/docs/example"
import { Playground } from "@/docs/playground"

function Examples() {
  return (
    <>
      <Example title="Variantes">
        <div className="flex flex-wrap items-center gap-6">
          {(["default", "neutral", "danger"] as const).map((v) => <Link key={v} href="#detalles" variant={v}>Ver detalles ({v})</Link>)}
        </div>
      </Example>
      <Example title="Tamaños">
        <div className="flex flex-wrap items-center gap-6">
          {(["sm", "md", "lg"] as const).map((s) => <Link key={s} href="#detalles" size={s}>Ver detalles ({s})</Link>)}
        </div>
      </Example>
      <Example title="Con icono y desactivado">
        <div className="flex flex-wrap items-center gap-6">
          {(["default", "neutral", "danger"] as const).map((v) => <Link key={v} href="#ayuda" variant={v}>Ayuda<IconExternalLink aria-hidden /></Link>)}
          {(["default", "neutral", "danger"] as const).map((v) => <Link key={v} href="#detalles" variant={v} aria-disabled>Desactivado</Link>)}
        </div>
      </Example>
    </>
  )
}

export default function Demo() {
  return (
    <>
      <Playground
        name="Link"
        fixed='href="#detalles"'
        controls={{ variant: { options: ["default", "neutral", "danger"], value: "default" }, size: { options: ["sm", "md", "lg"], value: "md" }, "aria-disabled": false, children: "Ver detalles" }}
        render={(args) => (
        <Link href="#detalles" {...args} />
        )}
      />
      <Examples />
    </>
  )
}
