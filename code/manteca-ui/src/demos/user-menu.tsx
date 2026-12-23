import { IconSettings, IconUser } from "@tabler/icons-react"
import { DropdownMenuItem } from "@/components/ui/dropdown-menu"
import { UserMenu } from "@/components/ui/user-menu"
import { Playground } from "@/docs/playground"

const options = (
  <>
    <DropdownMenuItem><IconUser aria-hidden />Mi perfil</DropdownMenuItem>
    <DropdownMenuItem><IconSettings aria-hidden />Ajustes</DropdownMenuItem>
  </>
)

function Examples() {
  return (
    <div className="flex min-h-64 w-64 max-w-full flex-col items-start gap-6">
      <UserMenu name="Ana García" detail="ana@ejemplo.com" onSignOut={() => {}}>{options}</UserMenu>
      <UserMenu variant="full" name="Ana García" detail="ana@ejemplo.com" onSignOut={() => {}}>{options}</UserMenu>
      <UserMenu variant="full" name="Maximiliano Fernández de la Cueva" detail="maximiliano.fernandez@ejemplo.com" onSignOut={() => {}}>{options}</UserMenu>
    </div>
  )
}

export default function Demo() {
  return (
    <>
      <Playground
        name="UserMenu"
        fixed='onSignOut={salir}'
        controls={{ variant: { options: ["avatar", "full"], value: "avatar" }, name: "Ana García", detail: "ana@ejemplo.com" }}
        body={'<DropdownMenuItem>Mi perfil</DropdownMenuItem>'}
        render={(args) => (
        <div className="w-64 max-w-full"><UserMenu onSignOut={() => {}} {...args}>{options}</UserMenu></div>
        )}
      />
      <Examples />
    </>
  )
}
