import * as React from "react"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Combobox } from "@/components/ui/combobox"
import { DatePicker } from "@/components/ui/date-picker"
import { Field, FieldContent, FieldCounter, FieldDescription, FieldFooter, FieldMessage } from "@/components/ui/field"
import { FileUpload } from "@/components/ui/file-upload"
import { Input } from "@/components/ui/input"
import { InputGroup, InputGroupInput, InputGroupText } from "@/components/ui/input-group"
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components/ui/input-otp"
import { Label } from "@/components/ui/label"
import { NativeSelect } from "@/components/ui/native-select"
import { NumberInput } from "@/components/ui/number-input"
import { PasswordInput } from "@/components/ui/password-input"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { SearchField } from "@/components/ui/search-field"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Slider } from "@/components/ui/slider"
import { Switch } from "@/components/ui/switch"
import { Textarea } from "@/components/ui/textarea"
import { TimePicker } from "@/components/ui/time-picker"
import { Example } from "@/docs/example"
import { Playground } from "@/docs/playground"

/** Cada control, en su Field y sin `id`. El botón muestra y quita los errores. */
function Examples() {
  const [error, setError] = React.useState(true)
  const [text, setText] = React.useState("")
  const controls: [string, React.ReactNode][] = [
    ["Input", <Input />],
    ["Input Group", <InputGroup><InputGroupText>https://</InputGroupText><InputGroupInput /></InputGroup>],
    ["Select", <Select><SelectTrigger><SelectValue placeholder="Elige un país" /></SelectTrigger><SelectContent><SelectItem value="es">España</SelectItem></SelectContent></Select>],
    ["Native Select", <NativeSelect><option>España</option></NativeSelect>],
    ["Combobox", <Combobox options={[{ value: "es", label: "España" }]} />],
    ["Date Picker", <DatePicker />],
    ["Time Picker", <TimePicker />],
    ["Number Input", <NumberInput />],
    ["Search Field", <SearchField />],
    ["Input OTP", <InputOTP maxLength={4}><InputOTPGroup>{[0, 1, 2, 3].map((i) => <InputOTPSlot key={i} index={i} />)}</InputOTPGroup></InputOTP>],
    ["Slider", <Slider defaultValue={[40]} />],
    ["File Upload", <FileUpload size="sm" />],
    ["Checkbox", <Checkbox />],
    ["Radio Group", <RadioGroup><Label><RadioGroupItem value="a" />Uno</Label><Label><RadioGroupItem value="b" />Dos</Label></RadioGroup>],
  ]
  return (
    <>
      <Example title="Con cada control">
        <Button variant="secondary" size="sm" onClick={() => setError(!error)}>{error ? "Quitar errores" : "Mostrar errores"}</Button>
        <div className="grid w-full gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {controls.map(([name, control]) => (
            <Field key={name}>
              <Label>{name}</Label>
              <FieldDescription>Ayuda de {name}</FieldDescription>
              {control}
              {error && <FieldMessage>Revisa {name}</FieldMessage>}
            </Field>
          ))}
        </div>
      </Example>
      <Example title="Estados">
        <div className="grid w-full gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <Field status="success">
            <Label>Usuario</Label>
            <Input defaultValue="manteca" />
            <FieldMessage>Está disponible</FieldMessage>
          </Field>
          <Field status="warning">
            <Label>Contraseña</Label>
            <PasswordInput defaultValue="manteca" />
            <FieldMessage>Es fácil de adivinar</FieldMessage>
          </Field>
          <Field disabled>
            <Label>Desactivado</Label>
            <FieldDescription>No se puede editar</FieldDescription>
            <NumberInput />
          </Field>
          <Field><Label>Solo lectura</Label><Input readOnly placeholder="Sin datos" /></Field>
        </div>
      </Example>
      <Example title="Con contador y en horizontal">
        <div className="grid w-full gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <Field>
            <Label>Comentario</Label>
            <Textarea value={text} onChange={(e) => setText(e.target.value)} />
            <FieldFooter><FieldCounter current={text.length} max={20} /></FieldFooter>
          </Field>
          <Field orientation="horizontal">
            <FieldContent><Label>Avisos por correo</Label><FieldDescription>Un resumen al día</FieldDescription></FieldContent>
            <Switch />
          </Field>
        </div>
      </Example>
    </>
  )
}

export default function Demo() {
  return (
    <>
      <Playground
        name="Field"
        controls={{ orientation: { options: ["vertical", "horizontal"], value: "vertical" }, status: { options: ["default", "error", "success", "warning"], value: "default" }, disabled: false, optional: false, description: true, message: false, counter: false }}
        slots={["optional", "description", "message", "counter"]}
        body={({ orientation, optional, description, message, counter }) => {
          const label = `<Label${optional ? " optional" : ""}>Correo</Label>`
          const help = description ? "<FieldDescription>No lo compartimos.</FieldDescription>" : ""
          const error = message ? "<FieldMessage>Revisa el correo</FieldMessage>" : ""
          if (orientation === "horizontal") return `<FieldContent>\n    ${[label, help, error].filter(Boolean).join("\n    ")}\n  </FieldContent>\n  <Switch />`
          const count = counter ? "<FieldCounter current={0} max={40} />" : ""
          const footer = count ? `<FieldFooter>\n    ${[error, count].filter(Boolean).join("\n    ")}\n  </FieldFooter>` : error
          return [label, help, "<Input />", footer].filter(Boolean).join("\n  ")
        }}
        render={({ orientation, optional, description, message, counter, status, ...args }) => {
          const label = <Label optional={optional}>Correo de ejemplo</Label>
          const help = description && <FieldDescription>No lo compartimos.</FieldDescription>
          const error = message && <FieldMessage>Revisa el correo</FieldMessage>
          return (
            <Field key={orientation} className="w-full max-w-sm" orientation={orientation} status={status === "default" ? undefined : status} {...args}>
              {orientation === "horizontal" ? (
                <><FieldContent>{label}{help}{error}</FieldContent><Switch /></>
              ) : (
                <>{label}{help}<Input placeholder="nombre@ejemplo.com" />{counter ? <FieldFooter>{error}<FieldCounter current={0} max={40} /></FieldFooter> : error}</>
              )}
            </Field>
          )
        }}
      />
      <Examples />
    </>
  )
}
