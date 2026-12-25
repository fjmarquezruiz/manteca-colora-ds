import { Kbd, KbdGroup } from "@/components/ui/kbd"
import { Playground } from "@/docs/playground"

function Examples() {
  return (
    <>
      {(["default", "outline"] as const).map((v) =>
        (["sm", "md"] as const).map((s) => (
          <div key={v + s} className="flex gap-3">
            <Kbd variant={v} size={s}>Esc</Kbd>
            <Kbd variant={v} size={s}>K</Kbd>
            <KbdGroup><Kbd variant={v} size={s}>Ctrl</Kbd><Kbd variant={v} size={s}>Shift</Kbd><Kbd variant={v} size={s}>P</Kbd></KbdGroup>
          </div>
        ))
      )}
    </>
  )
}

export default function Demo() {
  return (
    <>
      <Playground
        name="Kbd"
        controls={{ variant: { options: ["default", "outline"], value: "default" }, size: { options: ["sm", "md"], value: "md" }, children: "Esc", group: false }}
        slots={["group"]}
        code={({ group, children }, props) => (group ? `<KbdGroup>\n  <Kbd${props}>Ctrl</Kbd>\n  <Kbd${props}>${children}</Kbd>\n</KbdGroup>` : `<Kbd${props}>${children}</Kbd>`)}
        render={({ group, ...args }) => (group ? <KbdGroup><Kbd variant={args.variant} size={args.size}>Ctrl</Kbd><Kbd {...args} /></KbdGroup> : <Kbd {...args} />)}
      />
      <Examples />
    </>
  )
}
