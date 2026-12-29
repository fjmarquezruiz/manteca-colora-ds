# Progreso

[Figma](https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2372-9589) · [Código](../../code/manteca-ui/src/templates/dashboard-progress.tsx) · [Plan](../../inventario/plantillas.md)

Seguimiento de un lanzamiento: avance, bloqueos, hitos y líneas de trabajo.

## Piezas

Page Header, Card, Chart, Hover Card, Item, Table, Progress, Avatar, Toggle Group y Toast.

## Layout

Tres tarjetas en paralelo desde 896 px de contenido; las dos tablas se desplazan en horizontal. Sigue [layout.md](../layout.md).

## Comportamiento y accesibilidad

Los bloqueos son enlaces: la tarjeta flotante se abre al pasar o al enfocar y solo amplía lo que ya se lee.

## Opción: objetivos con responsable

Una sección de objetivos con Progress, responsable y cifra actual. El color lleva el estado y el texto lo dice. [Ejemplo completo](https://github.com/fjmarquezruiz/manteca-colora-ds/blob/2ada4f4f47dd4a1a767954362f6450fadbc94a7f/code/manteca-ui/src/templates/dashboard-scorecard.tsx).

```tsx
import { Progress } from "@/components/ui/progress"

<div className="flex flex-col gap-2 text-sm">
  <span className="flex justify-between gap-4"><span className="font-medium">Abrir 3 puntos de venta</span><span className="tabular-nums">67 %</span></span>
  <Progress aria-label="Abrir 3 puntos de venta" value={67} variant="danger" />
  <span className="text-muted-foreground">Marcos Gil · 2 de 3 · Retrasado</span>
</div>
```

## Instalar

```sh
npx shadcn@latest add fjmarquezruiz/manteca-colora-ds/dashboard-progress
```

Los datos son de ejemplo: cámbialos por los tuyos.
