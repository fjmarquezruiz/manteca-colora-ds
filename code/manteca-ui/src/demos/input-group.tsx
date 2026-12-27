import { IconCopy, IconSearch, IconX } from "@tabler/icons-react"
import { Button } from "@/components/ui/button"
import { InputGroup, InputGroupButton, InputGroupInput, InputGroupText } from "@/components/ui/input-group"
import { Example } from "@/docs/example"
import { Playground } from "@/docs/playground"

function Examples() {
  return (
    <>
      <Example title="Tamaños">
        <div className="grid w-full max-w-3xl grid-cols-1 items-start gap-4 md:grid-cols-2">
          {(["sm", "md", "lg"] as const).map((size) => (
            <InputGroup key={size} size={size}>
              <IconSearch aria-hidden />
              <InputGroupInput defaultValue="manteca" aria-label={`Código ${size}`} />
              <InputGroupButton aria-label="Copiar"><IconCopy aria-hidden /></InputGroupButton>
              <InputGroupButton aria-label="Borrar"><IconX aria-hidden /></InputGroupButton>
            </InputGroup>
          ))}
        </div>
      </Example>
      <Example title="Prefijo y sufijo">
        <div className="grid w-full max-w-3xl grid-cols-1 items-start gap-4 md:grid-cols-2">
          <InputGroup><InputGroupText>https://</InputGroupText><InputGroupInput defaultValue="manteca" aria-label="Web" /><Button variant="ghost" size="field-md">Copiar</Button></InputGroup>
          <InputGroup><InputGroupInput defaultValue="25" aria-label="Precio" /><InputGroupText>€</InputGroupText></InputGroup>
        </div>
      </Example>
      <Example title="Estados">
        <div className="grid w-full max-w-3xl grid-cols-1 items-start gap-4 md:grid-cols-2">
          {(["error", "success", "warning"] as const).map((status) => (
            <InputGroup key={status} status={status}><IconSearch aria-hidden /><InputGroupInput defaultValue={status} aria-label={`Estado ${status}`} /></InputGroup>
          ))}
          <InputGroup><IconSearch aria-hidden /><InputGroupInput readOnly defaultValue="Solo lectura" aria-label="Solo lectura" /></InputGroup>
          <InputGroup><IconSearch aria-hidden /><InputGroupInput disabled placeholder="Desactivado" aria-label="Desactivado" /></InputGroup>
        </div>
      </Example>
    </>
  )
}

export default function Demo() {
  return (
    <>
      <Playground
        name="InputGroup"
        controls={{ size: { options: ["sm", "md", "lg"], value: "md" }, status: { options: ["default", "error", "success", "warning"], value: "default" }, addon: { options: ["icon", "text", "none"], value: "icon" }, button: true, disabled: false }}
        slots={["addon", "button", "disabled"]}
        body={({ addon, button, disabled }) => [addon === "icon" && "<IconSearch aria-hidden />", addon === "text" && "<InputGroupText>https://</InputGroupText>", `<InputGroupInput aria-label="Buscar"${disabled ? " disabled" : ""} />`, button && `<InputGroupButton aria-label="Limpiar"${disabled ? " disabled" : ""}><IconX aria-hidden /></InputGroupButton>`].filter(Boolean).join("\n  ")}
        render={({ addon, button, disabled, ...args }) => (
        <InputGroup className="max-w-sm" {...args}>
          {addon === "icon" && <IconSearch aria-hidden />}
          {addon === "text" && <InputGroupText>https://</InputGroupText>}
          <InputGroupInput placeholder="Buscar…" aria-label="Buscar" disabled={disabled} />
          {button && <InputGroupButton aria-label="Limpiar" disabled={disabled}><IconX aria-hidden /></InputGroupButton>}
        </InputGroup>
        )}
      />
      <Examples />
    </>
  )
}
