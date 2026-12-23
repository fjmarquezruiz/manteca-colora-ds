import * as React from "react"

let current = location.hash
const subscribe = (notify: () => void) => {
  const onChange = () => {
    // `#contenido` es el enlace para saltar al contenido, no una página.
    if (location.hash && !location.hash.startsWith("#/")) return
    current = location.hash
    notify()
  }
  window.addEventListener("hashchange", onChange)
  return () => window.removeEventListener("hashchange", onChange)
}

/** Página y sección de la dirección: `#/componentes/button/uso`. Con hash no hace falta configurar el servidor. */
export function useRoute() {
  const [group, name, section] = React.useSyncExternalStore(subscribe, () => current).replace(/^#\/?/, "").split("/").map(decodeURIComponent)
  return { path: name ? `${group}/${name}` : group, section }
}
