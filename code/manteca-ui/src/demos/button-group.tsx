import { Button } from "@/components/ui/button"
import { ButtonGroup, ButtonGroupSeparator, ButtonGroupText } from "@/components/ui/button-group"

const actions = ["Copiar", "Editar", "Archivar"]

export default function Demo() {
  return (
    <>
      {(["secondary", "primary"] as const).map((v) =>
        (["sm", "md", "lg"] as const).map((s) => (
          <ButtonGroup key={v + s} aria-label={`Acciones ${v} ${s}`}>
            {actions.map((a, i) => [
              v === "primary" && i > 0 && <ButtonGroupSeparator key={"s" + i} />,
              <Button key={a} variant={v} size={s}>{a}</Button>,
            ])}
          </ButtonGroup>
        ))
      )}
      <ButtonGroup orientation="vertical" aria-label="Acciones en vertical">
        {actions.map((a) => <Button key={a} variant="secondary">{a}</Button>)}
      </ButtonGroup>
      <ButtonGroup aria-label="Acciones desactivadas">
        {actions.map((a) => <Button key={a} variant="secondary" disabled>{a}</Button>)}
      </ButtonGroup>
      <ButtonGroup aria-label="Dirección web">
        <ButtonGroupText>https://</ButtonGroupText>
        <Button variant="secondary">Copiar</Button>
      </ButtonGroup>
    </>
  )
}
