# Code Block

[Figma](https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2109-99) · [Código](../../code/manteca-ui/src/components/ui/code-block.tsx) · shadcn: Code Block (implementación propia)

Código con copiar y sintaxis coloreada. Pasa `language` (`ts`, `python`, `bash`…, los comunes de highlight.js, vía `lowlight`). Sin él va sin color.

## Variantes (8)

| Propiedad | Valores |
| --- | --- |
| showHeader | true, false |
| showLineNumbers | false, true |
| showHighlight | false, true |

## Uso

- Para código o comandos que se leen o se copian.
- Para una palabra suelta dentro de un texto, basta `font-mono`.

## Sí y no

| Sí | No |
| --- | --- |
| Indica el lenguaje para colorear. | No lo uses para una palabra dentro de un texto. |
| Deja copiar el código. | No pegues capturas de código. |

## Anatomía

| Elemento | Obligatorio | Qué es |
| --- | --- | --- |
| Cabecera | No | Nombre del archivo o lenguaje. |
| Código | Sí | El contenido. |
| Números de línea | No | Para referirse a una línea. |
| Copiar | Sí | IconButton. |

## Ejemplo

```tsx
import { CodeBlock } from "@/components/ui/code-block"

<CodeBlock language="bash" code="npm run build" />
```

## Comportamiento y accesibilidad

Zona enfocable con nombre; «Código copiado» anunciado; los números no se copian; colores de sintaxis por encima de 4,5:1.

## Redimensionado (Figma)

Sigue ancho y alto: título y líneas siguen el ancho (se recortan) y el área de código llena el alto.

## Composición

Copiar es un IconButton ghost sm.

## Tokens

`layer-02`, `border`, `font-mono`, `syntax-keyword`, `syntax-string`, `syntax-number`, `syntax-function`, `foreground-subtle` (comentarios).
