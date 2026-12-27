"use client"

import * as React from "react"
import { IconBell } from "@tabler/icons-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Empty, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty"
import { Item, ItemContent, ItemDescription, ItemGroup, ItemMedia, ItemTitle } from "@/components/ui/item"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { cn } from "@/lib/utils"

export interface Notification {
  id: string
  title: string
  description?: string
  /** Fecha visible, p. ej. «Hace 5 min». */
  time: string
  unread?: boolean
  /** Avatar `sm` o icono de Tabler. */
  media?: React.ReactNode
  /** Con él, la fila es un enlace; sin él, un botón. */
  href?: string
}

export interface NotificationCenterProps extends Omit<React.ComponentProps<typeof Button>, "children" | "onSelect" | "asChild"> {
  /** De la más reciente a la más antigua. */
  notifications: Notification[]
  /** Al abrir una. Márcala como leída aquí. */
  onSelect: (notification: Notification) => void
  /** Al marcar todas como leídas. */
  onReadAll: () => void
  /** Bajo la lista, p. ej. un Link a todas. */
  footer?: React.ReactNode
}

function List({ items, empty, onSelect }: { items: Notification[]; empty: string; onSelect: (n: Notification) => void }) {
  if (!items.length)
    return (
      <Empty size="sm">
        <EmptyMedia><IconBell /></EmptyMedia>
        <EmptyHeader>
          <EmptyTitle as="h3">{empty}</EmptyTitle>
          <EmptyDescription>Te avisaremos aquí cuando haya novedades.</EmptyDescription>
        </EmptyHeader>
      </Empty>
    )
  return (
    <ItemGroup>
      {items.map((n) => {
        const content = (
          <>
            {n.media && <ItemMedia aria-hidden>{n.media}</ItemMedia>}
            <ItemContent>
              <ItemTitle className={cn("wrap-break-word", !n.unread && "font-normal")}>{n.unread && <span className="sr-only">Sin leer: </span>}{n.title}</ItemTitle>
              {n.description && <ItemDescription className="line-clamp-2">{n.description}</ItemDescription>}
              <ItemDescription>{n.time}</ItemDescription>
            </ItemContent>
            <span aria-hidden className={cn("mt-1.5 size-2 shrink-0 rounded-full", n.unread && "bg-info-border")} />
          </>
        )
        return (
          <Item key={n.id} asChild size="sm" className="items-start text-sm">
            {n.href ? <a href={n.href} onClick={() => onSelect(n)}>{content}</a> : <button type="button" onClick={() => onSelect(n)}>{content}</button>}
          </Item>
        )
      })}
    </ItemGroup>
  )
}

/** Campana con las sin leer y panel con la lista. Para un aviso que debe verse ya, Toast. */
export function NotificationCenter({ notifications, onSelect, onReadAll, footer, className, ...props }: NotificationCenterProps) {
  const title = React.useId()
  const heading = React.useRef<HTMLHeadingElement>(null)
  const unread = notifications.filter((n) => n.unread)
  const count = unread.length
  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="ghost" size="icon-md" data-slot="notification-center" aria-label={count ? `Notificaciones, ${count} sin leer` : "Notificaciones"} className={cn("relative data-[state=open]:bg-accent", className)} {...props}>
          <IconBell aria-hidden />
          {count > 0 && <Badge aria-hidden className="absolute top-0 left-1/2 h-4 min-w-4 px-1 ring-2 ring-background">{count > 99 ? "99+" : count}</Badge>}
        </Button>
      </PopoverTrigger>
      <PopoverContent align="end" aria-labelledby={title} collisionPadding={16} className="max-h-(--radix-popover-content-available-height) w-96 gap-0 p-0">
        <div className="flex min-h-8 items-center justify-between gap-2 px-4 pt-3">
          <h2 ref={heading} id={title} tabIndex={-1} className="text-base font-bold outline-none">Notificaciones</h2>
          {count > 0 && (
            <Button
              variant="ghost"
              size="sm"
              className="-mr-2"
              onClick={() => {
                onReadAll()
                // El botón desaparece al no quedar ninguna.
                heading.current?.focus()
              }}
            >
              Marcar como leídas
            </Button>
          )}
        </div>
        <Tabs variant="line" size="sm" defaultValue="all" className="min-h-0 gap-0">
          <TabsList className="shrink-0 px-2">
            <TabsTrigger value="all">Todas</TabsTrigger>
            <TabsTrigger value="unread">Sin leer{count > 0 && ` (${count})`}</TabsTrigger>
          </TabsList>
          <TabsContent value="all" className="max-h-96 min-h-0 overflow-y-auto p-2 focus-visible:-outline-offset-2">
            <List items={notifications} empty="No tienes notificaciones" onSelect={onSelect} />
          </TabsContent>
          <TabsContent value="unread" className="max-h-96 min-h-0 overflow-y-auto p-2 focus-visible:-outline-offset-2">
            <List items={unread} empty="Estás al día" onSelect={onSelect} />
          </TabsContent>
        </Tabs>
        {footer && <div className="flex shrink-0 justify-center border-t p-3">{footer}</div>}
      </PopoverContent>
    </Popover>
  )
}
