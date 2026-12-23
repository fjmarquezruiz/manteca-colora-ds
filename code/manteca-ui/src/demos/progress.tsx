import { Progress } from "@/components/ui/progress"

export default function Demo() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-4">
      {(["default", "success", "danger"] as const).map((v) =>
        (["sm", "md", "lg"] as const).map((s) => (
          <Progress key={v + s} variant={v} size={s} value={60} aria-label={`Subida ${v} ${s}`} />
        ))
      )}
      <div className="flex justify-between text-sm"><span id="l" className="font-bold">Subiendo archivo</span><span className="text-muted-foreground">60 %</span></div>
      <Progress value={60} aria-labelledby="l" />
      <Progress aria-label="Procesando" />
    </div>
  )
}
