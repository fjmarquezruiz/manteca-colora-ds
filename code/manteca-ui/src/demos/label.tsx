import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Playground } from "@/docs/playground"

function Examples() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-6">
      {(["sm", "md", "lg"] as const).map((size) => (
        <div key={size} className="flex flex-col gap-1.5">
          <Label size={size} htmlFor={`nombre-${size}`}>Nombre</Label>
          <Input size={size} id={`nombre-${size}`} />
        </div>
      ))}
      <div className="flex flex-col gap-1.5"><Label optional htmlFor="telefono">Teléfono</Label><Input id="telefono" type="tel" /></div>
    </div>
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
