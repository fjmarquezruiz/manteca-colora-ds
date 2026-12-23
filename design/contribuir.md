# Crear o modificar

## Antes

1. Leer [design.md](../design.md) e [inventario/componentes.md](../inventario/componentes.md).
2. Partir de shadcn/ui para anatomía y nombres de props; aplicar tokens de Manteca Colora.
3. Si falta un token, proponerlo. Si hay que borrar algo, comprobar usos y pedir confirmación.

## En Figma

- Variantes de tipo, tamaño y estado, en grid dentro del set.
- Todo enlazado a variables y estilos.
- Lo que ya existe como componente entra como instancia (ver «Composición» en cada ficha).
- Documentación en español junto al componente.
- Capturas en claro y oscuro.

## En código

- Componente en [manteca-ui](../code/manteca-ui/README.md)`/src/components/ui/`, con `cva` y JSDoc.
- Sin valores sueltos; probar en claro y oscuro.
- Los manejadores propios del componente se encadenan con los que recibe (`onBlur?.(e)`); `{...props}` no puede anularlos.
- Foco: `outline-none` con anillo `ring`. Con contraste forzado, `globals.css` pone un contorno del sistema.

## Actualizar siempre

| Si cambia | Actualizar |
| --- | --- |
| Un componente | Su ficha en `design/componentes/` y la tabla de `design.md` |
| El estado de un componente | `inventario/componentes.md` y la página Inventario de Figma |
| Un token | `code/globals.css`, su copia en `code/manteca-ui/src/styles/` y `design/tokens.md` |
| Tipografía o iconos | `design/tipografia-e-iconos.md` |
| Un pendiente | La lista de `design.md` |

La fecha de `design.md` se actualiza en cada cambio.

## Ficha de un componente nuevo

Título, enlace a Figma y código, uso, variantes, comportamiento y accesibilidad, tokens y pendientes.
