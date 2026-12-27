---
name: manteca-colora-diseno
description: "Sistema de diseño Manteca Colora: úsala al diseñar, maquetar, construir o revisar interfaces y componentes (Tailwind, shadcn, Figma). Reglas de layout y revisión visual antes de entregar."
---

# Manteca Colora: diseño frontend

Idea de fondo (Dieter Rams): **menos, pero mejor**. Responde breve y claro, como Product Designer y Front-end Senior.

## 0. Antes de empezar

- Manda el sistema de diseño del proyecto. Lee su documentación (`design.md`, tokens, inventario) antes de tocar nada. Estas reglas cubren lo que no diga.
- Usa solo tokens, estilos y componentes existentes. Sin valores sueltos. Si falta un token o una pieza, propónlo antes de crearlo.
- En Manteca Colora: `design.md` y `design/layout.md` del repositorio `manteca-colora-ds`; código y Figma siempre sincronizados; un PR por cambio.
- Define la tarea principal de la pantalla en una frase.

## 1. Layout

<!-- layout: copiado de design/layout.md con `npm run agents`. No editar aquí. -->
- Una tarea principal y una sola acción `primary` por vista. Antes de añadir una caja, una línea o un tamaño, prueba a quitar.
- Espaciado con la escala de Tailwind (4 px), con menos espacio dentro de un grupo que entre grupos. Primero espacio, luego filete, al final Card; nunca una Card dentro de otra.
- 4 columnas (gutter y margen de 16), 8 desde `md` y 12 desde `lg` (gutter y margen de 32). Se diseña primero a 360 px y no se pierden funciones al estrechar.
- Títulos, texto y campos comparten el borde izquierdo; las cifras de una tabla van a la derecha; las piezas de una fila usan el mismo `size`.
- Acciones a la izquierda, la principal primero. En la cabecera de página, a la derecha; en diálogos, a la derecha con la principal al final.
- Jerarquía: posición y espacio, después tamaño y peso, al final color. Máximo cuatro tamaños de texto por vista.
- Botones `md` dentro de Alert, Dialog, Sheet, Drawer y Card; `sm` solo en una Card `sm`.
- Las tablas siempre siguen siendo tablas: si no caben, scroll horizontal, sin ocultar columnas.
- Barras de scroll: solo las de Scroll Area (`default` y `soft`). El scroll nativo ya es `soft`; no estiles otra.
- Los saltos a un sitio (ancla, `scrollIntoView`, `scrollTo`) ya son suaves desde `globals.css`: no lo definas por componente. `behavior: "instant"` solo al cambiar de página o al seguir contenido que llega.
<!-- /layout -->

Escala de espaciado, anchos máximos, elevación y puntos de corte: `design/layout.md`. Fuera del repositorio, https://raw.githubusercontent.com/fjmarquezruiz/manteca-colora-ds/main/design/layout.md

- Texto de 14 px en producto y 16 en páginas editoriales; los componentes usan 12, 14 y 16 en `sm`, `md` y `lg`.
- Iconos de Tabler: junto a texto, 14, 16 y 20 px en `sm`, `md` y `lg`; solo icono, 16, 20 y 24.
- Si una pieza depende de su hueco y no de la pantalla, usa container queries.

## 2. Accesibilidad

- Contraste AA: 4,5:1 en texto y 3:1 en bordes de control y foco.
- Foco siempre visible; todo usable con teclado.
- El color nunca es la única señal. Los botones de icono llevan nombre.
- Con el texto al 200 % nada se corta. Respeta el movimiento reducido.

## 3. Revisión visual (obligatoria antes de entregar)

1. Compila y pasa las comprobaciones del proyecto (tokens, contraste, documentación, accesibilidad, teclado).
2. Sirve la app y captura con Playwright a 360, 768 y 1280 px, en claro y oscuro. Página completa si el cambio es largo.
3. En cada captura registra errores de consola y que `scrollWidth` no supere el ancho de la ventana.
4. **Mira todas las capturas**; generarlas no es revisarlas. Busca: texto cortado o solapado, desalineaciones, ritmo de espaciado irregular, jerarquía poco clara, contraste débil y piezas vacías o invisibles.
5. Prueba hover, foco, desactivado, vacío, error y contenido largo cuando el cambio los toque.
6. En Figma, captura cada sección. Las cuadrículas de layout no salen en las capturas: si hay que enseñarlas, dibuja las columnas. Comprueba que todo está enlazado a variables y estilos.
7. Corrige y vuelve a capturar solo lo afectado.
8. Prueba de economía: ¿sobra algún tamaño, sombra, color, caja o texto? Quítalo.

## 4. Entrega

- Actualiza la documentación (código y Figma) y el inventario en el mismo cambio.
- Di primero el resultado, adjunta capturas y enlace.
- Separa lo comprobado de lo no comprobado (lector de pantalla, móvil físico, otros navegadores).
- Antes de borrar estilos, variables, componentes o páginas, mira dónde se usan y pide confirmación.
