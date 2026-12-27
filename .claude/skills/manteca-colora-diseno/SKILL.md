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

## 1. Principios

- Útil: primero la tarea principal; lo que compite con ella sale.
- Comprensible: posición y tamaño explican la jerarquía sin texto de ayuda.
- Discreto: superficies neutras; el color solo para acciones y estados.
- Honesto: sin patrones oscuros ni jerarquías manipuladas.
- Duradero: sin degradados, desenfoques ni sombras de adorno.
- Consistente: la misma solución para el mismo caso.
- Mínimo: antes de añadir una caja, línea o tamaño, prueba a quitar.
- Scroll: solo las barras de Scroll Area (`default` y `soft`). Con `overflow-auto` ya sale la `soft`; nunca estiles ni dibujes otra, en código o en Figma.
- Los saltos a un sitio (ancla, índice, botón) son suaves desde `globals.css`: no lo definas por componente. Instantáneo solo al cambiar de página, con movimiento reducido y en listas o menús.

## 2. Espaciado y espacio en blanco

- Base 4 px (escala de Tailwind): 4 título y descripción; 6 etiqueta, campo y ayuda; 8 icono y texto, botones de un grupo; 12 piezas compactas; 16 contenido de una pieza, margen en móvil; 24 relleno de Card, Dialog y Sheet; 32 entre bloques, margen desde `md`; 48 entre secciones.
- Menos espacio dentro de un grupo que entre grupos.
- Primero espacio, luego filete, al final Card. No anides Cards.

## 3. Cuadrícula

| Ancho | Columnas | Gutter | Margen |
| --- | --- | --- | --- |
| 360 a 767 | 4 | 16 | 16 |
| 768 a 1023 | 8 | 32 | 32 |
| 1024 o más | 12 | 32 | 32 |

Anchos máximos: lectura `max-w-prose`, formulario `max-w-2xl`, aplicación `max-w-6xl`, portada o panel `max-w-7xl`.

## 4. Alineación y jerarquía

- Un mismo borde izquierdo para títulos, texto y campos. Centrado solo en estados vacíos y textos muy cortos.
- Cifras de tabla a la derecha. Mismo `size` en una fila. Etiqueta encima del campo.
- Acciones: en página, formulario y Card a la izquierda, la principal primero; en diálogos a la derecha, la principal al final (en móvil apiladas, la principal arriba). En la cabecera de página, a la derecha.
- Una sola acción principal por vista.
- Jerarquía: posición y espacio, después tamaño y peso, al final color. Máximo 3 o 4 tamaños de texto; una familia; pesos 400, 500 y 600.
- Elevación: superficie y borde antes que sombra; sombra solo en lo que flota.
- En Manteca Colora, texto de 14 px en producto y 16 en páginas editoriales; los componentes usan 12, 14 y 16 en `sm`, `md` y `lg`. En pantallas táctiles, los campos a 16.
- Iconos de Tabler: junto a texto en controles, 14, 16 y 20 px en `sm`, `md` y `lg`; solo icono, 16, 20 y 24.
- Botones dentro de Alert, Alert Dialog, Dialog, Sheet, Drawer y Card: `md`; `sm` solo en una Card `sm`.

## 5. Adaptación

- Diseña primero a 360 px. Decide por el espacio disponible, no por el dispositivo.
- Orden: ajustar, reorganizar, mostrar u ocultar, y solo al final cambiar de pieza. No se pierden funciones.
- Una tabla que no cabe se desplaza en horizontal con la barra `soft` a la vista. Nunca la cambies por lista o tarjetas, ni ocultes columnas.
- Plantillas: antes de entregar, compáralas con su equivalente de Astryx a 1280 y 360 y adjunta la comparación.
- Si una pieza depende de su hueco, usa container queries.

## 6. Accesibilidad

- Contraste AA: 4,5:1 en texto y 3:1 en bordes de control y foco.
- Foco siempre visible; todo usable con teclado.
- El color nunca es la única señal. Los botones de icono llevan nombre.
- Con el texto al 200 % nada se corta. Respeta el movimiento reducido.

## 7. Revisión visual (obligatoria antes de entregar)

1. Compila y pasa las comprobaciones del proyecto (tokens, contraste, documentación, accesibilidad, teclado).
2. Sirve la app y captura con Playwright a 360, 768 y 1280 px, en claro y oscuro. Página completa si el cambio es largo.
3. En cada captura registra errores de consola y que `scrollWidth` no supere el ancho de la ventana.
4. **Mira todas las capturas**; generarlas no es revisarlas. Busca: texto cortado o solapado, desalineaciones, ritmo de espaciado irregular, jerarquía poco clara, contraste débil y piezas vacías o invisibles.
5. Prueba hover, foco, desactivado, vacío, error y contenido largo cuando el cambio los toque.
6. En Figma, captura cada sección. Las cuadrículas de layout no salen en las capturas: si hay que enseñarlas, dibuja las columnas. Comprueba que todo está enlazado a variables y estilos.
7. Corrige y vuelve a capturar solo lo afectado.
8. Prueba de economía: ¿sobra algún tamaño, sombra, color, caja o texto? Quítalo.

## 8. Entrega

- Actualiza la documentación (código y Figma) y el inventario en el mismo cambio.
- Di primero el resultado, adjunta capturas y enlace.
- Separa lo comprobado de lo no comprobado (lector de pantalla, móvil físico, otros navegadores).
- Antes de borrar estilos, variables, componentes o páginas, mira dónde se usan y pide confirmación.
