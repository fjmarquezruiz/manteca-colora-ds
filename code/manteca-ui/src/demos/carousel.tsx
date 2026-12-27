import { Carousel } from "@/components/ui/carousel"
import { Example } from "@/docs/example"
import { Playground } from "@/docs/playground"

function Sample({ label, indicator, arrows }: { label: string; indicator?: "counter" | "bullets"; arrows?: boolean }) {
  return (
    <Carousel aria-label={label} indicator={indicator} arrows={arrows} className="w-[360px] max-w-full">
      {[1, 2, 3].map((n) => (
        <div key={n} className="flex h-48 flex-col items-center justify-center gap-2 rounded-lg border bg-layer-02">
          <p className="font-medium">Diapositiva {n}</p>
          <a href={`#${label}-${n}`} className="rounded-sm text-link underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">Ver {n}</a>
        </div>
      ))}
    </Carousel>
  )
}

function Examples() {
  return (
    <>
      <Example title="Con contador">
        <Sample label="Novedades" />
      </Example>
      <Example title="Con puntos">
        <Sample label="Destacados" indicator="bullets" />
      </Example>
      <Example title="Sin flechas">
        <Sample label="Galería" indicator="bullets" arrows={false} />
      </Example>
    </>
  )
}

export default function Demo() {
  return (
    <>
      <Playground
        name="Carousel"
        fixed='aria-label="Fotos"'
        controls={{ indicator: { options: ["counter", "bullets"], value: "counter" }, arrows: true }}
        body={'<div>Foto 1</div>\n  <div>Foto 2</div>'}
        render={(args) => (
        <Carousel aria-label="Fotos" className="w-72 max-w-full" {...args}>{[1, 2, 3].map((n) => <div key={n} className="flex h-32 items-center justify-center rounded-lg border bg-layer-02 text-2xl font-medium">{n}</div>)}</Carousel>
        )}
      />
      <Examples />
    </>
  )
}
