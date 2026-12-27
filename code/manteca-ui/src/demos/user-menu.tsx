import { IconSettings, IconUser } from "@tabler/icons-react"
import { DropdownMenuItem } from "@/components/ui/dropdown-menu"
import { UserMenu } from "@/components/ui/user-menu"
import { Example } from "@/docs/example"
import { Playground } from "@/docs/playground"

const options = (
  <>
    <DropdownMenuItem><IconUser aria-hidden />Mi perfil</DropdownMenuItem>
    <DropdownMenuItem><IconSettings aria-hidden />Ajustes</DropdownMenuItem>
  </>
)

function Examples() {
  return (
    <>
      <Example title="Solo avatar">
        <UserMenu name="Ana García" detail="ana@ejemplo.com" onSignOut={() => {}}>{options}</UserMenu>
      </Example>
      <Example title="Con nombre">
        <div className="flex w-64 max-w-full flex-col gap-4">
          <UserMenu variant="full" name="Ana García" detail="ana@ejemplo.com" onSignOut={() => {}}>{options}</UserMenu>
          <UserMenu variant="full" name="Maximiliano Fernández de la Cueva" detail="maximiliano.fernandez@ejemplo.com" onSignOut={() => {}}>{options}</UserMenu>
        </div>
      </Example>
    </>
  )
}

/** Imagen de relleno, sin archivos ni red. */
const photo = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 4 4'%3E%3Cpath fill='%23888' d='M0 0h4v4H0z'/%3E%3C/svg%3E"

export default function Demo() {
  return (
    <>
      <Playground
        name="UserMenu"
        fixed={({ image }) => `onSignOut={salir}${image ? ' image="ana.jpg"' : ""}`}
        controls={{ variant: { options: ["avatar", "full"], value: "avatar" }, name: "Ana García", detail: "ana@ejemplo.com", image: false }}
        slots={["image"]}
        body={'<DropdownMenuItem>Mi perfil</DropdownMenuItem>'}
        render={({ image, ...args }) => (
        <div className="w-64 max-w-full"><UserMenu key={String(image)} image={image ? photo : undefined} onSignOut={() => {}} {...args}>{options}</UserMenu></div>
        )}
      />
      <Examples />
    </>
  )
}
