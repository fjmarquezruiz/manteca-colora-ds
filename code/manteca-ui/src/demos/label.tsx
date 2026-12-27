import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Example } from "@/docs/example"
import { Playground } from "@/docs/playground"

function Examples() {
  return (
    <>
      <Example title="Tamaños">
        <div className="flex w-full max-w-sm flex-col gap-4">
          {(["sm", "md", "lg"] as const).map((size) => (
            <div key={size} className="flex flex-col gap-1.5">
              <Label size={size} htmlFor={`nombre-${size}`}>Nombre</Label>
              <Input size={size} id={`nombre-${size}`} />
            </div>
          ))}
        </div>
      </Example>
      <Example title="Opcional">
        <div className="flex w-full max-w-sm flex-col gap-4">
          <div className="flex flex-col gap-1.5"><Label optional htmlFor="telefono">Teléfono</Label><Input id="telefono" type="tel" /></div>
        </div>
      </Example>
    </>
  )
}

export default function Demo() {
  return (
    <>
      <Playground
        name="Label"
        controls={{ size: { options: ["sm", "md", "lg"], value: "md" }, optional: false, children: "Nombre" }}
        render={(args) => (
        <Label {...args} />
        )}
      />
      <Examples />
    </>
  )
}
