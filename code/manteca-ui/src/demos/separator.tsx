import { Separator } from "@/components/ui/separator"
import { Playground } from "@/docs/playground"

function Examples() {
  return (
    <div className="flex w-full max-w-md flex-col gap-6">
      <Separator />
      <Separator>o</Separator>
      <div className="flex h-10 items-center gap-4 text-sm"><span>Perfil</span><Separator orientation="vertical" /><span>Equipo</span><Separator orientation="vertical" /><span>Ajustes</span></div>
      <div className="flex h-32 gap-4 text-sm"><span>Entrar</span><Separator orientation="vertical">o</Separator><span>Crear cuenta</span></div>
    </div>
  )
}

export default function Demo() {
  return (
    <>
      <Playground
        name="Separator"
        controls={{ orientation: { options: ["horizontal", "vertical"], value: "horizontal" }, children: "" }}
        render={(args) => (
        <div className="flex h-24 w-full max-w-sm items-center justify-center"><Separator {...args} /></div>
        )}
      />
      <Examples />
    </>
  )
}
