# Dashboard

[Figma](https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2278-604) · [Código](../../code/manteca-ui/src/templates/dashboard.tsx) · [Plan](../../inventario/plantillas.md)

Evolución, cifras clave con tendencia, audiencia y actividad.

## Piezas

App Header, Sidebar, Page Header, Chart, Stat Card, Card, Table, Progress y Toast.

## Layout

`max-w-7xl` y container queries: cifras en 1, 2 o 4 columnas; audiencia e interacción en 1 o 2. Sigue [layout.md](../layout.md).

## Comportamiento y accesibilidad

El menú lateral pasa a Sheet por debajo de 768 px. El gráfico tiene «Ver datos» como alternativa en tabla.

## Instalar

```sh
npx shadcn@latest add fjmarquezruiz/manteca-colora-ds/dashboard
```

Los datos son de ejemplo: cámbialos por los tuyos.
