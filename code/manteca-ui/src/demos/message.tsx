import { IconCopy, IconRefresh } from "@tabler/icons-react"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Bubble, BubbleContent } from "@/components/ui/bubble"
import { Button } from "@/components/ui/button"
import { Message, MessageAvatar, MessageContent, MessageFooter, MessageGroup, MessageHeader } from "@/components/ui/message"
import { Example } from "@/docs/example"
import { Playground } from "@/docs/playground"

function Examples() {
  return (
    <MessageGroup className="w-[480px] max-w-full">
      <Message align="end">
        <MessageAvatar><Avatar size="sm" aria-label="Tú"><AvatarFallback>TÚ</AvatarFallback></Avatar></MessageAvatar>
        <MessageContent>
          <MessageHeader><span>Tú</span><time>10:24</time></MessageHeader>
          <Bubble align="end"><BubbleContent>Resume las ventas del trimestre.</BubbleContent></Bubble>
        </MessageContent>
      </Message>
      <Message>
        <MessageAvatar><Avatar size="sm" aria-label="Asistente"><AvatarFallback>IA</AvatarFallback></Avatar></MessageAvatar>
        <MessageContent>
          <MessageHeader><span>Asistente</span><time>10:24</time></MessageHeader>
          <Bubble variant="muted"><BubbleContent>Las ventas suben un 12 %, con la web como canal principal.</BubbleContent></Bubble>
          <MessageFooter>
            <Button variant="ghost" size="icon-sm" aria-label="Copiar respuesta"><IconCopy aria-hidden /></Button>
            <Button variant="ghost" size="icon-sm" aria-label="Generar de nuevo"><IconRefresh aria-hidden /></Button>
          </MessageFooter>
        </MessageContent>
      </Message>
    </MessageGroup>
  )
}

export default function Demo() {
  return (
    <>
      <Playground
        name="Message"
        controls={{ align: { options: ["start", "end"], value: "start" }, avatar: true, header: true, footer: false }}
        slots={["avatar", "header", "footer"]}
        body={({ align, avatar, header, footer }) => [avatar && '<MessageAvatar><Avatar size="sm" aria-label="Ana García"><AvatarFallback>AG</AvatarFallback></Avatar></MessageAvatar>', `<MessageContent>${header ? "\n    <MessageHeader><span>Ana García</span><time>9:30</time></MessageHeader>" : ""}\n    <Bubble variant="muted"${align === "end" ? ' align="end"' : ""}><BubbleContent>¿Desayunamos?</BubbleContent></Bubble>${footer ? "\n    <MessageFooter>Leído</MessageFooter>" : ""}\n  </MessageContent>`].filter(Boolean).join("\n  ")}
        render={({ align, avatar, header, footer }) => (
        <Message className="w-full max-w-md" align={align}>
          {avatar && <MessageAvatar><Avatar size="sm" aria-label="Ana García"><AvatarFallback>AG</AvatarFallback></Avatar></MessageAvatar>}
          <MessageContent>{header && <MessageHeader><span>Ana García</span><time>9:30</time></MessageHeader>}<Bubble variant="muted" align={align}><BubbleContent>¿Desayunamos?</BubbleContent></Bubble>{footer && <MessageFooter>Leído</MessageFooter>}</MessageContent>
        </Message>
        )}
      />
      <Example title="Conversación"><Examples /></Example>
    </>
  )
}
