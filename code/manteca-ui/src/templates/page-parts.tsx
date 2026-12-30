import * as React from "react"
import { Empty, EmptyDescription, EmptyHeader, EmptyTitle } from "@/components/ui/empty"
import { IconBrandInstagram, IconBrandPinterest, IconBrandYoutube } from "@tabler/icons-react"
import { Button } from "@/components/ui/button"
import { Link } from "@/components/ui/link"
import { Separator } from "@/components/ui/separator"
import { cn } from "@/lib/utils"
import { Brand, contentId, Photo } from "./app-shell"

/** Cabecera mínima de portadas y documentación pública: marca y un enlace. */
export function SiteHeader({ link = "Entrar", href = "?t=login" }: { link?: string; href?: string }) {
  return (
    <header className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 p-4 md:px-8">
      <p className="text-base font-bold"><Brand /></p>
      <Link variant="neutral" href={href}>{link}</Link>
    </header>
  )
}

export type OutlineItem = { id: string; label: string }

/** Índice «En esta página»: marca el apartado que se está leyendo. */
export function PageOutline({ items, className }: { items: OutlineItem[]; className?: string }) {
  const [current, setCurrent] = React.useState<string | undefined>(items[0]?.id)
  React.useEffect(() => {
    // El apartado actual es el último cuyo título ya ha pasado el primer tercio de la ventana.
    const update = () => {
      const end = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2
      const passed = items.filter((i) => (document.getElementById(i.id)?.getBoundingClientRect().top ?? Infinity) < window.innerHeight / 3)
      setCurrent((end ? items.at(-1) : (passed.at(-1) ?? items[0]))?.id)
    }
    update()
    window.addEventListener("scroll", update, { passive: true })
    return () => window.removeEventListener("scroll", update)
  }, [items])
  return (
    <nav aria-label="En esta página" className={cn("flex flex-col gap-2", className)}>
      <p className="text-sm font-medium">En esta página</p>
      <ul className="flex flex-col border-l">
        {items.map((i) => (
          <li key={i.id}>
            <a
              href={`#${i.id}`}
              aria-current={current === i.id ? "location" : undefined}
              className="-ml-px block border-l-2 border-transparent py-1.5 pl-3 text-sm text-muted-foreground hover:text-foreground focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring aria-[current]:border-foreground aria-[current]:font-medium aria-[current]:text-foreground"
            >
              {i.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}

/** Página de documentación: artículo y, desde 1024 px, el índice fijo a la derecha; debajo, el índice va antes del texto. */
export function DocsPage({ title, meta, outline, children }: { title: string; meta: string; outline: OutlineItem[]; children: React.ReactNode }) {
  return (
    <div className="min-h-svh bg-background text-foreground">
      <SiteHeader link="Centro de ayuda" href="?t=documentation" />
      <main id={contentId} className="mx-auto grid w-full max-w-6xl grid-cols-4 content-start gap-4 p-4 md:grid-cols-8 md:gap-8 md:p-8 lg:grid-cols-12">
        <header className="col-span-4 flex flex-col gap-1 md:col-span-8">
          <h1 className="text-3xl font-bold">{title}</h1>
          <p className="text-sm text-muted-foreground">{meta}</p>
        </header>
        <aside className="col-span-4 md:col-span-8 lg:col-span-3 lg:col-start-10 lg:row-span-2 lg:row-start-1">
          <PageOutline items={outline} className="lg:sticky lg:top-8" />
        </aside>
        <article className="col-span-4 flex min-w-0 flex-col gap-12 md:col-span-8 lg:col-start-1">{children}</article>
      </main>
    </div>
  )
}

/** Apartado de un artículo, con el `id` al que apunta el índice. */
export function DocsSection({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section aria-labelledby={id} className="flex min-w-0 scroll-mt-8 flex-col gap-4">
      <h2 id={id} className="scroll-mt-8 text-xl font-bold">{title}</h2>
      {children}
    </section>
  )
}

/** Página de muestra de un pie: contenido mínimo y el pie abajo del todo, aunque haya poco que leer. */
export function FooterPage({ title, footer }: { title: string; footer: React.ReactNode }) {
  return (
    <div className="flex min-h-svh flex-col bg-background text-foreground">
      <SiteHeader />
      <main id={contentId} className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-1 p-4 md:p-8">
        <h1 className="text-2xl font-bold">{title}</h1>
        <p className="text-sm text-muted-foreground">Aquí va el contenido de tu página.</p>
      </main>
      {footer}
    </div>
  )
}

export type FooterLink = { label: string; href: string }

/** Grupos de enlaces de ejemplo que comparten los pies. Cambia los destinos por los tuyos. */
export const footerGroups: { title: string; links: FooterLink[] }[] = [
  { title: "Tienda", links: [{ label: "Productos", href: "?t=product-gallery" }, { label: "Novedades", href: "?t=gallery-hero" }, { label: "Mi cuenta", href: "?t=login" }] },
  { title: "Vende", links: [{ label: "Crear tienda", href: "?t=form-wizard" }, { label: "Pedidos", href: "?t=table-filter" }, { label: "Resumen", href: "?t=dashboard" }] },
  { title: "Ayuda", links: [{ label: "Guías", href: "?t=documentation" }, { label: "Contacto", href: "?t=contact-form" }, { label: "Cursos", href: "?t=course-detail" }] },
]

export const legalLinks: FooterLink[] = [
  { label: "Privacidad", href: "?t=documentation" },
  { label: "Términos", href: "?t=documentation" },
  { label: "Cookies", href: "?t=documentation" },
]

/** Lista de enlaces en fila, con nombre para lectores de pantalla. */
export function FooterNav({ label, links, className }: { label: string; links: FooterLink[]; className?: string }) {
  return (
    <nav aria-label={label}>
      <ul className={cn("flex flex-wrap gap-x-6 gap-y-2", className)}>
        {links.map((l) => <li key={l.label}><Link variant="neutral" href={l.href}>{l.label}</Link></li>)}
      </ul>
    </nav>
  )
}

/** Grupos de enlaces con título: dos columnas en móvil y una por grupo desde 640 px. */
export function FooterColumns({ className }: { className?: string }) {
  return (
    <div className={cn("grid grid-cols-2 gap-8 sm:grid-cols-3", className)}>
      {footerGroups.map((g) => (
        <nav key={g.title} aria-label={g.title} className="flex flex-col gap-3">
          <h2 className="text-sm font-medium">{g.title}</h2>
          <ul className="flex flex-col items-start gap-2">
            {g.links.map((l) => <li key={l.label}><Link variant="neutral" href={l.href}>{l.label}</Link></li>)}
          </ul>
        </nav>
      ))}
    </div>
  )
}

const socials = [
  { label: "Instagram", href: "https://www.instagram.com", Icon: IconBrandInstagram },
  { label: "Pinterest", href: "https://www.pinterest.com", Icon: IconBrandPinterest },
  { label: "YouTube", href: "https://www.youtube.com", Icon: IconBrandYoutube },
]

/** Redes sociales como botones de icono. */
export function SocialLinks({ className }: { className?: string }) {
  return (
    <ul className={cn("flex gap-1", className)}>
      {socials.map(({ label, href, Icon }) => (
        <li key={label}>
          <Button asChild variant="ghost" size="icon-sm" aria-label={label}>
            <a href={href} target="_blank" rel="noreferrer"><Icon aria-hidden /></a>
          </Button>
        </li>
      ))}
    </ul>
  )
}

export const copyright = "© 2026 Manteca. Todos los derechos reservados."

/** Pie en columnas: marca con redes, tres grupos de enlaces y la línea legal. Con `className="dark"` es siempre oscuro. */
export function ColumnsFooter({ className }: { className?: string }) {
  return (
    <footer className={cn("border-t bg-background text-foreground", className)}>
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 p-4 py-12 md:px-8">
        <div className="grid grid-cols-4 gap-8 md:grid-cols-8 lg:grid-cols-12">
          <div className="col-span-4 flex flex-col items-start gap-4 md:col-span-8 lg:col-span-5">
            <div className="flex flex-col gap-1">
              <p className="text-base font-bold"><Brand /></p>
              <p className="max-w-prose text-sm text-muted-foreground">Cerámica de taller, hecha a mano y enviada desde nuestro obrador.</p>
            </div>
            <SocialLinks className="-ml-2" />
          </div>
          <FooterColumns className="col-span-4 md:col-span-8 lg:col-span-7" />
        </div>
        <Separator />
        <div className="flex flex-wrap items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">{copyright}</p>
          <FooterNav label="Legal" links={legalLinks} />
        </div>
      </div>
    </footer>
  )
}

/** Alinea la marca y las acciones de App Header con un contenido centrado de `max-w-6xl`. */
export const alignedHeader = "md:px-[max(--spacing(8),calc((100%-var(--container-6xl))/2+--spacing(8)))]"

/** Hueco donde empieza tu página, bajo una cabecera sin portada. Sustitúyelo por tu contenido. */
export function ContentSlot({ title }: { title: string }) {
  return (
    <main id={contentId} tabIndex={-1} className="mx-auto w-full max-w-6xl p-4 outline-none md:p-8">
      <h1 className="sr-only">{title}</h1>
      <Empty variant="outline" className="min-h-96 justify-center">
        <EmptyHeader>
          <EmptyTitle>Contenido de la página</EmptyTitle>
          <EmptyDescription>Sustituye este bloque por el tuyo.</EmptyDescription>
        </EmptyHeader>
      </Empty>
    </main>
  )
}

/** Título de portada: 36 px en móvil, 60 desde 768 y 72 desde 1024. */
export const coverTitle = "text-4xl font-bold text-balance md:text-6xl lg:text-7xl"

/** Relleno del plano de texto de una portada. */
export const coverPlane = "p-4 py-8 md:p-8 lg:p-12"

/** Primera pantalla de una portada: la cabecera y el cartel llenan la ventana. */
export const coverScreen = "flex min-h-svh flex-col"

/** Categoría sobre el título de una portada, con el punto de marca. */
export function CoverKicker({ children }: { children: React.ReactNode }) {
  return (
    <p className="flex items-center gap-2 text-sm font-medium">
      <span aria-hidden className="size-2 shrink-0 rounded-full bg-brand" />
      {children}
    </p>
  )
}

/** Foto a sangre de una portada: llena su hueco. `imgClassName` fija qué parte se ve al recortar. */
export function CoverPhoto({ className, imgClassName, ...photo }: React.ComponentProps<typeof Photo> & { imgClassName?: string }) {
  return (
    <div className={cn("relative min-h-64", className)}>
      <Photo width={2000} {...photo} className={cn("absolute inset-0", imgClassName)} />
    </div>
  )
}
