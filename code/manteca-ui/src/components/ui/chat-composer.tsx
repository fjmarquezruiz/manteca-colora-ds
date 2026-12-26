"use client"

import * as React from "react"
import { IconArrowUp, IconPaperclip, IconPlayerStopFilled } from "@tabler/icons-react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { cn } from "@/lib/utils"

export interface ChatComposerProps extends Omit<React.ComponentProps<"form">, "defaultValue" | "onSubmit"> {
  /** Texto controlado. */
  value?: string
  /** Texto inicial si no es controlado. */
  defaultValue?: string
  /** Al cambiar el texto. */
  onValueChange?: (value: string) => void
  /** Recibe el texto sin espacios sobrantes. Sin `value`, el cuadro se vacía después. */
  onSend: (text: string) => void
  /** Respuesta en curso: enviar pasa a ser detener. Se puede seguir escribiendo. */
  streaming?: boolean
  /** Al pulsar detener durante una respuesta. */
  onStop?: () => void
  /** Con él aparece el botón de adjuntar y se aceptan archivos pegados. */
  onAttach?: (files: File[]) => void
  /** Tipos de archivo admitidos, como en un `input`. */
  accept?: string
  /** `Attachment` con `size="sm"`, uno por archivo. Permiten enviar sin texto. */
  attachments?: React.ReactNode
  /** Impide enviar, p. ej. mientras se sube un archivo. */
  sendDisabled?: boolean
  /** Botones junto a adjuntar: modelo, herramientas… Usa `ghost` y `sm`. */
  actions?: React.ReactNode
  /** Bloquea el cuadro entero. */
  disabled?: boolean
  /** Tamaño del texto y de los botones. */
  size?: "sm" | "md"
  /** Texto de ayuda con el cuadro vacío. */
  placeholder?: string
  /** Nombre del cuadro de texto. */
  "aria-label"?: string
}

/**
 * Cuadro para escribir a una persona o a un asistente. Crece con el texto hasta un máximo.
 * Intro envía y Mayús + Intro salta de línea; en pantallas táctiles, Intro salta de línea.
 */
export function ChatComposer({
  className,
  value,
  defaultValue = "",
  onValueChange,
  onSend,
  streaming = false,
  onStop,
  onAttach,
  accept,
  attachments,
  sendDisabled = false,
  actions,
  disabled = false,
  size = "md",
  placeholder = "Escribe un mensaje…",
  "aria-label": label = "Mensaje",
  ...props
}: ChatComposerProps) {
  const [inner, setInner] = React.useState(defaultValue)
  const text = React.useRef<HTMLTextAreaElement>(null)
  const file = React.useRef<HTMLInputElement>(null)
  const current = value ?? inner
  const hasFiles = React.Children.count(attachments) > 0 && React.Children.toArray(attachments).length > 0
  const canSend = !disabled && !streaming && !sendDisabled && (current.trim() !== "" || hasFiles)
  const icon = `icon-${size}` as const

  const change = (next: string) => {
    setInner(next)
    onValueChange?.(next)
  }
  const send = () => {
    if (!canSend) return
    onSend(current.trim())
    change("")
    // El botón se desactiva al vaciarse: sin esto, el foco se perdería.
    text.current?.focus()
  }

  return (
    <form
      data-slot="chat-composer"
      className={cn(
        "flex w-full min-w-0 flex-col rounded-xl border border-input bg-field text-field-foreground transition-colors hover:border-field-border-hover has-[textarea:focus-visible]:ring-2 has-[textarea:focus-visible]:ring-field-border-focus has-[textarea:focus-visible]:ring-offset-2 has-[textarea:focus-visible]:ring-offset-background",
        disabled && "pointer-events-none border-field-border-disabled bg-field-disabled",
        className
      )}
      onSubmit={(e) => {
        e.preventDefault()
        send()
      }}
      {...props}
    >
      {hasFiles && <div role="group" aria-label="Archivos adjuntos" className="flex flex-wrap gap-2 px-2 pt-2">{attachments}</div>}
      <Textarea
        ref={text}
        rows={1}
        size={size}
        value={current}
        placeholder={placeholder}
        aria-label={label}
        disabled={disabled}
        enterKeyHint="enter"
        className={cn("field-sizing-content resize-none border-0 bg-transparent hover:bg-transparent focus-visible:ring-0 disabled:bg-transparent", size === "sm" ? "max-h-32 min-h-8" : "max-h-48 min-h-10")}
        onChange={(e) => change(e.target.value)}
        onKeyDown={(e) => {
          // `isComposing`: Intro confirma el carácter en teclados como el japonés.
          if (e.key !== "Enter" || e.shiftKey || e.nativeEvent.isComposing || window.matchMedia("(pointer: coarse)").matches) return
          e.preventDefault()
          send()
        }}
        onPaste={(e) => {
          const files = Array.from(e.clipboardData.files)
          if (!onAttach || !files.length) return
          e.preventDefault()
          onAttach(files)
        }}
      />
      <div className={cn("flex items-end justify-between gap-2", size === "sm" ? "p-1.5" : "p-2")}>
        <div className="flex min-w-0 flex-wrap items-center gap-1">
          {onAttach && (
            <>
              <Button variant="ghost" size={icon} aria-label="Adjuntar archivos" disabled={disabled} onClick={() => file.current?.click()}>
                <IconPaperclip aria-hidden />
              </Button>
              <input
                ref={file}
                type="file"
                hidden
                multiple
                accept={accept}
                onChange={(e) => {
                  const files = Array.from(e.target.files ?? [])
                  if (files.length) onAttach(files)
                  e.target.value = ""
                }}
              />
            </>
          )}
          {actions}
        </div>
        {streaming ? (
          <Button
            key="stop"
            size={icon}
            aria-label="Detener respuesta"
            onClick={() => {
              onStop?.()
              text.current?.focus()
            }}
          >
            <IconPlayerStopFilled aria-hidden />
          </Button>
        ) : (
          <Button key="send" type="submit" size={icon} aria-label="Enviar mensaje" disabled={!canSend}>
            <IconArrowUp aria-hidden />
          </Button>
        )}
      </div>
    </form>
  )
}
