# Catálogo de patrones de arquitectura

Elegir por el problema que hay, no por el que podría haber. Ordenados de menor a mayor complejidad.

## Patrones principales

### Estructura mínima / por tipo de archivo
- **Cuándo**: scripts, prototipos, proyectos de pocos archivos, herramientas internas pequeñas.
- **Cuándo no**: cuando ya hay lógica de negocio que crece o varias personas tocando lo mismo.
- **Estructura**: `src/` con módulos por responsabilidad simple (`config`, `utils`, `main`).
- **Regla**: funciones puras separadas de I/O, aunque estén en la misma carpeta.

### Pipeline (pipes and filters)
- **Cuándo**: procesamiento de datos, ETL, CLIs por lotes, transformaciones encadenadas.
- **Estructura**: `extract/`, `transform/`, `load/` (o `steps/`) + orquestador.
- **Regla**: cada paso recibe datos y devuelve datos; el I/O solo en los extremos.

### Capas (controller → service → repository)
- **Cuándo**: APIs y backends CRUD de tamaño pequeño o mediano, lógica de negocio moderada.
- **Cuándo no**: dominio muy rico con muchas integraciones (mejor hexagonal); muchas features independientes (mejor por features).
- **Estructura**: `controllers/` (o `routes/`), `services/`, `repositories/`, `models/`.
- **Regla**: controller → service → repository. Nunca el controller accede a la base de datos ni el repository conoce HTTP.

### MVC del framework
- **Cuándo**: el framework ya lo impone (Rails, Django, Laravel, ASP.NET MVC, Express con vistas).
- **Regla**: seguir la convención del framework. Si los controladores engordan, agregar una capa de servicios, no reinventar la estructura.

### Por features / vertical slices
- **Cuándo**: apps medianas o grandes con muchas funcionalidades poco relacionadas; equipos que trabajan en features distintas; frontend o backend.
- **Estructura**: `features/<feature>/` con su UI/rutas, lógica, datos y tests; `shared/` para lo realmente común.
- **Regla**: una feature no importa internos de otra; lo compartido va a `shared/` o se expone por la API pública de la feature (`index`).

### Hexagonal (puertos y adaptadores) / Clean Architecture
- **Cuándo**: lógica de negocio rica y duradera, varias integraciones externas que pueden cambiar (pagos, APIs, colas, BD), alta exigencia de testeo.
- **Cuándo no**: CRUD simple, prototipos, equipos de una persona con plazos cortos. Es el error de sobreingeniería más común.
- **Estructura**: `domain/` (entidades, reglas), `application/` (casos de uso, puertos), `infrastructure/` (adaptadores: BD, HTTP, externos), `interfaces/` o `api/` (entrada).
- **Regla**: las dependencias apuntan hacia `domain`. `domain` no importa frameworks ni infraestructura.

### Monolito modular
- **Cuándo**: backend grande con varias áreas de negocio (facturación, usuarios, inventario...), equipo que crece; paso previo sensato a servicios.
- **Estructura**: `modules/<modulo>/` cada uno con su capa interna (capas o hexagonal) y una API pública.
- **Regla**: los módulos se comunican solo por su API pública o por eventos; sin acceso a tablas de otro módulo.

### MVVM / MVI (UI con estado)
- **Cuándo**: apps móviles (Android, SwiftUI, Flutter con BLoC/Riverpod), escritorio (WPF, Avalonia), frontends con estado complejo.
- **Estructura**: `ui/` (vistas), `viewmodels/` (o `blocs/`, `stores/`), `data/` (repositorios, fuentes), `domain/` opcional.
- **Regla**: la vista solo observa estado y emite eventos; sin lógica de negocio ni llamadas de red en la vista.

### Feature-Sliced Design
- **Cuándo**: SPA grande (React, Vue, Svelte) con muchas pantallas y equipo.
- **Estructura**: `app/`, `pages/`, `widgets/`, `features/`, `entities/`, `shared/`.
- **Regla**: una capa solo importa de capas inferiores; sin imports entre slices de la misma capa.

### Librería / paquete
- **Cuándo**: código pensado para ser consumido por otros proyectos.
- **Estructura**: API pública mínima en el punto de entrada; `internal/` (o `_privado`) para el resto.
- **Regla**: nada fuera de la API pública se considera estable.

### Event-driven / CQRS
- **Cuándo**: solo con necesidad real: lecturas y escrituras muy asimétricas, auditoría completa, integraciones asíncronas.
- **Cuándo no**: casi siempre. Agrega complejidad operativa alta.

**Microservicios**: no se recomiendan como resultado de esta skill. Si el análisis apunta a separar despliegues, recomendar monolito modular y dejar la separación como decisión futura.

## Patrones tácticos (complementos)
Usar solo ante un problema concreto visto en el código:
- **Repository**: el acceso a datos está regado por el código o se quiere probar sin BD.
- **Service / caso de uso**: la lógica de negocio vive en controladores o vistas.
- **Inyección de dependencias**: el código crea sus dependencias y no se puede probar.
- **Adapter**: una API externa contamina el código con sus tipos o puede cambiar de proveedor.
- **Strategy**: `if/switch` grandes que eligen comportamiento por tipo.
- **Factory**: construcción de objetos compleja o condicional repetida.
- **Observer / eventos de dominio**: un cambio dispara efectos secundarios en varios lugares.

## Hacer cumplir los límites (opcional)
| Stack | Herramienta |
|---|---|
| JS/TS | `dependency-cruiser`, `eslint-plugin-boundaries` |
| Python | `import-linter` |
| Java/Kotlin | ArchUnit, Konsist |
| PHP | Deptrac |
| C#/.NET | NetArchTest, proyectos separados por capa |
| Go | paquetes `internal/` |
| Dart/Flutter | `custom_lint`, paquetes separados |
