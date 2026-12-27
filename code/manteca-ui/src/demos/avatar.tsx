import { IconUser } from "@tabler/icons-react"
import { Avatar, AvatarFallback, AvatarGroup, AvatarImage } from "@/components/ui/avatar"
import { Example } from "@/docs/example"
import { Playground } from "@/docs/playground"

function Examples() {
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

/** Imagen de relleno, sin archivos ni red. */
const photo = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 4 4'%3E%3Cpath fill='%23888' d='M0 0h4v4H0z'/%3E%3C/svg%3E"

export default function Demo() {
  return (
    <>
      <Playground
        name="Avatar"
        fixed='aria-label="Ana García"'
        controls={{ size: { options: ["sm", "md", "lg"], value: "md" }, initials: "AG", icon: false, image: false, group: false }}
        slots={["initials", "icon", "image", "group"]}
        code={({ initials, icon, image, group }, props) => {
          const inner = `${image ? '<AvatarImage src="ana.jpg" alt="" />' : ""}<AvatarFallback>${icon ? "<IconUser aria-hidden />" : initials}</AvatarFallback>`
          const one = `<Avatar aria-label="Ana García"${props}>${inner}</Avatar>`
          return group ? `<AvatarGroup>\n  ${one}\n  <Avatar aria-label="Luis Gil"${props}><AvatarFallback>LG</AvatarFallback></Avatar>\n</AvatarGroup>` : one
        }}
        render={({ size, initials, icon, image, group }) => {
          const one = <Avatar key={String(image)} size={size} aria-label="Ana García">{image && <AvatarImage src={photo} alt="" />}<AvatarFallback>{icon ? <IconUser aria-hidden /> : initials}</AvatarFallback></Avatar>
          return group ? <AvatarGroup>{one}<Avatar size={size} aria-label="Luis Gil"><AvatarFallback>LG</AvatarFallback></Avatar></AvatarGroup> : one
        }}
      />
      <Example title="Tamaños"><Examples /></Example>
    </>
  )
}
