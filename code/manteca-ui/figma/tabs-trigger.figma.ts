// url=https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2052-484
// source=src/components/ui/tabs.tsx
// component=Tabs
// Generado por scripts/code-connect.mjs: no editar.
import figma from "figma"

const instance = figma.selectedInstance
const vVariant = instance.getEnum("type", {"default":"default","line":"line"})
const vSize = instance.getEnum("size", {"sm":"sm","md":"md"})

export default {
  id: "tabs-trigger",
  example: figma.code`<Tabs size="${vSize}" variant="${vVariant}" defaultValue="general">
  <TabsList aria-label="Ajustes">
    <TabsTrigger value="general">General</TabsTrigger>
    <TabsTrigger value="equipo">Equipo</TabsTrigger>
  </TabsList>
  <TabsContent value="general">Nombre e idioma.</TabsContent>
  <TabsContent value="equipo">Personas y roles.</TabsContent>
</Tabs>`,
  imports: ["import { Tabs, TabsContent, TabsList, TabsTrigger } from \"@/components/ui/tabs\""],
  metadata: { nestable: true },
}
