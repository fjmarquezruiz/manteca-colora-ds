import { Separator } from "@/components/ui/separator"
import { Example } from "@/docs/example"
import { Playground } from "@/docs/playground"

function Examples() {
  return (
    <>
      <Example title="Horizontal, solo y con texto">
        <Separator className="max-w-md" />
        <Separator className="max-w-md">o</Separator>
      </Example>
      <Example title="Vertical, solo y con texto">
        <div className="flex h-10 items-center gap-4 text-sm"><span>Perfil</span><Separator orientation="vertical" /><span>Equipo</span><Separator orientation="vertical" /><span>Ajustes</span></div>
        <div className="flex h-32 items-center gap-4 text-sm"><span>Entrar</span><Separator orientation="vertical">o</Separator><span>Crear cuenta</span></div>
      </Example>
    </>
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
