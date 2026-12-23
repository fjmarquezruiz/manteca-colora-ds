import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from "@/components/ui/resizable"

const Box = ({ t }: { t: string }) => <div className="flex h-full items-center justify-center text-sm text-foreground-subtle">{t}</div>

export default function Demo() {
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
