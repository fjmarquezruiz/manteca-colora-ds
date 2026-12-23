import { IconCopy, IconSearch, IconX } from "@tabler/icons-react"
import { Button } from "@/components/ui/button"
import { InputGroup, InputGroupButton, InputGroupInput, InputGroupText } from "@/components/ui/input-group"
import { Playground } from "@/docs/playground"

function Examples() {
  return (
    <div className="grid w-full max-w-3xl grid-cols-1 gap-4 md:grid-cols-2">
      {(["sm", "md", "lg"] as const).map((size) => (
        <InputGroup key={size} size={size}>
          <IconSearch aria-hidden />
          <InputGroupInput defaultValue="manteca" aria-label={`Código ${size}`} />
          <InputGroupButton aria-label="Copiar"><IconCopy aria-hidden /></InputGroupButton>
          <InputGroupButton aria-label="Borrar"><IconX aria-hidden /></InputGroupButton>
        </InputGroup>
      ))}
      <InputGroup><InputGroupText>https://</InputGroupText><InputGroupInput defaultValue="manteca" aria-label="Web" /><Button variant="ghost" size="field-md">Copiar</Button></InputGroup>
      <InputGroup><InputGroupInput defaultValue="25" aria-label="Precio" /><InputGroupText>€</InputGroupText></InputGroup>
      {(["error", "success", "warning"] as const).map((status) => (
        <InputGroup key={status} status={status}><IconSearch aria-hidden /><InputGroupInput defaultValue={status} aria-label={`Estado ${status}`} /></InputGroup>
      ))}
      <InputGroup><IconSearch aria-hidden /><InputGroupInput readOnly defaultValue="Solo lectura" aria-label="Solo lectura" /></InputGroup>
      <InputGroup><IconSearch aria-hidden /><InputGroupInput disabled placeholder="Desactivado" aria-label="Desactivado" /></InputGroup>
    </div>
  )
}

export default function Demo() {
  return (
    <>
      <Playground
        name="InputGroup"
        controls={{ size: { options: ["sm", "md", "lg"], value: "md" }, status: { options: ["default", "error", "success", "warning"], value: "default" } }}
        body={'<IconSearch aria-hidden />\n  <InputGroupInput aria-label="Buscar" />'}
        render={(args) => (
        <InputGroup className="max-w-sm" {...args}><IconSearch aria-hidden /><InputGroupInput placeholder="Buscar…" aria-label="Buscar" /><InputGroupButton aria-label="Limpiar"><IconX aria-hidden /></InputGroupButton></InputGroup>
        )}
      />
      <Examples />
    </>
  )
}
