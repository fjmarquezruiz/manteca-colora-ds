import { IconSettings } from "@tabler/icons-react"
import { Button } from "@/components/ui/button"
import { Example } from "@/docs/example"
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
      <Example title="Variantes">
        <div className="flex flex-wrap items-center gap-3">
          {variants.map((v) => <Button key={v} variant={v} size="icon-md" aria-label={`Ajustes, ${v}`}><IconSettings aria-hidden /></Button>)}
        </div>
      </Example>
      <Example title="Tamaños">
        <div className="flex flex-wrap items-center gap-3">
          {sizes.map((s) => <Button key={s} size={s} aria-label={`Ajustes, ${s}`}><IconSettings aria-hidden /></Button>)}
        </div>
      </Example>
      <Example title="Cargando">
        <div className="flex flex-wrap items-center gap-3">
          {variants.map((v) => <Button key={v} variant={v} size="icon-md" loading aria-label={`Guardando, ${v}`}><IconSettings aria-hidden /></Button>)}
        </div>
      </Example>
      <Example title="Desactivado">
        <div className="flex flex-wrap items-center gap-3">
          {variants.map((v) => <Button key={v} variant={v} size="icon-md" disabled aria-label={`Ajustes, ${v} desactivado`}><IconSettings aria-hidden /></Button>)}
        </div>
      </Example>
    </>
  )
}
