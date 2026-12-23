import * as React from "react"
import { AlertDialog as Primitive } from "radix-ui"
import { cn } from "@/lib/utils"
import { Button } from "./button"

export const AlertDialog = Primitive.Root
export const AlertDialogTrigger = Primitive.Trigger

/** Confirmación de una acción importante. No se cierra al pulsar fuera. */
export function AlertDialogContent({ className, size = "md", ...props }: React.ComponentProps<typeof Primitive.Content> & { size?: "sm" | "md" }) {
  return (
    <Primitive.Portal>
      <Primitive.Overlay className="fixed inset-0 z-50 bg-overlay duration-base ease-enter animate-in fade-in-0 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:ease-exit motion-reduce:animate-none!" />
      <Primitive.Content
        className={cn("fixed top-1/2 left-1/2 z-50 flex w-[calc(100%-2rem)] -translate-x-1/2 -translate-y-1/2 flex-col gap-4 rounded-xl border bg-background p-6 shadow-xl outline-none duration-base ease-enter animate-in fade-in-0 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:ease-exit motion-reduce:animate-none! zoom-in-95 data-[state=closed]:zoom-out-95", size === "sm" ? "max-w-sm" : "max-w-md", className)}
        {...props}
      />
    </Primitive.Portal>
  )
}
export function AlertDialogTitle({ className, ...props }: React.ComponentProps<typeof Primitive.Title>) {
  return <Primitive.Title className={cn("text-lg font-bold", className)} {...props} />
}
export function AlertDialogDescription({ className, ...props }: React.ComponentProps<typeof Primitive.Description>) {
  return <Primitive.Description className={cn("text-sm text-foreground-subtle", className)} {...props} />
}
export function AlertDialogFooter({ className, ...props }: React.ComponentProps<"div">) {
  return <div className={cn("flex flex-wrap justify-end gap-2", className)} {...props} />
}
export function AlertDialogCancel({ children = "Cancelar", ...props }: React.ComponentProps<typeof Primitive.Cancel>) {
  return (
    <Primitive.Cancel asChild {...props}>
      <Button variant="secondary" size="sm">{children}</Button>
    </Primitive.Cancel>
  )
}
export function AlertDialogAction({ variant = "primary", children, ...props }: React.ComponentProps<typeof Primitive.Action> & { variant?: "primary" | "destructive" }) {
  return (
    <Primitive.Action asChild {...props}>
      <Button variant={variant} size="sm">{children}</Button>
    </Primitive.Action>
  )
}
