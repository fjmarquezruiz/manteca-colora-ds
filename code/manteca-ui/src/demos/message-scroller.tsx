import * as React from "react"
import { Bubble, BubbleContent } from "@/components/ui/bubble"
import { Button } from "@/components/ui/button"
import { MessageScroller } from "@/components/ui/message-scroller"

export default function Demo() {
  const [items, setItems] = React.useState(Array.from({ length: 12 }, (_, i) => `Mensaje ${i + 1}`))
  return (
    <div className="flex w-[360px] max-w-full flex-col gap-2">
      <MessageScroller aria-label="Conversación" className="h-80 rounded-lg border">
        <div className="flex flex-col gap-2">
          {items.map((t, i) => (
            <Bubble key={t} align={i % 2 ? "end" : "start"} variant={i % 2 ? "default" : "muted"}><BubbleContent>{t}</BubbleContent></Bubble>
          ))}
        </div>
      </MessageScroller>
      <Button variant="outline" onClick={() => setItems((x) => [...x, `Mensaje ${x.length + 1}`])}>Añadir mensaje</Button>
    </div>
  )
}
