# Formato del archivo del plan

Guárdalo en la ruta que devuelve `wbs.ps1 -Action path` (`<raíz>/.wbs/plan.md`). La cabecera y la sintaxis de las tareas son **fijas**.

```markdown
---
proyecto: <nombre legible>
ruta: <ruta absoluta del proyecto>
creado: <AAAA-MM-DD>
actualizado: <AAAA-MM-DD>
objetivo: <una línea: qué significa terminado>
---

# WBS: <nombre del proyecto>

## Supuestos y fuera de alcance
- <supuesto o exclusión confirmada con el usuario>

## 1. Fundamentos
- [x] 1.1 Inicializar repositorio y estructura base (hecho: 2026-11-23)
- [ ] 1.2 Configurar entorno y variables (listo: `npm start` arranca) (dep: 1.1)

## 2. Núcleo
- [ ] 2.1 Definir modelo de datos de pedidos (dep: 1.1)
- [ ] 2.2 Crear endpoint POST /orders (listo: devuelve 201 y hay test) (dep: 2.1)
- [ ] 2.3 Crear endpoint GET /orders (dep: 2.1)

## 3. Calidad y lanzamiento
- [ ] 3.1 Cubrir endpoints con tests (dep: 2.2, 2.3)
- [ ] 3.2 Desplegar a producción (dep: 3.1)

## Notas
- <decisiones, hitos o riesgos que convenga recordar entre sesiones>
```

Reglas de sintaxis (las lee el script):
- Fase: línea `## <texto>`. Solo las líneas `## ` agrupan; "Supuestos" y "Notas" no tienen tareas.
- Tarea: `- [ ] <id> <título>` o `- [x] <id> <título>`. El id es numérico con puntos (`2`, `2.3`, `2.3.1`).
- Dependencias: `(dep: 1.1, 2.3)` dentro del título. Texto entre paréntesis para el criterio de terminado, sin empezar por `dep:` ni `hecho:`.
- `(hecho: AAAA-MM-DD)` lo agrega el script al marcar; no lo escribas a mano en tareas nuevas, salvo en las que ya estaban hechas al crear el plan.
- `actualizado:` en la cabecera lo mantiene el script.
