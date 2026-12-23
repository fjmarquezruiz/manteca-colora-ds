import * as React from "react"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"

/**
 * Color del catálogo. Cada tono es una pareja de tokens que ya existe, con su contraste en claro y oscuro.
 * En oscuro, Cielo y Azul cambian de token porque `info-hover` y `brand` valen lo mismo.
 * `band` pinta portada, cabeceras y marca; `item`, la página actual en el menú.
 */
const tones = {
  manteca: { label: "Manteca", band: "bg-warning-hover text-warning-foreground", item: "bg-warning-hover text-warning-foreground hover:bg-warning-hover" },
  lima: { label: "Lima", band: "bg-success-hover text-success-foreground", item: "bg-success-hover text-success-foreground hover:bg-success-hover" },
  cielo: { label: "Cielo", band: "bg-info-hover text-info-foreground dark:bg-info", item: "bg-info-hover text-info-foreground hover:bg-info-hover dark:bg-info dark:hover:bg-info" },
  rosa: { label: "Rosa", band: "bg-destructive-hover text-destructive-foreground-hover", item: "bg-destructive-hover text-destructive-foreground-hover hover:bg-destructive-hover" },
  azul: { label: "Azul", band: "bg-brand text-brand-foreground dark:bg-brand-pressed", item: "bg-brand text-brand-foreground hover:bg-brand dark:bg-brand-pressed dark:hover:bg-brand-pressed" },
  tinta: { label: "Tinta", band: "bg-primary text-primary-foreground", item: "bg-primary text-primary-foreground hover:bg-primary" },
}
type Name = keyof typeof tones

const ToneContext = React.createContext<{ name: Name; setName: (name: Name) => void }>({ name: "manteca", setName: () => {} })

/** Guarda el tono elegido para la próxima visita. */
export function ToneProvider({ children }: { children: React.ReactNode }) {
  const [name, set] = React.useState<Name>(() => {
    const saved = localStorage.getItem("tone")
    return saved && saved in tones ? (saved as Name) : "manteca"
  })
  const setName = (next: Name) => {
    localStorage.setItem("tone", next)
    set(next)
  }
  return <ToneContext.Provider value={{ name, setName }}>{children}</ToneContext.Provider>
}

export const useTone = () => tones[React.useContext(ToneContext).name]

export function TonePicker() {
  const { name, setName } = React.useContext(ToneContext)
  return (
    <ToggleGroup type="single" size="sm" aria-label="Color del catálogo" value={name} onValueChange={(v) => v && setName(v as Name)} className="max-w-full flex-wrap rounded-xl bg-background p-1 text-foreground">
      {Object.entries(tones).map(([key, { label, band }]) => (
        <ToggleGroupItem key={key} value={key}>
          <span aria-hidden className={`size-4 rounded-full border border-border ${band}`} />
          {label}
        </ToggleGroupItem>
      ))}
    </ToggleGroup>
  )
}
