import * as React from "react"
import { Attachment } from "@/components/ui/attachment"

export default function Demo() {
  const [files, setFiles] = React.useState(["informe-trimestral.pdf", "ventas.csv"])
  return (
    <div className="flex w-[480px] max-w-full flex-col items-start gap-2">
      {files.map((f) => (
        <Attachment key={f} name={f} description="1,2 MB" onRemove={() => setFiles((x) => x.filter((y) => y !== f))} />
      ))}
      <Attachment name="captura.png" description="Subiendo…" state="uploading" size="sm" />
      <Attachment name="video-demo.mp4" description="Supera los 25 MB" state="error" />
      <Attachment name="acta.docx" description="DOCX · 40 KB" href="#acta" />
    </div>
  )
}
