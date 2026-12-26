import * as React from "react"
import { IconAlertTriangle, IconFile, IconX } from "@tabler/icons-react"
import { cn } from "@/lib/utils"
import { Button } from "./button"
import { Spinner } from "./spinner"

export interface AttachmentProps extends Omit<React.ComponentProps<"div">, "children"> {
  /** Nombre del archivo. */
  name: string
  /** Tipo y peso, o el motivo del error. */
  description: string
  /** Situación del archivo: listo, subiendo o con error. */
  state?: "done" | "uploading" | "error"
  /** Tamaño de la tarjeta. */
  size?: "sm" | "md"
  /** Miniatura. Sin ella se muestra el icono de archivo. */
  image?: string
  /** Convierte el nombre en enlace y toda la tarjeta en zona pulsable. */
  href?: string
  /** Con él aparece el botón de quitar. */
  onRemove?: () => void
}

/** Archivo adjunto en un mensaje o en el cuadro de escritura. */
export function Attachment({ name, description, state = "done", size = "md", image, href, onRemove, className, ...props }: AttachmentProps) {
  const sm = size === "sm"
  return (
    <div
      data-slot="attachment"
      data-state={state}
      className={cn(
        "relative flex w-64 max-w-full min-w-0 items-center rounded-xl border bg-card text-card-foreground data-[state=error]:border-field-border-error",
        sm ? "gap-2 p-1.5" : "gap-3 p-2",
        href && "has-[a:hover]:bg-accent has-[a:focus-visible]:ring-2 has-[a:focus-visible]:ring-ring has-[a:focus-visible]:ring-offset-2 has-[a:focus-visible]:ring-offset-background",
        className
      )}
      {...props}
    >
      <div className={cn("flex shrink-0 items-center justify-center overflow-hidden rounded-lg bg-layer-02", sm ? "size-8" : "size-10")}>
        {state === "uploading" ? (
          <Spinner size="sm" aria-label={`Subiendo ${name}`} />
        ) : state === "error" ? (
          <IconAlertTriangle aria-hidden className="size-4 text-field-helper-error" />
        ) : image ? (
          <img src={image} alt="" className="size-full object-cover" />
        ) : (
          <IconFile aria-hidden className="size-4" />
        )}
      </div>
      <div className="flex min-w-0 flex-1 flex-col">
        {href ? (
          <a href={href} className="truncate text-sm font-medium outline-none after:absolute after:inset-0 after:rounded-xl">{name}</a>
        ) : (
          <span title={name} className="truncate text-sm font-medium">{name}</span>
        )}
        <span role={state === "error" ? "alert" : undefined} className={cn("truncate text-xs", state === "error" ? "text-field-helper-error" : "text-foreground-subtle")}>
          {description}
        </span>
      </div>
      {onRemove && (
        <Button variant="ghost" size="icon-sm" aria-label={`Quitar ${name}`} className="relative shrink-0" onClick={onRemove}>
          <IconX aria-hidden />
        </Button>
      )}
    </div>
  )
}
