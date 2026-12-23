import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

export default function Demo() {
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
