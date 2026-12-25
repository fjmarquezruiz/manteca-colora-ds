import * as React from "react"
import { IconCheck } from "@tabler/icons-react"
import { Badge } from "@/components/ui/badge"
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
      {sizes.map((s) => (
        <div key={s} className="flex flex-wrap gap-2">
          {variants.map((v) => <Badge key={v} variant={v} size={s}>{v}</Badge>)}
          <Badge variant="success" size={s}><IconCheck aria-hidden />Pagada</Badge>
        </div>
      ))}
      <div className="flex min-h-6 flex-wrap gap-2">
        {tags.map((t) => <Badge key={t} variant="secondary" size="md" removeLabel={`Quitar ${t}`} onRemove={() => setTags(tags.filter((x) => x !== t))}>{t}</Badge>)}
      </div>
    </>
  )
}
