// url=https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2176-6664
// source=src/components/ui/settings-row.tsx
// component=SettingsRow
// Generado por scripts/code-connect.mjs: no editar.
import figma from "figma"

const instance = figma.selectedInstance
const vVariant = instance.getEnum("type", {"outline":"outline","default":"default"})
const vSize = instance.getEnum("size", {"sm":"sm","md":"md"})

export default {
  id: "settings-group",
  example: figma.code`<SettingsGroup size="${vSize}" variant="${vVariant}" title="Notificaciones">
  <SettingsRow title="Correo" description="Resumen semanal.">
    <Switch defaultChecked />
  </SettingsRow>
</SettingsGroup>`,
  imports: ["import { SettingsGroup, SettingsRow } from \"@/components/ui/settings-row\"","import { Switch } from \"@/components/ui/switch\""],
  metadata: { nestable: true },
}
