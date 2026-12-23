import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

/** Une clases y resuelve conflictos de Tailwind. */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/** Minúsculas y sin acentos, para que "malaga" encuentre "Málaga". */
export const plain = (text: string) => text.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase()
