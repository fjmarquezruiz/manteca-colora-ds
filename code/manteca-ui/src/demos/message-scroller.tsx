import * as React from "react"
import { Bubble, BubbleContent } from "@/components/ui/bubble"
import { Button } from "@/components/ui/button"
import { MessageScroller } from "@/components/ui/message-scroller"
import { Example } from "@/docs/example"
import { Playground } from "@/docs/playground"

function Examples() {
  const [items, setItems] = React.useState(Array.from({ length: 12 }, (_, i) => `Mensaje ${i + 1}`))
  return (
    <div className="flex w-[360px] max-w-full flex-col gap-2">
      <MessageScroller aria-label="Conversación" className="h-80 rounded-md border">
        <div className="flex flex-col gap-2">
          {items.map((t, i) => (
            <Bubble key={t} align={i % 2 ? "end" : "start"} variant={i % 2 ? "default" : "muted"}><BubbleContent>{t}</BubbleContent></Bubble>
          ))}
        </div>
      </MessageScroller>
      <Button variant="secondary" onClick={() => setItems((x) => [...x, `Mensaje ${x.length + 1}`])}>Añadir mensaje</Button>
    </div>
  )
}

export default function Demo() {
  return (
    <>
      <Playground
        name="MessageScroller"
        controls={{ messages: { value: 8, min: 1, max: 30 }, variant: { options: ["default", "soft"], value: "default" }, visibility: { options: ["always", "scroll"], value: "always" } }}
        slots={["messages"]}
        code={(_, props) => `<MessageScroller aria-label="Conversación" className="h-48"${props}>\n  {mensajes.map((m) => (\n    <Bubble key={m.id} variant="muted"><BubbleContent>{m.texto}</BubbleContent></Bubble>\n  ))}\n</MessageScroller>`}
        render={({ messages, ...args }) => (
        <MessageScroller aria-label="Conversación de ejemplo" className="h-48 w-72 max-w-full rounded-md border" {...args}><div className="flex flex-col gap-2">{Array.from({ length: messages }, (_, i) => <Bubble key={i} variant="muted"><BubbleContent>Mensaje {i + 1}</BubbleContent></Bubble>)}</div></MessageScroller>
        )}
      />
      <Example title="Conversación"><Examples /></Example>
    </>
  )
}
