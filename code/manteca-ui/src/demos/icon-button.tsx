import { IconSettings } from "@tabler/icons-react"
import { Button } from "@/components/ui/button"
import { Playground } from "@/docs/playground"

const variants = ["primary", "secondary", "ghost", "link", "destructive"] as const
const sizes = ["icon-sm", "icon-md", "icon-lg"] as const

export default function Demo() {
  return (
    <>
      <Playground
        name="Button"
        fixed='aria-label="Ajustes"'
        controls={{ variant: { options: variants, value: "primary" }, size: { options: ["icon-sm", "icon-md", "icon-lg"], value: "icon-md" }, loading: false, disabled: false }}
        code={({ variant, size, loading, disabled }) => `<Button${variant === "primary" ? "" : ` variant="${variant}"`} size="${size}" aria-label="Ajustes"${loading ? " loading" : ""}${disabled ? " disabled" : ""}>\n  <IconSettings aria-hidden />\n</Button>`}
        render={(args) => <Button aria-label="Ajustes" {...args}><IconSettings aria-hidden /></Button>}
      />
      {variants.map((v) => (
        <div key={v} className="flex flex-wrap items-center gap-3">
          {sizes.map((s) => <Button key={s} variant={v} size={s} aria-label={`Ajustes, ${v} ${s}`}><IconSettings aria-hidden /></Button>)}
          <Button variant={v} size="icon-md" loading aria-label={`Guardando, ${v}`}><IconSettings aria-hidden /></Button>
          <Button variant={v} size="icon-md" disabled aria-label={`Ajustes, ${v} desactivado`}><IconSettings aria-hidden /></Button>
        </div>
      ))}
    </>
  )
}
