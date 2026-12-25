import * as React from "react"
import { Attachment } from "@/components/ui/attachment"
import { ChatComposer } from "@/components/ui/chat-composer"
import { Playground } from "@/docs/playground"

function Examples() {
  const [files, setFiles] = React.useState(["informe-trimestral.pdf"])
  const [sent, setSent] = React.useState<string[]>([])
  const [streaming, setStreaming] = React.useState(false)
  return (
    <div className="flex w-[640px] max-w-full flex-col gap-8">
      <ChatComposer
        streaming={streaming}
        onStop={() => setStreaming(false)}
        onAttach={(added) => setFiles((f) => [...f, ...added.map((a) => a.name)])}
        attachments={files.map((name) => (
          <Attachment key={name} size="sm" name={name} description="PDF · 1,2 MB" onRemove={() => setFiles((f) => f.filter((x) => x !== name))} />
        ))}
        onSend={(text) => {
          setSent((s) => [...s, text])
          setFiles([])
          setStreaming(true)
        }}
      />
      <ChatComposer aria-label="Mensaje corto" size="sm" defaultValue="Resume las ventas del trimestre." onSend={() => {}} />
      <ChatComposer aria-label="Mensaje en curso" streaming onSend={() => {}} onAttach={() => {}} />
      <ChatComposer aria-label="Mensaje desactivado" disabled onSend={() => {}} onAttach={() => {}} />
      <ul aria-label="Enviados" className="text-sm">{sent.map((s, i) => <li key={i} className="whitespace-pre-wrap">{s}</li>)}</ul>
    </div>
  )
}

export default function Demo() {
  return (
    <>
      <Playground
        name="ChatComposer"
        controls={{ size: { options: ["sm", "md"], value: "md" }, streaming: false, disabled: false, placeholder: "Escribe un mensaje…", sendDisabled: false, attach: true, attachments: false }}
        slots={["attach", "attachments"]}
        fixed={({ attach, attachments }) => `onSend={enviar}${attach ? " onAttach={adjuntar}" : ""}${attachments ? ' attachments={<Attachment name="acta.pdf" description="PDF · 40 KB" size="sm" />}' : ""}`}
        render={({ attach, attachments, ...args }) => (
        <ChatComposer className="w-full max-w-lg" aria-label="Mensaje de ejemplo" onSend={() => {}} onAttach={attach ? () => {} : undefined} attachments={attachments ? <Attachment name="acta.pdf" description="PDF · 40 KB" size="sm" /> : undefined} {...args} />
        )}
      />
      <Examples />
    </>
  )
}
