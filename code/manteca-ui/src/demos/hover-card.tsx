import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@/components/ui/hover-card"
import { Link } from "@/components/ui/link"
import { Example } from "@/docs/example"
import { Playground } from "@/docs/playground"

function Examples() {
  return (
    <div className="min-h-56">
      <p className="text-base">
        Revisado por{" "}
        <HoverCard openDelay={200}>
          <HoverCardTrigger asChild><Link href="#ana">Ana Ruiz</Link></HoverCardTrigger>
          <HoverCardContent>
            <Avatar><AvatarFallback>AR</AvatarFallback></Avatar>
            <div className="flex flex-col gap-1">
              <p className="font-medium">Ana Ruiz</p>
              <p className="text-foreground-subtle">Diseñadora de producto. Trabaja en el sistema de diseño.</p>
              <p className="text-xs text-foreground-subtle">En el equipo desde 2024</p>
            </div>
          </HoverCardContent>
        </HoverCard>
        .
      </p>
    </div>
  )
}

export default function Demo() {
  return (
    <>
      <Playground
        name="HoverCardContent"
        controls={{ size: { options: ["sm", "md"], value: "md" }, side: { options: ["bottom", "right", "top", "left"], value: "bottom" }, align: { options: ["start", "center", "end"], value: "center" } }}
        code={(_, props) => `<HoverCard>\n  <HoverCardTrigger asChild><Link href="/luis">Luis Gil</Link></HoverCardTrigger>\n  <HoverCardContent${props}>\n    <p>Luis Gil, desarrollo</p>\n  </HoverCardContent>\n</HoverCard>`}
        render={(args) => (
        <HoverCard openDelay={200}><HoverCardTrigger asChild><Link href="#luis">Luis Gil</Link></HoverCardTrigger><HoverCardContent {...args}><p className="font-medium">Luis Gil, desarrollo</p></HoverCardContent></HoverCard>
        )}
      />
      <Example title="En un texto"><Examples /></Example>
    </>
  )
}
