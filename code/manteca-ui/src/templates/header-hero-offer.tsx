import { IconPackage, IconShieldCheck, IconTruck } from "@tabler/icons-react"
import { AppHeader } from "@/components/ui/app-header"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Brand, contentId, Photo } from "./app-shell"
import { alignedHeader, ContentSlot } from "./page-parts"

const navigation = [
  { label: "Vajilla", href: "#vajilla" },
  { label: "Jarrones", href: "#jarrones" },
  { label: "Textil", href: "#textil" },
]

const benefits = [
  { icon: IconTruck, title: "Envío gratis", detail: "En pedidos de más de 50\u00a0€." },
  { icon: IconPackage, title: "30 días para devolver", detail: "Sin preguntas." },
  { icon: IconShieldCheck, title: "Dos años de garantía", detail: "En todas las piezas." },
]

/** Plantilla de cabecera de campaña: una oferta sobre foto y tres garantías. */
export default function HeaderHeroOfferTemplate() {
  return (
    <div className="min-h-svh bg-background text-foreground">
      <AppHeader className={alignedHeader} brand={<Brand />} contentId={contentId} navigation={navigation} actions={<Button asChild variant="ghost" size="sm"><a href="?t=login">Entrar</a></Button>} />
      <section aria-labelledby="portada" className="relative">
        {/* En estrecho la foto va arriba y el panel la pisa; desde md llena el fondo. */}
        <div className="h-72 md:absolute md:inset-0 md:h-auto">
          <Photo name="tangerine" ratio={16 / 9} width={2400} />
        </div>
        <div className="relative mx-auto w-full max-w-6xl p-4 md:px-8 md:py-24">
          <Card className="-mt-16 items-center gap-6 text-center md:mr-0 md:ml-auto md:mt-0 md:max-w-md">
            <p className="text-base font-medium">Del 2 al 15 de enero</p>
            <div className="flex flex-col gap-2">
              <h1 id="portada" className="text-4xl font-bold text-balance">{"Rebajas de invierno: hasta\u00a0un\u00a030\u00a0%"}</h1>
              <p className="text-base text-pretty text-muted-foreground">En piezas de temporada, hasta agotar existencias.</p>
            </div>
            <Button asChild><a href="?t=product-gallery">Ver las rebajas</a></Button>
          </Card>
        </div>
      </section>
      <ul aria-label="Garantías" className="mx-auto grid w-full max-w-6xl gap-4 border-b p-4 md:grid-cols-3 md:gap-8 md:p-8">
        {benefits.map(({ icon: Icon, title, detail }) => (
          <li key={title} className="flex items-start gap-3">
            <Icon aria-hidden className="size-5 shrink-0" />
            <div className="flex flex-col gap-1">
              <p className="text-sm font-medium">{title}</p>
              <p className="text-sm text-muted-foreground">{detail}</p>
            </div>
          </li>
        ))}
      </ul>
      <ContentSlot title="Novedades" />
    </div>
  )
}
