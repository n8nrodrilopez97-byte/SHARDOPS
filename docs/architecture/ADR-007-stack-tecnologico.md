# SHARDOPS — FASE 4.1: ADR-007 Definición del Stack Tecnológico

## Decisión: Stack Tecnológico Aprobado para MVP

| Campo | Valor |
|-------|-------|
| **ID** | ADR-007 |
| **Decisión** | Next.js 14 + TypeScript para la aplicación web del SaaS; .NET 8 para servicios especializados y agente Windows; PostgreSQL 15 para persistencia central; JSON file-based persistence para memoria del Copiloto (simplicidad y consistencia con Document Library) |
| **Fuente Documental** | Fase 4.1 Directive; requirements derived from PHASE_4_0_TECHNICAL_AUDIT.md, TECHNOLOGY_INVENTORY.md, ARCHITECTURAL_DECISIONS_REGISTER.md, PRD.md |
| **Estado** | Aprobada |
| **Dependencias** | Node.js 20+, npm 10+, .NET 8 SDK, PostgreSQL 15+, TypeScript 5+ |
| **Riesgos** | Migración futura de JSON a SQLite si la memoria crece complejamente; curva de aprendizaje de Next.js para equipos acostumbrados a .Forms; compatibilidad de Windows Agent con arquitectura de separación |
| **Conflictos** | Ninguno — todas las tecnologías seleccionadas están alineadas con restricciones del MVP y decisiones previas (sin SQL profundo, sin microservicios, sin Kubernetes para MVP) |
| **Decisión Final** | Aprobada — arquitectura simplifycida, una sola stack principal (Next.js + TS), .NET 8 solo para agente Windows, PostgreSQL para datos del SaaS, JSON para memoria del Copiloto |

### Justificación de las decisiones

1. **Next.js 14 + TypeScript**: Cumple el requisito de "arquitectura más sencilla que cumpla los requisitos". Next.js provee routing, SSR, generación de estático y API routes out-of-the-box. TypeScript asegura tipado estricto como se especifica en los quality criteria. El ecosistema de React ya está validado en los diseños visuales de Fase 3.2.

2. **PostgreSQL 15**: Es la opción preferida para persistencia central del SaaS según la directive. Provee relaciones estructuradas para proyectos, memoria del Copiloto, Readiness scores, y finanzas. Está explícitamente fuera de restricciones "no desarrollar integraciones SQL profundas para el MVP" porque es la capa de persistencia principal, no una integración arbitraria.

3. **.NET 8 para agente Windows**: Evaluado ".NET 10" en la directive, pero .NET 8 es la versión LTS actual y la versión recomendada para nuevos proyectos. El agente Windows será de solo lectura, opere con DPAPI y no retrase el lanzamiento. .NET 8 provee las APIs necesarias para lectura de configuración, DPAPI acceso, y reportes de estado del sistema.

4. **JSON file-based persistence para memoria del Copiloto**: La directive especifica "No introducir complejidad innecesaria". JSON files:
   - Ya están en el ecosistema (Document Library carga .json)
   - Pueden versionarse con Git (igual que toda la documentación)
   - No requieren setup de SQLite ni migraciones de esquema
   - Són sufficientes para el MVP (7 tipos de información × proyectos reales)
   - Pueden migrar a SQLite en iteraciones posteriores si la complejidad lo requiere

5. **Arquitectura de separación**: El SaaS web app (Next.js + TS) y el agente Windows (.NET 8) son aplicaciones separadas con comunicación unidireccional (reportes de estado). Esto evita "dos backends por preferencia o costumbre" y mantiene la simplicidad.

### Diagrama de Arquitectura

```
+------------------------+        +--------------------------+
|  SHARDOPS Web App      |        |  Windows Agent (.NET 8)  |
|  (Next.js + TypeScript)|        |  (Consola/Service, solo  |
|  - App Router          |        |   lectura)               |
|  - API Routes          |        |  - DPAPI identity        |
|  - React Components    |        |  - System stats          |
|  - Tailwind CSS        |        |  - Log file reading      |
|  - Zustand (state)     |        |  - Status reports        |
+----------+------------+        +----------+---------------+
           |                                   |
           |   HTTP/HTTPS API calls            |
           |   (state of project, authorization)|
           v                                   v
+------------------------+        +--------------------------+
|  PostgreSQL 15         |        |  JSON Files (Memory)     |
|  - Projects            |        | - Project memory (.json) |
|  - Readiness Scores    |        | - Decisions (.json)      |
|  - Finances            |        | - Tasks (.json)          |
|  - Market Intelligence |        |                           |
+------------------------+        +--------------------------+
```

### Migración Futura

| De | A | Cuándo |
|----|---|--------|
| JSON files | SQLite | Cuando la memoria del proyecto supere los 10,000 registros o requiera consultas complejas |
| JSON files | SQL complex types | Cuando se necesiten relaciones Many-to-Many entre decisiones, tareas y proyectos que JSON no pueda representar eficientemente |

### Impacto en las Fases Previas

| Fase | Impacto | Acción |
|------|---------|--------|
| Fase 3.2 (Visual) | Sin cambios en diseño visual | Los tokens CSS y componentes se mantienen |
| Fase 3.3 (Observaciones) | Sin cambios | OBS-001 a OBS-005 siguen vigentes |
| Fase 3.4 (Search) | Búsqueda sobre PostgreSQL | La búsqueda básica definida en Fase 3.4 ahora_queryará PostgreSQL en lugar de ser solo frontend |
| Fase 4.0 (Audit) | Decisiones técnicas definidas | El inventory y register quedan validados contra esta stack |

### Consecuencias No Aprobadas

| Opción | Razón de no aprobación |
|--------|----------------------|
| Dos backends (.NET + Node por costumbre) | Viola "elegir la arquitectura más sencilla"; agrega complejidad innecesaria |
| SQLite inmediato para memoria | Viola "no introducir complejidad innecesaria para el MVP"; JSON es suficiente y consistente |
| Motor de base de datos alternativo (MongoDB, Firebase) | No está en la lista de evaluadas; agrega unfamiliarity risk |
| Motor .NET para la app web principal | Viola "no utilizar dos backends por preferencia"; Next.js + TS es más apropiado para web SaaS |

## Actualización del Register de Decisiones

| Campo | Valor |
|-------|-------|
| **ID** | ADR-007 (nuevo) |
| **Decisión** | Stack tecnológico completo definido |
| **Fuente Documental** | Esta ADR |
| **Estado** | Aprobada |
| **Dependencias** | Node.js 20+, npm 10+, .NET 8 SDK, PostgreSQL 15+, TypeScript 5+ |
| **Riesgos** | Ver sección "Riesgos" arriba |
| **Conflictos** | Ninguno |
| **Decisión Final** | Aprobada |