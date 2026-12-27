"use client"

import * as React from "react"
import { flushSync } from "react-dom"
import { IconEye, IconEyeOff } from "@tabler/icons-react"
import { useFieldState } from "./field-context"
import { InputGroup, InputGroupButton, InputGroupInput } from "./input-group"

/** Contraseña con un botón para verla. Al enviar el formulario vuelve a ocultarse, para que el navegador no la guarde como texto. */
export function PasswordInput({ size, status, className, ref, disabled: own, ...props }: Omit<React.ComponentProps<"input">, "type" | "size"> &
  Pick<React.ComponentProps<typeof InputGroup>, "size" | "status">) {
  const field = useFieldState()
  const disabled = own ?? field.disabled
  const input = React.useRef<HTMLInputElement>(null)
  const [visible, setVisible] = React.useState(false)
  React.useImperativeHandle(ref, () => input.current!)
  React.useEffect(() => {
    const form = input.current?.form
    // React lo repinta antes de que el navegador envíe el formulario.
    const hide = () => flushSync(() => setVisible(false))
    form?.addEventListener("submit", hide)
    return () => form?.removeEventListener("submit", hide)
  }, [])
  return (
    <InputGroup data-slot="password-input" size={size} status={status} className={className}>
      <InputGroupInput ref={input} type={visible ? "text" : "password"} autoCapitalize="none" autoCorrect="off" spellCheck={false} disabled={disabled} {...props} />
      <InputGroupButton aria-label={visible ? "Ocultar contraseña" : "Mostrar contraseña"} disabled={disabled} onClick={() => setVisible((v) => !v)}>
        {visible ? <IconEyeOff aria-hidden /> : <IconEye aria-hidden />}
      </InputGroupButton>
    </InputGroup>
  )
}
