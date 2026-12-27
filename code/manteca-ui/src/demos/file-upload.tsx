import * as React from "react"
import { FileUpload, FileUploadItem } from "@/components/ui/file-upload"
import { Example } from "@/docs/example"
import { Playground } from "@/docs/playground"

function Examples() {
  const [files, setFiles] = React.useState<string[]>([])
  const [error, setError] = React.useState("")
  return (
    <>
      <Example title="Funciona: prueba con un archivo de más de 1 KB">
        <div className="flex w-full max-w-sm flex-col gap-4">
          <FileUpload accept=".pdf,image/png" maxSize={1000} multiple hint="PDF o PNG de hasta 1 KB"
            onFiles={(f) => setFiles((p) => [...p, ...f.map((x) => x.name)])}
            onReject={(f, r) => setError(`${f[0].name}: ${r}`)} />
          <output className="text-sm">{error}</output>
          <ul className="flex flex-col gap-2">{files.map((f) => <FileUploadItem key={f} name={f} onRemove={() => setFiles((p) => p.filter((x) => x !== f))} />)}</ul>
        </div>
      </Example>
      <Example title="Tamaño sm: normal, con error y desactivado">
        <div className="flex w-full max-w-sm flex-col gap-4">
          <FileUpload size="sm" hint="PDF o PNG de hasta 10 MB" />
          <FileUpload size="sm" invalid hint="Añade al menos un archivo" />
          <FileUpload size="sm" disabled hint="PDF o PNG de hasta 10 MB" />
        </div>
      </Example>
      <Example title="Archivos">
        <ul className="flex w-full max-w-sm flex-col gap-2">
          <FileUploadItem name="informe-anual.pdf" detail="2,4 MB · subiendo" progress={60} onRemove={() => {}} />
          <FileUploadItem name="un-nombre-de-archivo-muy-largo-que-no-cabe-en-la-fila.pdf" detail="2,4 MB" onRemove={() => {}} />
          <FileUploadItem name="video.mov" error="El archivo supera los 10 MB" onRemove={() => {}} />
        </ul>
      </Example>
    </>
  )
}

export default function Demo() {
  return (
    <>
      <Playground
        name="FileUpload"
        controls={{ size: { options: ["sm", "md"], value: "md" }, multiple: false, invalid: false, disabled: false, hint: "PDF de hasta 10 MB", accept: "", file: { options: ["none", "done", "uploading", "error"], value: "none" } }}
        slots={["file"]}
        code={({ file, hint }, props) => {
          const zone = `<FileUpload${props} />`
          if (file === "none") return zone
          const extra = file === "uploading" ? " progress={60}" : file === "error" ? ' error="El archivo pesa demasiado"' : ' detail="40 KB"'
          return `${zone}\n<ul>\n  <FileUploadItem name="acta.pdf"${extra} onRemove={quitar} />\n</ul>`
        }}
        render={({ file, ...args }) => (
        <div className="flex w-full max-w-sm flex-col gap-2">
          <FileUpload {...args} />
          {file !== "none" && <ul><FileUploadItem name="acta.pdf" detail={file === "done" ? "40 KB" : undefined} progress={file === "uploading" ? 60 : undefined} error={file === "error" ? "El archivo pesa demasiado" : undefined} onRemove={() => {}} /></ul>}
        </div>
        )}
      />
      <Examples />
    </>
  )
}
