# Plantilla del bloque para CLAUDE.md

Reemplaza todo lo que está entre `< >` con datos reales del proyecto. Sin reglas genéricas: cada línea debe poder verificarse mirando el código.

```markdown
<!-- patron-arquitectura:start -->
## Arquitectura: <patrón> (regla obligatoria en todo el proyecto)
Decidido el <AAAA-MM-DD>. Motivos, ejemplos y pendientes: [docs/arquitectura.md](docs/arquitectura.md).

- **Estructura**: <ruta> = <qué va ahí>; <ruta> = <qué va ahí>.
- **Dependencias**: <capa A> → <capa B> → <capa C>. Prohibido: <C importa A>, <...>.
- **Código nuevo**: <endpoint/pantalla/caso de uso> va en <ruta>, siguiendo <archivo de ejemplo real>.
- **Prohibido**: <práctica concreta que el patrón evita, p. ej. consultas SQL fuera de repositories/>.
- **Verificación**: antes de terminar una tarea, confirma que respeta estas reglas<; ejecuta `<comando del linter de límites>`>.
- Cambiar este patrón requiere una decisión explícita del usuario (skill `patron-arquitectura`). Si una tarea lo choca, avisa en lugar de romperlo.
<!-- patron-arquitectura:end -->
```

# Plantilla de docs/arquitectura.md

```markdown
# Arquitectura

## Decisión
- Patrón: <patrón> (+ <tácticos>)
- Fecha: <AAAA-MM-DD>
- Motivos: <las razones breves de la recomendación>
- Descartados: <alternativa: motivo>

## Estructura
<árbol de carpetas con una línea por carpeta>

## Reglas
<cada regla con un ejemplo real del código: archivo correcto vs. incorrecto>

## Pendientes de migración
- [ ] <módulo o ruta pendiente>
```
