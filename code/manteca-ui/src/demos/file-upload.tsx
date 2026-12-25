import * as React from "react"
import { FileUpload, FileUploadItem } from "@/components/ui/file-upload"
import { Playground } from "@/docs/playground"

function Examples() {
  const [files, setFiles] = React.useState<string[]>([])
  const [error, setError] = React.useState("")
  return (
    <div className="flex w-full max-w-sm flex-col gap-4">
      <FileUpload accept=".pdf,image/png" maxSize={1000} multiple hint="PDF o PNG de hasta 1 KB"
        onFiles={(f) => setFiles((p) => [...p, ...f.map((x) => x.name)])}
        onReject={(f, r) => setError(`${f[0].name}: ${r}`)} />
      <FileUpload size="sm" hint="PDF o PNG de hasta 10 MB" />
      <FileUpload size="sm" invalid hint="Añade al menos un archivo" />
      <FileUpload size="sm" disabled hint="PDF o PNG de hasta 10 MB" />
      <ul className="flex flex-col gap-2">
        <FileUploadItem name="informe-anual.pdf" detail="2,4 MB · subiendo" progress={60} onRemove={() => {}} />
        <FileUploadItem name="un-nombre-de-archivo-muy-largo-que-no-cabe-en-la-fila.pdf" detail="2,4 MB" onRemove={() => {}} />
        <FileUploadItem name="video.mov" error="El archivo supera los 10 MB" onRemove={() => {}} />
        {files.map((f) => <FileUploadItem key={f} name={f} onRemove={() => setFiles((p) => p.filter((x) => x !== f))} />)}
      </ul>
      <output>{error}</output>
    </div>
  )
}

export default function Demo() {
  return (
    <>
      <Playground
        name="FileUpload"
        controls={{ size: { options: ["sm", "md"], value: "md" }, multiple: false, invalid: false, disabled: false, hint: "PDF de hasta 10 MB" }}
        render={(args) => (
        <div className="w-full max-w-sm"><FileUpload {...args} /></div>
        )}
      />
      <Examples />
    </>
  )
}
