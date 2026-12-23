import { IconExternalLink } from "@tabler/icons-react"
import { Link } from "@/components/ui/link"

export default function Demo() {
  return (
    <div className="flex flex-col gap-4">
      {(["default", "neutral", "danger"] as const).map((variant) => (
        <div key={variant} className="flex flex-wrap items-center gap-6">
          {(["sm", "md", "lg"] as const).map((size) => <Link key={size} href="#detalles" variant={variant} size={size}>Ver detalles</Link>)}
          <Link href="#ayuda" variant={variant}>Ayuda<IconExternalLink aria-hidden /></Link>
          <Link href="#detalles" variant={variant} aria-disabled>Desactivado</Link>
        </div>
      ))}
    </div>
  )
}
