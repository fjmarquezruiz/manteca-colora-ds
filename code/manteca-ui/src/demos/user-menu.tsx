import { IconSettings, IconUser } from "@tabler/icons-react"
import { DropdownMenuItem } from "@/components/ui/dropdown-menu"
import { UserMenu } from "@/components/ui/user-menu"

const options = (
  <>
    <DropdownMenuItem><IconUser aria-hidden />Mi perfil</DropdownMenuItem>
    <DropdownMenuItem><IconSettings aria-hidden />Ajustes</DropdownMenuItem>
  </>
)

export default function Demo() {
  return (
    <div className="flex min-h-64 w-64 max-w-full flex-col items-start gap-6">
      <UserMenu name="Ana García" detail="ana@ejemplo.com" onSignOut={() => {}}>{options}</UserMenu>
      <UserMenu variant="full" name="Ana García" detail="ana@ejemplo.com" onSignOut={() => {}}>{options}</UserMenu>
      <UserMenu variant="full" name="Maximiliano Fernández de la Cueva" detail="maximiliano.fernandez@ejemplo.com" onSignOut={() => {}}>{options}</UserMenu>
    </div>
  )
}
