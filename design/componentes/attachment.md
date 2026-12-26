# Attachment

[Figma](https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2106-129) · [Código](../../code/manteca-ui/src/components/ui/attachment.tsx) · shadcn: Attachment

Archivo adjunto en mensajes o en el cuadro de escritura. Para seleccionar archivos, File Upload.

## Variantes (6)

| Propiedad | Valores |
| --- | --- |
| size | sm, md |
| state | done, uploading, error |

Propiedades `name` y `showRemove`. Solo horizontal.

## Uso

- Para mostrar un archivo ya elegido o enviado.
- Para elegir o arrastrar archivos, [File Upload](file-upload.md).

## Sí y no

| Sí | No |
| --- | --- |
| Muestra nombre y tamaño del archivo. | No recortes la extensión del nombre. |
| Explica por qué ha fallado una subida. | No marques el error solo con color. |

## Anatomía

| Elemento | Obligatorio | Qué es |
| --- | --- | --- |
| Icono o miniatura | No | Tipo de archivo. |
| Nombre | Sí | Nombre del archivo. |
| Detalle | No | Tamaño, estado o motivo del error. |
| Quitar | No | IconButton para descartarlo. |

## Ejemplo

```tsx
import { Attachment } from "@/components/ui/attachment"

<Attachment name="informe.pdf" description="PDF · 240 KB" onRemove={() => {}} />
```

## Comportamiento y accesibilidad

Error con `role="alert"` y motivo; «Quitar {nombre}»; con `href`, toda la tarjeta es pulsable.

## Redimensionado (Figma)

Nombre y descripción se truncan con puntos suspensivos.

## Composición

Quitar es un IconButton ghost sm; la carga usa Spinner sm.

## Tokens

`card`, `layer-02`, `border`, `field-border-error`. Sin tokens nuevos. Icono nuevo: file.
