// url=https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2074-63
// source=src/components/ui/file-upload.tsx
// component=FileUpload
// Generado por scripts/code-connect.mjs: no editar.
import figma from "figma"

const instance = figma.selectedInstance
const vSize = instance.getEnum("size", {"sm":"sm","md":"md"})

export default {
  id: "file-upload",
  example: figma.code`<>
  <FileUpload size="${vSize}" accept=".pdf" hint="PDF de hasta 5 MB" maxSize={5 * 1024 * 1024} />
  <ul>
    <FileUploadItem name="informe.pdf" progress={40} onRemove={() => {}} />
  </ul>
</>`,
  imports: ["import { FileUpload, FileUploadItem } from \"@/components/ui/file-upload\""],
  metadata: { nestable: true },
}
