# Asistente paso a paso

[Figma](https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2280-4064) · [Código](../../code/manteca-ui/src/templates/form-wizard.tsx) · [Plan](../../inventario/plantillas.md)

Alta de una tienda en cuatro pasos, a pantalla completa.

## Piezas

Stepper, Field, Input, Select, Choice Card, Radio Group, Textarea, Description List, Button y Toast.

## Layout

Columna centrada a `max-w-2xl` y barra de acciones fija abajo. Desde 640 px, Stepper; por debajo, una línea: «Paso 1 de 4: Tienda». Sigue [layout.md](../layout.md).

## Comportamiento y accesibilidad

Cada paso se valida al continuar y el foco va al primer error. Al cambiar de paso, el foco va al formulario. Los pasos completados se pueden pulsar para volver.

## Opción: pasos en vertical

Desde 1024 px, el Stepper va a un lado en 3 columnas; debajo, una línea «Paso N de M». Para pedir fotos, usa File Upload. [Ejemplo completo](https://github.com/fjmarquezruiz/manteca-colora-ds/blob/2ada4f4f47dd4a1a767954362f6450fadbc94a7f/code/manteca-ui/src/templates/form-wizard-vertical.tsx).

```tsx
import { Stepper } from "@/components/ui/stepper"

<Stepper orientation="vertical" size="sm" className="hidden lg:flex" aria-label="Pasos" steps={[{ label: "Producto" }, { label: "Fotos" }]} current={0} />
```

## Instalar

```sh
npx shadcn@latest add fjmarquezruiz/manteca-colora-ds/form-wizard
```

Los datos son de ejemplo: cámbialos por los tuyos.
