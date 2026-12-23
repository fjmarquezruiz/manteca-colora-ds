import * as React from "react"
import { Attachment } from "@/components/ui/attachment"
import { ChatComposer } from "@/components/ui/chat-composer"

export default function Demo() {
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
