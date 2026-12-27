import * as React from "react"
import { Attachment } from "@/components/ui/attachment"
import { Example } from "@/docs/example"
import { Playground } from "@/docs/playground"

function Examples() {
  const [files, setFiles] = React.useState(["informe-trimestral.pdf", "ventas.csv"])
  return (
    <>
      <Example title="Con quitar">
        <div className="flex w-[480px] max-w-full flex-col items-start gap-2">
          {files.map((f) => (
            <Attachment key={f} name={f} description="1,2 MB" onRemove={() => setFiles((x) => x.filter((y) => y !== f))} />
          ))}
        </div>
      </Example>
      <Example title="Estados">
        <div className="flex w-[480px] max-w-full flex-col items-start gap-2">
          <Attachment name="acta.docx" description="DOCX · 40 KB" href="#acta" />
          <Attachment name="captura.png" description="Subiendo…" state="uploading" />
          <Attachment name="video-demo.mp4" description="Supera los 25 MB" state="error" />
        </div>
      </Example>
      <Example title="Tamaños">
        <div className="flex w-[480px] max-w-full flex-col items-start gap-2">
          {(["sm", "md"] as const).map((s) => <Attachment key={s} name={`informe-${s}.pdf`} description="1,2 MB" size={s} />)}
        </div>
      </Example>
    </>
  )
}

export default function Demo() {
  return (
    <>
      <Playground
        name="Attachment"
        controls={{ state: { options: ["done", "uploading", "error"], value: "done" }, size: { options: ["sm", "md"], value: "md" }, name: "acta.pdf", description: "PDF · 40 KB", link: false, removable: true }}
        slots={["link", "removable"]}
        fixed={({ link, removable }) => [link && 'href="/acta.pdf"', removable && "onRemove={quitar}"].filter(Boolean).join(" ")}
        render={({ link, removable, ...args }) => (
        <Attachment {...args} href={link ? "#acta" : undefined} onRemove={removable ? () => {} : undefined} />
        )}
      />
      <Examples />
    </>
  )
}
