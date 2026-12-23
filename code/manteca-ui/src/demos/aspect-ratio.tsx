import { AspectRatio } from "@/components/ui/aspect-ratio"

export default function Demo() {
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
