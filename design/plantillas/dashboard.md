# Dashboard

[Figma](https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2280-1836) · [Código](../../code/manteca-ui/src/templates/dashboard.tsx) · [Plan](../../inventario/plantillas.md)

Cifras clave con tendencia, visitas del día, de dónde vienen y lo más vendido.

## Piezas

App Header, Page Header, Chart, Stat Card, Card, Table, Progress y Toast.

## Layout

`max-w-7xl` y container queries: cifras en 1, 2 o 4 columnas; gráficos y listas en 1 o 2. Sigue [layout.md](../layout.md).

## Comportamiento y accesibilidad

Cada gráfico tiene título, periodo y «Ver datos» como alternativa en tabla.

## Opción: comparar periodos

Un `Select` en las acciones de Page Header que cambia la tendencia y la descripción de cada Stat Card. [Ejemplo completo](https://github.com/fjmarquezruiz/manteca-colora-ds/blob/2ada4f4f47dd4a1a767954362f6450fadbc94a7f/code/manteca-ui/src/templates/dashboard-comparison.tsx).

```tsx
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

<Select defaultValue="mes">
  <SelectTrigger aria-label="Comparar con" className="w-60"><SelectValue /></SelectTrigger>
  <SelectContent>
    <SelectItem value="mes">Frente al mes anterior</SelectItem>
    <SelectItem value="año">Frente al año anterior</SelectItem>
  </SelectContent>
</Select>
```

## Instalar

```sh
npx shadcn@latest add fjmarquezruiz/manteca-colora-ds/dashboard
```

Los datos son de ejemplo: cámbialos por los tuyos.
