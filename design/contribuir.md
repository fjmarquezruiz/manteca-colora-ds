# Crear o modificar

## Antes

1. Leer [design.md](../design.md) e [inventario/componentes.md](../inventario/componentes.md).
2. Partir de shadcn/ui para anatomía y nombres de props; aplicar tokens de Manteca Colora.
3. Si falta un token, proponerlo. Si hay que borrar algo, comprobar usos y pedir confirmación.

## En Figma

- Variantes de tipo, tamaño y estado, en grid dentro del set.
- Nombres:
  - Sets con espacios y mayúscula inicial en cada palabra: `Menu Item`, no `MenuItem`. Los internos empiezan por `_` y viven en la página `_interno`.
  - `type` para el aspecto (en código, `variant`), `size` y `state`.
  - Lo que se muestra u oculta empieza por `show`: `showIcon`, `showClose`. Los estados propios no: `checked`, `selected`, `open`, `collapsed`, `filled`.
- Cada set lleva una descripción de una frase: qué es y cuándo usarlo.
- La página termina con «Propiedades» y «Tokens».
- Todo enlazado a variables y estilos, también el grosor de los bordes (`border/width/*`), en cada lado que lo lleve.
- Lo que ya existe como componente entra como instancia (ver «Composición» en cada ficha).
- Barras de scroll: copia las de Scroll Area ([layout.md](layout.md#scroll)).
- Documentación en español junto al componente.
- Capturas en claro y oscuro.

## En código

- Componente en [manteca-ui](../code/manteca-ui/README.md)`/src/components/ui/`, con `cva` y JSDoc.
- Cada prop lleva su JSDoc de una frase, en la línea anterior (TypeScript no lee un `/** */` escrito tras `{` en la misma línea). Las que vienen de una librería se describen en `scripts/prop-descriptions.mjs`. `check:docs` falla si falta alguna.
- Sin valores sueltos; probar en claro y oscuro.
- Sin barras ni saltos de scroll propios ([layout.md](layout.md#scroll)): `check:docs` falla si los hay.
- Si usa hooks, contexto o una librería que los crea al cargar, el archivo empieza con `"use client"` (Next.js).
- Los manejadores propios del componente se encadenan con los que recibe (`onBlur?.(e)`); `{...props}` no puede anularlos.
- Un control de formulario nuevo usa `useFieldControl`, para enlazarse solo con su Field.
- Antes del PR: `npm run build`, `npm run check:tokens`, `npm run check:contrast`, `npm run check:docs`, `npm run check:registry`, `npm run check:figma`, `npm run check:a11y` y `npm run check:keyboard`. GitHub los repite en cada PR.
- En cada PR, GitHub compara además las demos con las de la rama base. No falla: el resumen lista lo que cambia y las capturas quedan en el artefacto `comparacion-visual`. Revísalas antes de fusionar.
- Cada componente nuevo lleva una demo en `src/demos/`, con el nombre de su ficha: es lo que muestra el catálogo y revisa `check:a11y`. Empieza con un `Playground` (`src/docs/playground.tsx`) con sus props y sigue con los ejemplos en grupos `Example` con rótulo: «Variantes», «Tamaños», «Estados»…
- El catálogo toma nombre, grupo y ficha de las tablas de `design.md` y del inventario: al añadir ahí el componente, aparece solo.
- Foco: el de [Anillo de foco](../design.md#anillo-de-foco).

## Actualizar siempre

| Si cambia | Actualizar |
| --- | --- |
| Un componente | Su ficha en `design/componentes/` y la tabla de `design.md` |
| Un componente nuevo o quitado, o su «Para qué» | `inventario/componentes.md` y la página Inventario de Figma; después, `npm run agents` |
| Una regla de layout | Solo `design/layout.md`; si está en «En corto», después `npm run agents` |
| Variantes o medidas en Figma | `code/structure.figma.json` (con `scripts/export-figma.js`) y, si hay un set o una propiedad nuevos, `scripts/check-figma.mjs` |
| Un token | Figma, `code/manteca-ui/src/styles/globals.css`, `code/tokens.figma.json` y `design/tokens.md`; después, `npm run design:tokens` Si es un color que se pinta con otro, añade el par a `scripts/check-contrast.mjs`. |
| Tipografía o iconos | `design/tipografia-e-iconos.md`; un icono nuevo, también `src/docs/foundations.tsx` |
| Una plantilla nueva o quitada | Su fila en la tabla de `design.md` y su categoría en `inventario/plantillas.md`; después, `npm run agents` |
| Un archivo de `components/ui` nuevo, quitado o con otros `import` | `npm run registry` |
| Un pendiente | La lista de `design.md` |

`tokens.figma.json` (colores semánticos y primitivos) y `structure.figma.json` (variantes, espaciado, radios, bordes, texto, contenedores y movimiento) son las copias de Figma con las que se compara el código. Se actualizan a la vez que Figma: las comprobaciones no leen Figma.

La fecha de `design.md` se actualiza en cada cambio.

`design.md` sigue el formato [DESIGN.md](https://github.com/google-labs-code/design.md/blob/main/docs/spec.md) (alpha): el YAML inicial se genera y las secciones estándar van en inglés y en ese orden. Se valida con `npx @google/design.md lint design.md`.

## Plantilla de ficha

Título, enlaces a Figma y código y uso en un párrafo (el catálogo lee los tres por orden). Después, estas secciones en este orden:

| Sección | Contenido | Obligatoria |
| --- | --- | --- |
| `## Variantes (N)` | Propiedades y valores | Sí |
| `## Uso` | Cuándo usarlo y qué usar si no | Sí |
| `## Sí y no` | Tabla de pares: qué hacer y qué evitar, igual que en Figma | Sí |
| `## Anatomía` | Tabla de elementos y su función, igual que en Figma. Solo si tiene varias piezas o alguna no se explica sola | No |
| `## Ejemplo` | Bloque `tsx` con sus `import`; se compila | Sí |
| `## Comportamiento y accesibilidad` | Teclado, foco, nombres y estados | Sí |
| (propias) | Lo específico del componente | No |
| `## Redimensionado (Figma)`, `## Composición` | | No |
| `## Tokens` | Variables y estilos | Sí |
| `## Pendientes` | | No |

El catálogo reparte las secciones en pestañas: `Variantes` y `Tokens` van en «Propiedades», `Comportamiento y accesibilidad` en «Accesibilidad» y el resto en «Resumen». La tabla de props no se escribe en la ficha: sale de los tipos del componente.

El enlace de Figma apunta al set de componentes, no a su documentación. `npm run check:docs` comprueba el orden y compila los ejemplos.

## Code Connect

Las plantillas de `code/manteca-ui/figma/` se generan con `npm run code-connect` a partir de las fichas, `scripts/figma-map.mjs` y `figma/nodes.json`: no se editan a mano. Un componente o icono nuevo se añade a `figma/nodes.json`.

Al fusionar en `main`, la acción «Code Connect» las publica en Figma. Necesita el secreto `FIGMA_ACCESS_TOKEN` del repositorio, con los permisos `file_code_connect:write` y `file_content:read`. El token caduca: al renovarlo, actualiza el secreto.
