import { Separator } from "@/components/ui/separator"

export default function Demo() {
  return (
    <div className="flex w-full max-w-md flex-col gap-6">
      <Separator />
      <Separator>o</Separator>
      <div className="flex h-10 items-center gap-4 text-sm"><span>Perfil</span><Separator orientation="vertical" /><span>Equipo</span><Separator orientation="vertical" /><span>Ajustes</span></div>
      <div className="flex h-32 gap-4 text-sm"><span>Entrar</span><Separator orientation="vertical">o</Separator><span>Crear cuenta</span></div>
    </div>
  )
}
