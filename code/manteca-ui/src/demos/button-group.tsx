import * as React from "react"
import { Button } from "@/components/ui/button"
import { ButtonGroup, ButtonGroupSeparator, ButtonGroupText } from "@/components/ui/button-group"
import { Playground } from "@/docs/playground"

const actions = ["Copiar", "Editar", "Archivar"]

function Examples() {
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

export default function Demo() {
  return (
    <>
      <Playground
        name="ButtonGroup"
        fixed='aria-label="Acciones"'
        controls={{ orientation: { options: ["horizontal", "vertical"], value: "horizontal" }, variant: { options: ["secondary", "primary"], value: "secondary" }, size: { options: ["sm", "md", "lg"], value: "md" }, text: false }}
        slots={["variant", "size", "text"]}
        body={({ orientation, variant, size, text }) => {
          const button = (label: string) => `<Button${variant === "primary" ? "" : ` variant="${variant}"`}${size === "md" ? "" : ` size="${size}"`}>${label}</Button>`
          const line = `<ButtonGroupSeparator${orientation === "vertical" ? ' orientation="horizontal"' : ""} />`
          const buttons = actions.flatMap((a, i) => (variant === "primary" && i > 0 ? [line, button(a)] : [button(a)]))
          return [...(text ? ["<ButtonGroupText>Pedido</ButtonGroupText>"] : []), ...buttons].join("\n  ")
        }}
        render={({ orientation, variant, size, text }) => (
        <div className="-m-1 max-w-full overflow-x-auto p-1">
        <ButtonGroup aria-label="Acciones de ejemplo" orientation={orientation}>
          {text && <ButtonGroupText>Pedido</ButtonGroupText>}
          {actions.map((a, i) => (
            <React.Fragment key={a}>
              {variant === "primary" && i > 0 && <ButtonGroupSeparator orientation={orientation === "vertical" ? "horizontal" : "vertical"} />}
              <Button variant={variant} size={size}>{a}</Button>
            </React.Fragment>
          ))}
        </ButtonGroup>
        </div>
        )}
      />
      <Examples />
    </>
  )
}
