import * as React from "react"
import { Attachment } from "@/components/ui/attachment"
import { ChatComposer } from "@/components/ui/chat-composer"
import { Example } from "@/docs/example"
import { Playground } from "@/docs/playground"

function Examples() {
  const [files, setFiles] = React.useState(["informe-trimestral.pdf"])
  const [sent, setSent] = React.useState<string[]>([])
  const [streaming, setStreaming] = React.useState(false)
  return (
    <>
      <Example title="Con adjuntos">
        <div className="flex w-[640px] max-w-full flex-col gap-4">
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
          <ul aria-label="Enviados" className="text-sm">{sent.map((s, i) => <li key={i} className="whitespace-pre-wrap">{s}</li>)}</ul>
        </div>
      </Example>
      <Example title="Tamaño sm">
        <div className="flex w-[640px] max-w-full flex-col gap-4">
          <ChatComposer aria-label="Mensaje corto" size="sm" defaultValue="Resume las ventas del trimestre." onSend={() => {}} />
        </div>
      </Example>
      <Example title="Estados: respuesta en curso y desactivado">
        <div className="flex w-[640px] max-w-full flex-col gap-4">
          <ChatComposer aria-label="Mensaje en curso" streaming onSend={() => {}} onAttach={() => {}} />
          <ChatComposer aria-label="Mensaje desactivado" disabled onSend={() => {}} onAttach={() => {}} />
        </div>
      </Example>
    </>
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
