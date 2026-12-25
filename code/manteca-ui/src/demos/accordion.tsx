import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Playground } from "@/docs/playground"

function Examples() {
  return (
    <div className="grid w-full max-w-4xl gap-6 md:grid-cols-2">
      {(["default", "outline"] as const).map((variant) =>
        (["sm", "md", "lg"] as const).map((size) => (
          <Accordion key={variant + size} type="single" collapsible defaultValue="envio" variant={variant} size={size}>
            <AccordionItem value="envio">
              <AccordionTrigger>¿Cuánto tarda el envío?</AccordionTrigger>
              <AccordionContent>Entre dos y cuatro días laborables.</AccordionContent>
            </AccordionItem>
            <AccordionItem value="cambios">
              <AccordionTrigger>¿Puedo cambiar mi pedido?</AccordionTrigger>
              <AccordionContent>Sí, mientras no haya salido del almacén.</AccordionContent>
            </AccordionItem>
            <AccordionItem value="tiendas" disabled><AccordionTrigger>Recogida en tienda</AccordionTrigger></AccordionItem>
          </Accordion>
        ))
      )}
    </div>
  )
}

export default function Demo() {
  return (
    <>
      <Playground
        name="Accordion"
        fixed={({ type }) => (type === "single" ? "collapsible" : "")}
        controls={{ type: { options: ["single", "multiple"], value: "single" }, variant: { options: ["default", "outline"], value: "default" }, size: { options: ["sm", "md", "lg"], value: "md" }, disabled: false }}
        code={({ type, variant, size, disabled }) => `<Accordion type="${type}"${type === "single" ? " collapsible" : ""}${variant === "outline" ? ' variant="outline"' : ""}${size === "md" ? "" : ` size="${size}"`}${disabled ? " disabled" : ""}>\n  <AccordionItem value="envio">\n    <AccordionTrigger>¿Cuánto tarda el envío?</AccordionTrigger>\n    <AccordionContent>Entre dos y cuatro días laborables.</AccordionContent>\n  </AccordionItem>\n</Accordion>`}
        render={({ type, ...args }) => {
          const items = (
            <>
              <AccordionItem value="envio"><AccordionTrigger>¿Cuánto tarda el envío?</AccordionTrigger><AccordionContent>Entre dos y cuatro días laborables.</AccordionContent></AccordionItem>
              <AccordionItem value="cambios"><AccordionTrigger>¿Puedo cambiar mi pedido?</AccordionTrigger><AccordionContent>Sí, mientras no haya salido del almacén.</AccordionContent></AccordionItem>
            </>
          )
          return type === "single" ? (
            <Accordion key={`single${args.disabled}`} type="single" collapsible defaultValue="envio" className="max-w-md" {...args}>{items}</Accordion>
          ) : (
            <Accordion key={`multiple${args.disabled}`} type="multiple" defaultValue={["envio"]} className="max-w-md" {...args}>{items}</Accordion>
          )
        }}
      />
      <Examples />
    </>
  )
}
