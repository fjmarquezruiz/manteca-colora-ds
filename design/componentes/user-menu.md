# User Menu

[Figma](https://www.figma.com/design/veQBRdrfEEu8wRkySlcIzZ/Manteca-Colora-DS-New?node-id=2176-4951) · [Código](../../code/manteca-ui/src/components/ui/user-menu.tsx) · shadcn: no tiene

Cuenta de la persona: quién es, sus ajustes y cerrar sesión.

## Variantes (10 +2 de User Menu Content)

| Componente | Propiedad | Valores |
| --- | --- | --- |
| User Menu (10) | type (código: `variant`) | avatar para [App Header](app-header.md), full para el pie de [Sidebar](sidebar.md) |
| | state | default, hover, pressed, focus, open |
| User Menu Content (2) | type | avatar (con nombre y detalle arriba), full |

- `children`: `DropdownMenuItem` con icono. `onSignOut` añade «Cerrar sesión» al final.
- Sin `image`, muestra las iniciales de la primera y la última palabra.

Nombre a 14 px y detalle a 12, como una fila de menú.

## Uso

- Acceso a la cuenta y cierre de sesión, en la cabecera o la barra lateral.
- Para otras acciones, [Dropdown Menu](dropdown-menu.md).

## Sí y no

| Sí | No |
| --- | --- |
| Muestra de quién es la cuenta. | No mezcles acciones que no son de la cuenta. |
| Deja «Cerrar sesión» al final. | No cierres sesión sin indicarlo en el texto. |

## Anatomía

| Elemento | Función |
| --- | --- |
| Avatar | Foto o iniciales. Avatar sm. En el botón avatar, hover, pressed y foco son circulares, como el avatar. |
| Nombre y detalle | En el botón (full) o al inicio del panel (avatar), no en los dos. |
| Opciones | Menu Item con icono. De dos a cinco. |
| Cerrar sesión | La última, separada. |

## Ejemplo

```tsx
import { UserMenu } from "@/components/ui/user-menu"

<UserMenu name="Ana Ruiz" detail="ana@ejemplo.com" onSignOut={() => {}} />
```

## Comportamiento y accesibilidad

- Teclado de Dropdown Menu: flechas, Inicio, Fin y Escape.
- Con `avatar`, el botón se llama «Cuenta de Ana García». Zona táctil de 40 px; hover, pressed y foco son circulares, como el avatar.
- Nombre y detalle largos se cortan con puntos suspensivos.

## Tokens

`accent`, `accent-pressed`, `ring`, radio `full` (avatar) y los de Avatar, Item y Dropdown Menu. Sin tokens nuevos.
