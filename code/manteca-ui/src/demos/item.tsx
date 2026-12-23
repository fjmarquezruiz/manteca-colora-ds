import { IconChevronRight, IconHeart } from "@tabler/icons-react"
import { Button } from "@/components/ui/button"
import { Item, ItemActions, ItemContent, ItemDescription, ItemGroup, ItemMedia, ItemTitle } from "@/components/ui/item"

const body = (
  <>
    <ItemMedia><IconHeart aria-hidden /></ItemMedia>
    <ItemContent>
      <ItemTitle>Título del elemento</ItemTitle>
      <ItemDescription>Texto secundario de apoyo que puede ocupar más de una línea en pantallas estrechas</ItemDescription>
    </ItemContent>
  </>
)

export default function Demo() {
  return (
    <div className="flex w-full max-w-md flex-col gap-4">
      {(["default", "outline", "muted"] as const).map((v) =>
        (["sm", "md"] as const).map((s) => (
          <Item key={v + s} variant={v} size={s}>
            {body}
            <ItemActions><Button variant="secondary" size="sm">Ver</Button></ItemActions>
          </Item>
        ))
      )}
      <ItemGroup aria-label="Ajustes">
        <Item asChild variant="outline"><a href="#perfil">{body}<IconChevronRight aria-hidden className="size-5 shrink-0" /></a></Item>
        <Item asChild variant="muted"><button type="button">{body}</button></Item>
        <Item asChild variant="outline"><button type="button" disabled>{body}</button></Item>
      </ItemGroup>
    </div>
  )
}
