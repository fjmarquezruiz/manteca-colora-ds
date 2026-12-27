import { Progress } from "@/components/ui/progress"
import { Example } from "@/docs/example"
import { Playground } from "@/docs/playground"

function Examples() {
  return (
    <>
      <Example title="Variantes">
        <div className="flex w-full max-w-sm flex-col gap-4">
          {(["default", "info", "success", "warning", "danger"] as const).map((v) => <Progress key={v} variant={v} value={60} aria-label={`Subida ${v}`} />)}
        </div>
      </Example>
      <Example title="Tamaños">
        <div className="flex w-full max-w-sm flex-col gap-4">
          {(["sm", "md", "lg"] as const).map((s) => <Progress key={s} size={s} value={60} aria-label={`Subida ${s}`} />)}
        </div>
      </Example>
      <Example title="Con etiqueta y valor">
        <div className="flex w-full max-w-sm flex-col gap-2">
          <div className="flex justify-between text-sm"><span id="l" className="font-medium">Subiendo archivo</span><span className="text-muted-foreground">60 %</span></div>
          <Progress value={60} aria-labelledby="l" />
        </div>
      </Example>
      <Example title="Sin valor conocido">
        <Progress className="max-w-sm" aria-label="Procesando" />
      </Example>
    </>
  )
}

export default function Demo() {
  return (
    <>
      <Playground
        name="Progress"
        fixed='aria-label="Subida"'
        controls={{ variant: { options: ["default", "info", "success", "warning", "danger"], value: "default" }, size: { options: ["sm", "md", "lg"], value: "md" }, value: { value: 60, min: 0, max: 100 } }}
        render={(args) => (
        <Progress className="max-w-sm" aria-label="Progreso de ejemplo" {...args} />
        )}
      />
      <Examples />
    </>
  )
}
