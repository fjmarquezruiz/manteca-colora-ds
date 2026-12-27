import { AspectRatio } from "@/components/ui/aspect-ratio"
import { Example } from "@/docs/example"
import { Playground } from "@/docs/playground"

const ratios = { "16 / 9": 16 / 9, "4 / 3": 4 / 3, "1 / 1": 1, "9 / 16": 9 / 16 }

function Examples() {
  return (
    <div className="flex w-[360px] max-w-full flex-col gap-4">
      {([["16:9", 16 / 9], ["4:3", 4 / 3], ["1:1", 1]] as const).map(([name, ratio]) => (
        <AspectRatio key={name} ratio={ratio}>
          <div className="flex size-full items-center justify-center rounded-lg border bg-layer-02 text-sm text-foreground-subtle">{name}</div>
        </AspectRatio>
      ))}
    </div>
  )
}

export default function Demo() {
  return (
    <>
      <Playground
        name="AspectRatio"
        controls={{ ratio: { options: ["16 / 9", "4 / 3", "1 / 1", "9 / 16"], value: "16 / 9" } }}
        code={({ ratio }) => `<AspectRatio ratio={${ratio}}>\n  <img src="foto.jpg" alt="" />\n</AspectRatio>`}
        render={(args) => (
        <div className="w-48"><AspectRatio ratio={ratios[args.ratio]}><div className="flex size-full items-center justify-center rounded-lg border bg-layer-02 text-sm text-foreground-subtle">{args.ratio}</div></AspectRatio></div>
        )}
      />
      <Example title="Proporciones"><Examples /></Example>
    </>
  )
}
