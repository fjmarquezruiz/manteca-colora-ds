import { IconUser } from "@tabler/icons-react"
import { Avatar, AvatarFallback, AvatarGroup } from "@/components/ui/avatar"

export default function Demo() {
  return (
    <div className="flex flex-col gap-6">
      {(["sm", "md", "lg"] as const).map((size) => (
        <div key={size} className="flex items-center gap-4">
          <Avatar size={size} aria-label="Ana García"><AvatarFallback>AG</AvatarFallback></Avatar>
          <Avatar size={size} aria-label="Persona sin nombre"><AvatarFallback><IconUser aria-hidden /></AvatarFallback></Avatar>
          <AvatarGroup>
            <Avatar size={size} aria-label="Ana García"><AvatarFallback>AG</AvatarFallback></Avatar>
            <Avatar size={size} aria-label="Javier Mora"><AvatarFallback>JM</AvatarFallback></Avatar>
            <Avatar size={size} aria-label="Lucía Pérez"><AvatarFallback>LP</AvatarFallback></Avatar>
          </AvatarGroup>
        </div>
      ))}
    </div>
  )
}
