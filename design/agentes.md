# Manteca Colora · Agentes

El sistema trae dos ayudas para trabajar con agentes (Claude Code, Cursor, Copilot…). Las dos dicen lo mismo que esta documentación, en corto.

| Ayuda | AGENTS.md | Skill `manteca-colora-diseno` |
| --- | --- | --- |
| Para qué | Que el agente use los componentes, las plantillas y los tokens del sistema | Reglas de layout y revisión visual antes de entregar |
| Dónde se usa | En los proyectos que instalan el sistema | Al diseñar, maquetar o revisar interfaces y componentes |
| Archivo | [AGENTS.md](../code/agents/AGENTS.md) | [SKILL.md](../.claude/skills/manteca-colora-diseno/SKILL.md) |
| Se mantiene | Se genera con `npm run agents`; no se edita a mano | Se edita a mano |

## AGENTS.md

Se añade en la raíz del proyecto que usa el sistema:

```bash
npx shadcn@latest add fjmarquezruiz/manteca-colora-ds/agents
```

Lleva las reglas, la lista de componentes y plantillas y el enlace a cada ficha. Si el proyecto ya tiene un `AGENTS.md`, no lo sobrescribas: copia lo que te interese. Claude Code lee `CLAUDE.md`: añade en él la línea `@AGENTS.md`.

## Skill

Claude Code la carga sola al trabajar en este repositorio. Para usarla en otro proyecto, copia la carpeta `.claude/skills/manteca-colora-diseno`.
