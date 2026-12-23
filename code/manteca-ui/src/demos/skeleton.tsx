import { Skeleton } from "@/components/ui/skeleton"

export default function Demo() {
  return (
    <div aria-busy="true" className="flex w-full max-w-sm flex-col gap-4">
      <span role="status" className="sr-only">Cargando</span>
      {(["sm", "md", "lg"] as const).map((s) => (
        <div key={s} className="flex items-center gap-4">
          <Skeleton variant="circle" size={s} />
          <span className="flex flex-1 flex-col gap-2"><Skeleton size={s} /><Skeleton size="sm" className="w-2/3" /></span>
        </div>
      ))}
      {(["sm", "md", "lg"] as const).map((s) => <Skeleton key={s} variant="block" size={s} />)}
    </div>
  )
}
