# Usar en otros proyectos

El sistema se reparte en dos piezas:

| Pieza | Qué lleva | Cómo llega | Cómo se personaliza |
| --- | --- | --- | --- |
| Tokens | Colores en claro y oscuro, fuentes, medidas y estilos base | Paquete npm `@fjmarquezruiz/manteca-colora-tokens` | Redefiniendo variables CSS |
| Componentes | El código de cada componente | Registro de shadcn en este repositorio | Editando el código, que queda en tu proyecto |

Necesitas React 19, Tailwind v4 y el alias `@/` apuntando a `src`.

## 1. Preparar el proyecto

Crea `components.json` en la raíz. No uses `shadcn init`: escribe sus propios colores en tu CSS y taparían los del sistema. Si ya lo usaste, borra sus bloques `:root`, `.dark` y `@theme`.

```json
{
  "$schema": "https://ui.shadcn.com/schema.json",
  "style": "new-york",
  "rsc": false,
  "tsx": true,
  "tailwind": { "config": "", "css": "src/index.css", "baseColor": "neutral", "cssVariables": true },
  "iconLibrary": "tabler",
  "aliases": { "components": "@/components", "ui": "@/components/ui", "lib": "@/lib", "utils": "@/lib/utils", "hooks": "@/hooks" }
}
```

En Next.js, usa `"rsc": true` y `"css": "src/app/globals.css"`.

## 2. Añadir los tokens

**Con el paquete** (cuando esté publicado):

```bash
npm install @fjmarquezruiz/manteca-colora-tokens
```

```css
@import "tailwindcss";
@import "@fjmarquezruiz/manteca-colora-tokens";
```

**Sin el paquete:** copia los tokens en `src/styles/manteca-colora.css` e impórtalo después de `tailwindcss`. No se actualizan solos.

```bash
npx shadcn@latest add fjmarquezruiz/manteca-colora-ds/theme
```

```css
@import "tailwindcss";
@import "./styles/manteca-colora.css";
```

## 3. Añadir componentes

```bash
npx shadcn@latest add fjmarquezruiz/manteca-colora-ds/button
npx shadcn@latest add fjmarquezruiz/manteca-colora-ds/all   # todos
```

El nombre es el del archivo en `components/ui` (`badge` para Tag). Cada componente trae sus dependencias y los componentes que usa.

## 4. Personalizar la marca

Redefine las variables después del `@import`. Define siempre `:root` y `.dark`: un valor puesto solo en `:root` también se aplica en oscuro.

```css
:root {
  --primary: #6d28d9;
  --primary-hover: #5b21b6;
  --primary-pressed: #4c1d95;
  --primary-foreground: #ffffff;
  --primary-foreground-hover: #ffffff;
  --primary-foreground-pressed: #ffffff;
}

.dark {
  --primary: #c4b5fd;
  --primary-hover: #a78bfa;
  --primary-pressed: #8b5cf6;
  --primary-foreground: #0a0a0a;
  --primary-foreground-hover: #0a0a0a;
  --primary-foreground-pressed: #0a0a0a;
}

@theme {
  --radius-lg: 0.75rem;
  --font-sans: Inter, sans-serif; /* carga la fuente en tu proyecto */
}
```

- Cambia cada color con sus estados (`-hover`, `-pressed`, `-foreground`…). La lista está en [tokens.md](tokens.md).
- Comprueba el contraste en claro y oscuro: el sistema solo verifica sus propios colores.

## 5. Actualizar

- **Tokens:** `npm update @fjmarquezruiz/manteca-colora-tokens`.
- **Componentes:** no se actualizan solos. Mira los cambios con `npx shadcn@latest add fjmarquezruiz/manteca-colora-ds/button --diff` y aplícalos con `--overwrite`, que **borra tus cambios** en ese archivo. Haz antes un commit.
- Para fijar una versión, añade una etiqueta, rama o commit: `…/button#v1.0.0`. Las dependencias de ese componente salen siempre de `main`.

## Figma

Publica el archivo como biblioteca (Assets › Library) y actívala en tus archivos. Publicar componentes necesita un plan de pago.

## Mantenimiento

- `registry.json` (raíz) se genera con `npm run registry` al añadir, quitar o cambiar imports de un componente. GitHub comprueba que está al día.
- El paquete se genera desde `globals.css` al empaquetar; no tiene copia propia de los tokens.

### Publicar el paquete

La primera vez, crea en [npmjs.com](https://www.npmjs.com/signup) la cuenta `fjmarquezruiz` (el nombre de la cuenta da el prefijo `@fjmarquezruiz`) y activa la verificación en dos pasos. Después, desde `code/manteca-tokens`:

```bash
npm login
npm publish
```

En las siguientes, sube antes la versión (`npm version patch`, o `minor` si añades tokens) y guarda el cambio con un PR.
