import { Kbd, KbdGroup } from "@/components/ui/kbd"

export default function Demo() {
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
