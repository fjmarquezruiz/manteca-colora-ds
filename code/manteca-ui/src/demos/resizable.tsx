import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from "@/components/ui/resizable"
import { Playground } from "@/docs/playground"

const Box = ({ t }: { t: string }) => <div className="flex h-full items-center justify-center text-sm text-foreground-subtle">{t}</div>

function Examples() {
  return (
    <div className="flex w-[480px] max-w-full flex-col gap-4">
      <div className="h-48 rounded-lg border">
        <ResizablePanelGroup>
          <ResizablePanel defaultSize="30" minSize="20"><Box t="Lista" /></ResizablePanel>
          <ResizableHandle withHandle aria-label="Ancho de la lista" />
          <ResizablePanel minSize="30"><Box t="Detalle" /></ResizablePanel>
        </ResizablePanelGroup>
      </div>
      <div className="h-64 rounded-lg border">
        <ResizablePanelGroup orientation="vertical">
          <ResizablePanel defaultSize="50" minSize="20"><Box t="Editor" /></ResizablePanel>
          <ResizableHandle withHandle aria-label="Alto del editor" />
          <ResizablePanel minSize="20"><Box t="Consola" /></ResizablePanel>
        </ResizablePanelGroup>
      </div>
    </div>
  )
}

export default function Demo() {
  return (
    <>
      <Playground
        name="ResizablePanelGroup"
        controls={{ orientation: { options: ["horizontal", "vertical"], value: "horizontal" }, withHandle: true }}
        code={({ orientation, withHandle }) => `<ResizablePanelGroup${orientation === "vertical" ? ' orientation="vertical"' : ""}>\n  <ResizablePanel minSize="20">Uno</ResizablePanel>\n  <ResizableHandle${withHandle ? " withHandle" : ""} aria-label="Tamaño de los paneles" />\n  <ResizablePanel minSize="20">Dos</ResizablePanel>\n</ResizablePanelGroup>`}
        render={(args) => (
        <div className="h-48 w-full max-w-md rounded-lg border"><ResizablePanelGroup key={args.orientation} orientation={args.orientation}><ResizablePanel minSize="20"><Box t="Uno" /></ResizablePanel><ResizableHandle withHandle={args.withHandle} aria-label="Tamaño de los paneles" /><ResizablePanel minSize="20"><Box t="Dos" /></ResizablePanel></ResizablePanelGroup></div>
        )}
      />
      <Examples />
    </>
  )
}
