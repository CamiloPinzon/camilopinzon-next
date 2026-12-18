---
name: patron-arquitectura
description: Analiza un proyecto, hace las preguntas necesarias y recomienda el patrón de arquitectura más apropiado (capas, MVC, por features, hexagonal/clean, monolito modular, MVVM, Feature-Sliced, pipeline...) con una explicación breve. Si el usuario aprueba, refactoriza el código al patrón y lo deja como regla permanente en CLAUDE.md. Úsala cuando el usuario pida elegir o sugerir un patrón de diseño o de arquitectura, ordenar o reestructurar un proyecto, o "ponerle arquitectura" a un repo. No se activa sola en tareas normales.
---

# patron-arquitectura

Criterio: **el patrón más simple que resuelve los problemas reales del proyecto.** Si la estructura actual ya sirve, recomendar mantenerla y solo fijar reglas es una salida válida. Nunca agregar capas o abstracciones "por si acaso".

El flujo tiene compuertas: **no se modifica nada antes de la Fase 4 (aprobación).**

## Fase 1: análisis (solo lectura)
Si el usuario no dio la ruta del proyecto, pregúntala. Luego revisa:
- Stack y framework (`package.json`, `pyproject.toml`, `pom.xml`, `go.mod`, `composer.json`, `pubspec.yaml`, etc.) y tipo de proyecto (API, web, móvil, CLI, librería, datos).
- Tamaño (archivos y líneas aproximadas), estructura de carpetas, puntos de entrada.
- Comandos de build, tests y lint, y si los tests existen y pasan.
- `CLAUDE.md`, `docs/`, reglas de Cursor o Copilot y cualquier decisión de arquitectura previa. Si ya hay un bloque `patron-arquitectura` en CLAUDE.md, ese es el patrón vigente: parte de él.
- Patrón implícito actual y señales de problema: archivos "dios", lógica de negocio en controladores o UI, I/O mezclado con lógica, duplicación, imports circulares, código imposible de probar, carpetas sin criterio.

Repos grandes: delega la exploración a un subagente de lectura (modelo y esfuerzo bajos, según `selector-modelo` si está instalada) y pide solo las conclusiones.

Resultado: diagnóstico de **máximo 10 viñetas**, con rutas concretas.

## Fase 2: preguntas
Pregunta **solo lo que el código no responde**, en una o dos rondas (con la herramienta de preguntas si existe, máximo 4 por ronda). Banco de preguntas:
- ¿Qué es y para quién? (si no queda claro del repo)
- Horizonte: ¿prototipo, producto estable, o algo que crecerá durante años?
- Equipo: ¿una persona o varias? ¿va a crecer?
- ¿Qué cambia más seguido: reglas de negocio, UI, integraciones externas, fuentes de datos?
- Prioridad: ¿velocidad de entrega, mantenibilidad o facilidad de probar?
- Límite del cambio: ¿reestructurar todo, de forma incremental, o solo aplicar el patrón al código nuevo? ¿Hay partes intocables o plazos?

No avances sin las respuestas. No asumas escala, equipo ni restricciones que el usuario no confirmó.

## Fase 3: recomendación
Elige **un** patrón con [references/catalogo.md](references/catalogo.md). Reglas:
- Respeta las convenciones del framework (Next.js, Django, Rails, Laravel, NestJS, Angular, Flutter...). Adapta el patrón a ellas, no luches contra el framework.
- A igual beneficio, el más simple. Proyecto pequeño o prototipo → estructura mínima.
- Patrones tácticos (Repository, Strategy, Adapter, inyección de dependencias...) solo si resuelven un problema que viste en la Fase 1.

Formato (breve):
```
Patrón recomendado: <nombre> (+ <tácticos>, si aplica)
Por qué:
- <hasta 3 razones, cada una ligada a un hallazgo o a una respuesta del usuario>
Cómo quedaría:
<árbol de carpetas objetivo, solo niveles relevantes>
Regla de dependencias: <A → B → C; nunca C → A>
Alcance: ~<n> archivos, riesgo <bajo|medio|alto>, estrategia <completa|incremental>
Descartados: <alternativa>: <motivo en una línea> (máximo 2)
```

## Fase 4: aprobación (compuerta obligatoria)
Ofrece opciones y espera un sí explícito:
1. **Aplicar completo**.
2. **Incremental**: migrar primero una parte representativa, revisarla juntos y seguir.
3. **Solo reglas**: no mover código existente, aplicar el patrón al código nuevo (fija las reglas de la Fase 6).
4. **Ajustar** la propuesta.

En la misma pregunta confirma si quiere un commit por paso. Sin aprobación, termina aquí.

## Fase 5: implementación
Antes de tocar nada:
- Si es repo git: el árbol de trabajo debe estar limpio (si no, pregunta) y se trabaja en una rama nueva `refactor/patron-<nombre>`. Si no es repo git, pregunta si inicializarlo o hacer una copia de respaldo.
- Línea base: ejecuta build, tests y lint, y anota el resultado. Si ya fallan, repórtalo y pregunta antes de seguir.
- Si no hay tests sobre la lógica que se va a mover, ofrece agregar tests de caracterización mínimos primero.

Durante:
- Lista de pasos visible; pasos pequeños: crear estructura → mover archivos (`git mv` para conservar historia) → actualizar imports → separar lógica en capas → conectar dependencias.
- **Sin cambios de comportamiento.** Nada de features, ni renombrar API pública salvo que el patrón lo exija.
- Después de cada paso: build, tests y lint. Si algo falla, se arregla antes de seguir.
- Proyecto grande o estrategia incremental: migra un módulo o feature completo, muéstralo, y deja el resto en la lista de pendientes de `docs/arquitectura.md`.

## Fase 6: dejar el patrón como regla del proyecto
1. **CLAUDE.md raíz** (lo lee Claude en todo el proyecto): agrega o reemplaza el bloque entre `<!-- patron-arquitectura:start -->` y `<!-- patron-arquitectura:end -->` con [references/plantilla-reglas.md](references/plantilla-reglas.md). Máximo ~20 líneas, concretas y verificables, con rutas reales del proyecto. No dupliques ni contradigas otras secciones del CLAUDE.md: si las hay, ajústalas.
2. **CLAUDE.md anidados** (en subcarpetas): revisa que no contradigan el patrón y corrígelos.
3. **`docs/arquitectura.md`**: decisión completa (patrón, fecha, motivos, estructura, reglas con ejemplos del propio código, pendientes de migración). El bloque de CLAUDE.md enlaza aquí.
4. **Opcional, con aprobación**: reglas de linter que hagan cumplir los límites (ver el catálogo). Las reglas que verifica una herramienta no dependen de que alguien se acuerde.

## Fase 7: informe final
- Qué cambió (archivos movidos o creados, en resumen).
- Verificación: build, tests y lint comparados con la línea base.
- Pendientes, si los hay.
- Cómo revertir: comandos exactos para el estado real (con o sin commits, rama de origen correcta). Si hay cambios sin commit, separa claramente "conservar" (commit en la rama) de "descartar", y advierte que descartar es irreversible. No ejecutes nada de esto sin que el usuario lo pida.
