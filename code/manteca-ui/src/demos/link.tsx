import { IconExternalLink } from "@tabler/icons-react"
import { Link } from "@/components/ui/link"
import { Playground } from "@/docs/playground"

function Examples() {
  return (
    <div className="flex flex-col gap-4">
      {(["default", "neutral", "danger"] as const).map((variant) => (
        <div key={variant} className="flex flex-wrap items-center gap-6">
          {(["sm", "md", "lg"] as const).map((size) => <Link key={size} href="#detalles" variant={variant} size={size}>Ver detalles</Link>)}
          <Link href="#ayuda" variant={variant}>Ayuda<IconExternalLink aria-hidden /></Link>
          <Link href="#detalles" variant={variant} aria-disabled>Desactivado</Link>
        </div>
      ))}
    </div>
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
