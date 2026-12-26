"use client"

import * as React from "react"
import { IconCircleCheck, IconCircleX, IconLoader2, IconUpload, IconX } from "@tabler/icons-react"
import { Progress } from "@/components/ui/progress"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { useFieldControl } from "./field-context"

/** Comprueba el archivo contra la lista `accept` del input. */
function accepts(file: File, accept?: string) {
  if (!accept) return true
  return accept.split(",").some((raw) => {
    const rule = raw.trim().toLowerCase()
    if (rule.startsWith(".")) return file.name.toLowerCase().endsWith(rule)
    if (rule.endsWith("/*")) return file.type.startsWith(rule.slice(0, -1))
    return file.type === rule
  })
}

/**
 * Zona para seleccionar o arrastrar archivos. Valida `accept` y `maxSize` (bytes);
 * los rechazados llegan a `onReject`. Valida también en el servidor.
 */
export function FileUpload({
  className,
  size = "md",
  accept,
  multiple,
  maxSize,
  invalid: ownInvalid,
  hint,
  onFiles,
  onReject,
  onClick,
  onDragOver,
  onDragLeave,
  children = "Arrastra archivos o selecciónalos",
  ...rest
}: Omit<React.ComponentProps<"button">, "onDrop"> & {
  /** Alto de la zona y texto. */
  size?: "sm" | "md"
  /** Tipos admitidos, como en un `input`. */
  accept?: string
  /** Permite varios archivos. */
  multiple?: boolean
  /** Peso máximo por archivo, en bytes. */
  maxSize?: number
  /** Marca la zona como errónea. */
  invalid?: boolean
  /** Ayuda o mensaje de error bajo el texto. */
  hint?: React.ReactNode
  /** Recibe los archivos válidos. */
  onFiles?: (files: File[]) => void
  /** Recibe los rechazados y el motivo. */
  onReject?: (files: File[], reason: "type" | "size" | "count") => void
}) {
  const { status, disabled, "aria-describedby": describedBy, ...props } = useFieldControl(rest)
  const invalid = ownInvalid ?? status === "error"
  const input = React.useRef<HTMLInputElement>(null)
  const [dragging, setDragging] = React.useState(false)
  const hintId = React.useId()

  const receive = (list: FileList | null) => {
    let files = Array.from(list ?? [])
    if (!multiple && files.length > 1) {
      onReject?.(files.slice(1), "count")
      files = files.slice(0, 1)
    }
    const badType = files.filter((f) => !accepts(f, accept))
    const tooBig = files.filter((f) => accepts(f, accept) && maxSize !== undefined && f.size > maxSize)
    if (badType.length) onReject?.(badType, "type")
    if (tooBig.length) onReject?.(tooBig, "size")
    const good = files.filter((f) => !badType.includes(f) && !tooBig.includes(f))
    if (good.length) onFiles?.(good)
  }

  return (
    <>
      <button
        type="button"
        data-slot="file-upload"
        data-dragging={dragging || undefined}
        data-invalid={invalid || undefined}
        aria-describedby={[describedBy, hint && hintId].filter(Boolean).join(" ") || undefined}
        disabled={disabled}
        onClick={(e) => {
          onClick?.(e)
          if (!e.defaultPrevented) input.current?.click()
        }}
        onDragOver={(e) => {
          onDragOver?.(e)
          e.preventDefault()
          if (!disabled) setDragging(true)
        }}
        onDragLeave={(e) => {
          onDragLeave?.(e)
          if (!e.currentTarget.contains(e.relatedTarget as Node)) setDragging(false)
        }}
        onDrop={(e) => {
          e.preventDefault()
          setDragging(false)
          if (!disabled) receive(e.dataTransfer.files)
        }}
        className={cn(
          "flex w-full flex-col items-center gap-2 rounded-xl border border-dashed border-input bg-field px-4 text-center text-field-foreground outline-none transition-colors motion-reduce:transition-none hover:border-field-border-hover hover:bg-field-hover focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:border-field-border-disabled disabled:bg-field-disabled disabled:text-field-foreground-disabled data-dragging:border-ring data-dragging:bg-field-pressed data-dragging:ring-1 data-dragging:ring-ring data-dragging:ring-inset data-invalid:border-field-border-error",
          size === "sm" ? "py-4 text-sm" : "py-8 text-base",
          className
        )}
        {...props}
      >
        <IconUpload aria-hidden className={size === "sm" ? "size-5" : "size-6"} />
        <span className="font-medium">{dragging ? "Suelta para subir" : children}</span>
        {hint && (
          <span id={hintId} role={invalid ? "alert" : undefined} className={cn(size === "sm" ? "text-xs" : "text-sm", !disabled && (invalid ? "text-field-helper-error" : "text-field-helper"))}>
            {hint}
          </span>
        )}
      </button>
      <input
        ref={input}
        type="file"
        hidden
        accept={accept}
        multiple={multiple}
        onChange={(e) => {
          receive(e.target.files)
          e.target.value = ""
        }}
      />
    </>
  )
}

/** Archivo de la lista: en curso (`progress`), completo o con `error`. */
export function FileUploadItem({
  className,
  name,
  detail,
  progress,
  error,
  onRemove,
  ...props
}: React.ComponentProps<"li"> & {
  /** Nombre del archivo. */
  name: string
  /** Dato secundario, p. ej. el peso. */
  detail?: string
  /** Avance de 0 a 100; por debajo de 100 se ve la barra. */
  progress?: number
  /** Motivo del fallo; marca la fila en rojo. */
  error?: string
  /** Con él aparece el botón de quitar. */
  onRemove?: () => void
}) {
  const uploading = !error && progress !== undefined && progress < 100
  const Icon = error ? IconCircleX : uploading ? IconLoader2 : IconCircleCheck
  return (
    <li data-slot="file-upload-item" className={cn("flex items-center gap-3 rounded-lg border py-2 pr-2 pl-3", error && "border-field-border-error", className)} {...props}>
      <Icon
        aria-hidden
        className={cn("size-4 shrink-0", error ? "text-field-helper-error" : uploading ? "animate-spin text-muted-foreground motion-reduce:animate-none" : "text-field-helper-success")}
      />
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <span className="truncate text-sm font-medium">{name}</span>
        {error ? (
          <span role="alert" className="text-xs text-field-helper-error">{error}</span>
        ) : (
          detail && <span className="text-xs text-muted-foreground">{detail}</span>
        )}
        {uploading && <Progress size="sm" value={progress} aria-label={`Subiendo ${name}`} />}
      </div>
      {onRemove && (
        <Button variant="ghost" size="icon-sm" aria-label={`Quitar ${name}`} onClick={onRemove}>
          <IconX aria-hidden />
        </Button>
      )}
    </li>
  )
}
