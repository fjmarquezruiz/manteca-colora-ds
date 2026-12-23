import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@/components/ui/hover-card"
import { Link } from "@/components/ui/link"

export default function Demo() {
  return (
    <div className="min-h-56">
      <p className="text-base">
        Revisado por{" "}
        <HoverCard openDelay={200}>
          <HoverCardTrigger asChild><Link href="#ana">Ana Ruiz</Link></HoverCardTrigger>
          <HoverCardContent>
            <Avatar><AvatarFallback>AR</AvatarFallback></Avatar>
            <div className="flex flex-col gap-1">
              <p className="font-bold">Ana Ruiz</p>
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
