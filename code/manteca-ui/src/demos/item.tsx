import { IconChevronRight, IconHeart } from "@tabler/icons-react"
import { Button } from "@/components/ui/button"
import { Item, ItemActions, ItemContent, ItemDescription, ItemGroup, ItemMedia, ItemTitle } from "@/components/ui/item"
import { Example } from "@/docs/example"
import { Playground } from "@/docs/playground"

const body = (
  <>
    <ItemMedia><IconHeart aria-hidden /></ItemMedia>
    <ItemContent>
      <ItemTitle>Título del elemento</ItemTitle>
      <ItemDescription>Texto secundario de apoyo que puede ocupar más de una línea en pantallas estrechas</ItemDescription>
    </ItemContent>
  </>
)

function Examples() {
  return (
    <>
      <Example title="Variantes">
        <div className="flex w-full max-w-md flex-col gap-4">
          {(["default", "outline", "muted"] as const).map((v) => (
            <Item key={v} variant={v}>
              {body}
              <ItemActions><Button variant="secondary" size="sm">Ver</Button></ItemActions>
            </Item>
          ))}
        </div>
      </Example>
      <Example title="Tamaños">
        <div className="flex w-full max-w-md flex-col gap-4">
          {(["sm", "md"] as const).map((s) => <Item key={s} variant="outline" size={s}>{body}</Item>)}
        </div>
      </Example>
      <Example title="Como enlace o botón, y desactivado">
        <ItemGroup aria-label="Ajustes" className="max-w-md">
          <Item asChild variant="outline"><a href="#perfil">{body}<IconChevronRight aria-hidden className="size-5 shrink-0" /></a></Item>
          <Item asChild variant="muted"><button type="button">{body}</button></Item>
          <Item asChild variant="outline"><button type="button" disabled>{body}</button></Item>
        </ItemGroup>
      </Example>
    </>
  )
}

export default function Demo() {
  return (
    <>
      <Playground
        name="Item"
        controls={{ variant: { options: ["default", "outline", "muted"], value: "default" }, size: { options: ["sm", "md"], value: "md" }, media: true, description: true, actions: false, link: false }}
        slots={["media", "description", "actions", "link"]}
        code={({ media, description, actions, link }, props) => {
          const inner = [media && "<ItemMedia><IconHeart aria-hidden /></ItemMedia>", `<ItemContent>\n    <ItemTitle>Pan con manteca</ItemTitle>${description ? "\n    <ItemDescription>Con zurrapa de lomo</ItemDescription>" : ""}\n  </ItemContent>`, actions && !link && '<ItemActions><Button size="sm" variant="secondary">Pedir</Button></ItemActions>'].filter(Boolean).join("\n  ")
          return link ? `<Item asChild${props}>\n  <a href="/carta">\n  ${inner.replace(/\n/g, "\n  ")}\n  </a>\n</Item>` : `<Item${props}>\n  ${inner}\n</Item>`
        }}
        render={({ media, description, actions, link, ...args }) => {
          const inner = <>{media && <ItemMedia><IconHeart aria-hidden /></ItemMedia>}<ItemContent><ItemTitle>Pan con manteca</ItemTitle>{description && <ItemDescription>Con zurrapa de lomo</ItemDescription>}</ItemContent></>
          return link ? (
            <Item asChild className="max-w-sm" {...args}><a href="#carta">{inner}</a></Item>
          ) : (
            <Item className="max-w-sm" {...args}>{inner}{actions && <ItemActions><Button size="sm" variant="secondary">Pedir</Button></ItemActions>}</Item>
          )
        }}
      />
      <Examples />
    </>
  )
}
