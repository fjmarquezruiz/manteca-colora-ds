import { Bubble, BubbleContent, BubbleReactions } from "@/components/ui/bubble"
import { Example } from "@/docs/example"
import { Playground } from "@/docs/playground"

function Examples() {
  return (
    <div className="flex w-[480px] max-w-full flex-col gap-3">
      <Bubble variant="muted">
        <BubbleContent>¿Puedes resumir el informe de ventas del trimestre?</BubbleContent>
        <BubbleReactions><span>👍 1</span></BubbleReactions>
      </Bubble>
      <Bubble align="end"><BubbleContent>Claro. Te lo preparo ahora.</BubbleContent></Bubble>
      <Bubble variant="outline"><BubbleContent>Borrador guardado.</BubbleContent></Bubble>
      <Bubble variant="ghost"><BubbleContent>Las ventas suben un 12 % respecto al trimestre anterior, con la web como canal principal.</BubbleContent></Bubble>
      <Bubble variant="danger" align="end"><BubbleContent>No se pudo enviar. Reinténtalo.</BubbleContent></Bubble>
    </div>
  )
}

export default function Demo() {
  return (
    <>
      <Playground
        name="Bubble"
        controls={{ variant: { options: ["default", "muted", "outline", "ghost", "danger"], value: "default" }, align: { options: ["start", "end"], value: "start" }, reactions: false }}
        slots={["reactions"]}
        body={({ reactions }) => `<BubbleContent>¿Lo quieres con más pimentón?</BubbleContent>${reactions ? "\n  <BubbleReactions>👍 1</BubbleReactions>" : ""}`}
        render={({ reactions, ...args }) => (
        <div className="flex w-full max-w-sm flex-col"><Bubble {...args}><BubbleContent>¿Lo quieres con más pimentón?</BubbleContent>{reactions && <BubbleReactions>👍 1</BubbleReactions>}</Bubble></div>
        )}
      />
      <Example title="Variantes"><Examples /></Example>
    </>
  )
}
