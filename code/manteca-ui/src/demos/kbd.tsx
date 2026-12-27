import { Kbd, KbdGroup } from "@/components/ui/kbd"
import { Example } from "@/docs/example"
import { Playground } from "@/docs/playground"

function Examples() {
  return (
    <>
      <Example title="Variantes">
        <div className="flex flex-wrap items-center gap-6">
          {(["default", "outline"] as const).map((v) => (
            <KbdGroup key={v}><Kbd variant={v}>Ctrl</Kbd><Kbd variant={v}>Shift</Kbd><Kbd variant={v}>P</Kbd></KbdGroup>
          ))}
        </div>
      </Example>
      <Example title="Tamaños">
        <div className="flex flex-wrap items-center gap-6">
          {(["sm", "md"] as const).map((s) => (
            <KbdGroup key={s}><Kbd size={s}>Ctrl</Kbd><Kbd size={s}>Shift</Kbd><Kbd size={s}>P</Kbd></KbdGroup>
          ))}
        </div>
      </Example>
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
