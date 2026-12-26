# File Upload

[Figma](https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2074-63) · [Código](../../code/manteca-ui/src/components/ui/file-upload.tsx) · shadcn: no tiene

Seleccionar o arrastrar archivos, con lista de progreso y error.

## Variantes (12 +3 de File Upload Item)

| Set | Propiedad | Valores |
| --- | --- | --- |
| File Upload (12) | size | sm, md |
| | state | default, hover, focus, dragging, error, disabled |
| File Upload Item (3) | state | uploading, complete, error |

Código: `FileUpload` (`accept`, `multiple`, `maxSize`, `invalid`, `hint`, `onFiles`, `onReject`), `FileUploadItem` (`progress`, `error`, `onRemove`).

## Uso

- Para elegir o arrastrar archivos.
- Para mostrar un archivo ya adjunto, [Attachment](attachment.md).

## Sí y no

| Sí | No |
| --- | --- |
| Di formatos y tamaño máximo. | No valides solo en el navegador. |
| Muestra el progreso y el error de cada archivo. | No obligues a arrastrar. |

## Anatomía

| Elemento | Obligatorio | Qué es |
| --- | --- | --- |
| Zona | Sí | Soltar o pulsar. |
| Texto | Sí | Qué se admite. |
| Lista | No | Archivos (`FileUploadItem`). |
| Progreso | No | Avance de cada uno. |
| Quitar | No | IconButton. |

## Ejemplo

```tsx
import { FileUpload, FileUploadItem } from "@/components/ui/file-upload"

<>
  <FileUpload accept=".pdf" hint="PDF de hasta 5 MB" maxSize={5 * 1024 * 1024} />
  <ul>
    <FileUploadItem name="informe.pdf" progress={40} onRemove={() => {}} />
  </ul>
</>
```

## Comportamiento y accesibilidad

La zona es un botón (Enter/Espacio). Un `onClick` propio se suma; con `preventDefault()` no se abre el selector. Errores con `role="alert"`. Quitar nombra el archivo. Validar también en servidor.

## Composición

Quitar (en File Upload Item) es un IconButton ghost sm.

## Tokens

form/\*, border/focus, Progress. Añadido el icono `upload` (Tabler), que no existía.
