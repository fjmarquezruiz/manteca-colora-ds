import * as React from "react"

/** Grupo de ejemplos con su rótulo, bajo el player de una demo. No sale en «Código del ejemplo». */
export function Example({ title, children }: { title: string; children: React.ReactNode }) {
  const id = React.useId()
  return (
    <section aria-labelledby={id} className="flex w-full min-w-0 flex-col items-start gap-4 not-last:mb-4">
      <h2 id={id} className="text-sm font-medium">{title}</h2>
      {children}
    </section>
  )
}
