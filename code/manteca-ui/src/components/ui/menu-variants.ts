/** Estilos compartidos por los ítems de Dropdown Menu, Context Menu, Menubar y Select. Cada uno limita su alto al espacio disponible. */
export const menuPanel = "z-50 min-w-60 overflow-x-hidden overflow-y-auto rounded-lg border bg-popover p-1 text-popover-foreground shadow-md duration-fast ease-enter animate-in fade-in-0 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:ease-exit motion-reduce:animate-none!"
export const menuItem =
  "relative flex cursor-default items-center gap-2 rounded-md px-2 outline-none select-none data-highlighted:bg-accent focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-popover focus-visible:z-10 data-disabled:pointer-events-none data-disabled:text-ghost-foreground-disabled [&_svg]:size-4 [&_svg]:shrink-0"
/** Ítem con marca: reserva el hueco de la marca a la derecha. */
export const menuCheckItem = `${menuItem} pr-8`
export const menuIndicator = "absolute right-2 flex"
export const menuSizes = { sm: "h-8 text-sm", md: "h-10 text-base" }
/** Ítem que abre un submenú; sigue resaltado mientras está abierto. */
export const menuSubTrigger = `${menuItem} data-[state=open]:bg-accent`
/**
 * Posición del submenú: al lado, con su primer ítem a la altura del que lo abre (4 px de margen y 1 px de borde).
 * Por debajo de 480 px no caben dos menús: se superpone, dejando a la vista el ítem que lo abre.
 */
export const menuSubOffset = () => (window.innerWidth < 480 ? { sideOffset: -216, alignOffset: 40 } : { sideOffset: 4, alignOffset: -5 })
