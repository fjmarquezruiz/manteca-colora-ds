import { Bubble, BubbleContent, BubbleReactions } from "@/components/ui/bubble"

export default function Demo() {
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
