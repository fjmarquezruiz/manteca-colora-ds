import * as React from "react"
import { IconCheck } from "@tabler/icons-react"
import { Badge } from "@/components/ui/badge"
import { Example } from "@/docs/example"
import { Playground } from "@/docs/playground"

const variants = ["primary", "secondary", "outline", "brand", "brand-secondary", "success", "warning", "info", "danger"] as const
const sizes = ["sm", "md"] as const

export default function Demo() {
  const [tags, setTags] = React.useState(["React", "Tailwind", "Figma"])
  return (
    <>
      <Playground
        name="Badge"
        controls={{ variant: { options: variants, value: "primary" }, size: { options: sizes, value: "sm" }, children: "Nuevo", removable: false }}
        slots={["removable"]}
        fixed={({ removable, children }) => (removable ? `onRemove={quitar} removeLabel=${JSON.stringify(`Quitar ${children}`)}` : "")}
        render={({ removable, ...args }) => <Badge {...args} onRemove={removable ? () => {} : undefined} removeLabel={`Quitar ${args.children}`} />}
      />
      <Example title="Variantes">
        <div className="flex flex-wrap items-center gap-2">
          {variants.map((v) => <Badge key={v} variant={v} size="md">{v}</Badge>)}
        </div>
      </Example>
      <Example title="Tamaños">
        <div className="flex flex-wrap items-center gap-2">
          {sizes.map((s) => <Badge key={s} size={s}>{s}</Badge>)}
          {sizes.map((s) => <Badge key={s} variant="success" size={s}><IconCheck aria-hidden />Pagada</Badge>)}
        </div>
      </Example>
      <Example title="Se puede quitar">
        <div className="flex min-h-6 flex-wrap gap-2">
          {tags.map((t) => <Badge key={t} variant="secondary" size="md" removeLabel={`Quitar ${t}`} onRemove={() => setTags(tags.filter((x) => x !== t))}>{t}</Badge>)}
        </div>
      </Example>
    </>
  )
}
