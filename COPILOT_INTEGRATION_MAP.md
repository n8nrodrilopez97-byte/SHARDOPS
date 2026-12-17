# SHARDOPS — Mapa de Integración del Copilot

## Objetivo
Especificar cómo SHARDOPS Copilot se relaciona y comparte contexto con los componentes de la plataforma, asegurando una experiencia coherente y que las recomendaciones puedan convertirse en tareas sin perder justificación ni relación con el diagnóstico original.

---

## 1. Componentes de la Plataforma y Relación del Copilot

### A. Dashboard
- **Contexto compartido:** El Copilot conoce la sección actual desde la que el usuario interactúa.
- **Recomendaciones contextualizadas:** Al estar en el Dashboard, las recomendaciones están centradas en el estado global del proyecto.
- **Integración:** El Copilot puede aparecer como panel lateral o widget dentro del Dashboard, ofriendo acceso rápido a acciones comunes sin que el usuario tenga que navegar.
- **Resultado:** El usuario ve recomendaciones del Copilot sin abandonar la vista de Dashboard.

### B. Perfil del Proyecto
- **Contexto compartido:** El Copilot conoce la identidad del proyecto (nombre, versión, proveedor, etapa, objetivos).
- **Recomendaciones contextualizadas:** Todas las recomendaciones están ancladas al perfil del proyecto específico.
- **Integración:** El Copilot consulta y actualiza el perfil del proyecto al crear nuevas memorias, decisiones o tareas.
- **Resultado:** La memoria del proyecto (`COPILOT_MEMORY_MODEL.md`) se mantiene coherente y el Copilot no "olvida" el contexto entre sesiones.

### C. Lifecycle (Ciclo de Vida)
- **Contexto compartido:** El Copilot conoce en qué etapa del SHARDOPS Lifecycle se encuentra el proyecto (Ideación, Validación, Planificación, Desarrollo, Preparación y Lanzamiento, Operación y Crecimiento).
- **Recomendaciones contextualizadas:** Las acciones y prioridades están alineadas con la etapa actual.
- **Integración:** Al avanzar de etapa, el Copilot actualiza el contexto y ajusta sus recomendaciones (p. ej., en Validación pasará de investigación de mercado a evaluación de viabilidad).
- **Resultado:** El proyecto avanza de manera estructurada y el Copilot no ofrece recomendaciones de una etapa en una proyecto que aún está en otra etapa.

### D. Readiness Score
- **Contexto compartido:** El Copilot conoce la puntuación de preparación actual y las evaluaciones por área.
- **Recomendaciones contextualizadas:** Las recomendaciones priorizan cerrar brechas en las áreas con menor puntuación.
- **Integración:** Las recomendaciones del Copilot pueden incluir acciones específicas para mejorar áreas concretas del Readiness Score.
- **Resultado:** El proyecto tiene un mapa claro de en qué áreas invertir primero para avanzar al siguiente nivel.

### E. Planificación
- **Contexto compartido:** El Copilot conoce el plan de desarrollo actual, prioridades, tareas y fechas objetivo.
- **Recomendaciones contextualizadas:** Las nuevas recomendaciones se integran al plan existente sin crear conflictos.
- **Integración:** El Copilot puede generar tareas que se añaden al plan de planificación, o proponer re-priorizaciones si las circunstancias cambian.
- **Resultado:** El plan de desarrollo se mantiene vivo y actualizado, no se convierte en un documento estático.

### F. Tareas
- **Contexto compartido:** El Copilot ve el listado de tareas existentes, su estado y relaciones.
- **Recomendaciones contextualizadas:** Las recomendaciones del Copilot pueden convertirse directamente en tareas, heredando el contexto y justificación.
- **Integración:** Cuando el Copilot sugiere una acción, el usuario puede convertirla en tarea con un clic; la tarea hereda el título, descripción, prioridad y relaciones del diagnóstico original.
- **Resultado:** No hay pérdida de contexto al pasar de recomendación a tarea; la cadena de razonamiento se conserva.

### G. Market Intelligence
- **Contexto compartido:** El Copilot conoce los hallazgos de investigación de mercado, competidores, tendencias y oportunidades.
- **Recomendaciones contextualizadas:** Las recomendaciones de producto, diferenciación o posicionamiento están basadas en evidencia de mercado.
- **Integración:** El Copilot puede referenciar estudios de Market Intelligence al justificar recomendaciones de producto o estrategia.
- **Resultado:** Las decisiones estratégicas están respaldadas por investigación de mercado, no por intuición sola.

### H. Business Management
- **Contexto compartido:** El Copilot conoce la situación financiera actual (costos, ingresos, proyecciones, Readiness Score área finanzas).
- **Recomendaciones contextualizadas:** Las recomendaciones relacionadas con finanzas están basadas en los supuestos y datos actuales.
- **Integración:** Las recomendaciones financieras del Copilot cruzan información de Business Management con las necesidades del proyecto. Cuando una recomendación financiera dependa de información de Market Intelligence, el Copilot debe cruzar ambas fuentes o advertir explícitamente que el análisis está incompleto si no puede realizarse el cruce.
- **Resultado:** Las decisiones financieras son consistentes con la situación real del proyecto y no contradicen datos registrados.

### I. Document Library
- **Contexto compartido:** El Copilot conoce los archivos cargados, su clasificación y relaciones con tareas o problemas.
- **Recomendaciones contextualizadas:** El Copilot puede citar documentos específicos al hacer recomendaciones, o sugerir cargar nuevos documentos si falta información.
- **Integración:** Los archivos cargados son fuentes de información para el Copilot, pero **no** son instrucciones ejecutables. El Copilot puede recomendar acciones basándose en el contenido, pero la ejecución sigue el flujo de autorizaciones.
- **Resultado:** La documentación enriquece las recomendaciones del Copilot sin riesgos de ejecución automática.

### J. Futuras Integraciones Técnicas
- **Contexto compartido:** Placeholder para futuras conexiones (agentes locales, APIs, SQL, automatizaciones).
- **Recomendaciones contextualizadas:** Por definir en esta fase, pero el modelo está diseñado para integrarse sin crear cuellos de botella.
- **Integración:** El mapa de integración actual contempla cómo añadir nuevas conexiones sin romper la arquitectura actual, separando responsabilidades para evitar un agente monolítico.
- **Resultado:** El diseño es escalable y preparado para crecer sin reescribir la base.

---

## 2. Flujo de Recomendación a Tarea

Este es el corazón de la integración. Cuando el Copilot formula una recomendación, el usuario debe poder convertirla en una tarea conservando:

1. **Título:** El título de la recomendación.
2. **Descripción:** El cuerpo de la recomendación, incluyendo justificación y evidencia.
3. **Prioridad:** El nivel de prioridad sugerido (alta, media, baja) o el derivado del Readiness Score.
4. **Relaciones:** Vinculación con decisiones, otras tareas, información de memoria (`relacion_tareas`, `relacion_decisiones`).
5. **Contexto diagnóstico:** Referencia al diagnóstico o análisis original que originó la recomendación.
6. **Fecha de creación:** Cuándo se creó la tarea (automático).
7. **Responsable:** Por defecto el fundador, pero configurable.

### Ejemplo de conversión:

**Recomendación del Copilot:**
> "Sugiero ajustar la tasa de experiencia x1.5 para frenar la progresión muy rápida de jugadores. Análisis: los players alcanzan nivel 100 en 3 días, el estándar para esta versión es 7-10 días. Riesgo: si no ajustamos, la retención a largo plazo puede verse afectada."

**Conversión a Tarea:**
- **Título:** "Ajustar tasa de experiencia"
- **Descripción:** "Sugerencia del Copilot: ajustar la tasa de experiencia x1.5 para frenar la progresión muy rápida de jugadores. Justificación: los players alcanzan nivel 100 en 3 días, el estándar para esta versión es 7-10 días. Riesgo: si no ajustamos, la retención a largo plazo puede verse afectado."
- **Prioridad:** Alta
- **Relacion_tareas:** [Ninguna previa]
- **Relacion_decisiones:** [ID de decisión original si aplica]
- **Contexto diagnóstico:** "Análisis de progresión de jugadores, comparación con estándar de versión, evaluación de retención."
- **Fecha:** Fecha automática.
- **Responsable:** Fundador (configurable).

---

## 3. Arquitectura de Integración Conceptual

```
+----------------------+       +----------------------+
|  Dashboard / UI      |       |  Motor de Conversación|
|  (Usuario interactúa)|       |  (Copilot Thinking)  |
+----------+-----------+       +----------+-----------+
           |                             |
           |  Contexto de Proyecto       |
           |  (memoria, perfil, stage)   |
           |                             |
           v                             v
+----------------------+       +----------------------+
|  Memory & Permissions|       |  Knowledge Sources   |
|  (COPILOT_MEMORY)    |       |  (MU Online, Market, |
|  & Permissions Model) |       |   Business, Docs)    |
+----------+-----------+       +----------+-----------+
           |                             |
           |  Integración con Componentes|
           +-----------------------------+
```

**Principios clave:**
- **Motor de conversación:** Lógico, sin estado propio persistente (usa la memoria del proyecto).
- **Memoria del proyecto:** Estado global, persiste entre sesiones.
- **Fuentes de conocimiento:** Lecturas autorizadas, no escritura directa.
- **Sistema de permisos:** Filtro entre qué puede hacer el Copilot en cada momento.

**Separación de responsabilidades:**
- El Copilot **no** gestiona la base de datos directamente.
- El Copilot **no** ejecuta archivos o scripts automáticamente.
- El Copilot **no** toma decisiones definitivas por el fundador.
- El Copilot **sí** recomienda, analiza, identifica riesgos y genera tareas con contexto completo.

---

## 4. Integración por Niveles de Permiso

### Nivel 1: Riesgo Bajo
- El Copilot puede leer cualquier componente y generar recomendaciones que el usuario puede convertir en tareas al instante.
- No se requiere flujo de aprobación previo.
- El registro es automático.

### Nivel 2: Riesgo Medio / Alto
- El Copilot genera recomendaciones, pero para convertirlas en tareas o ejecutar acciones es necesario el flujo de autorización.
- La tarea creada tendrá un campo `autorizacion_id` que referencia la aprobación registrada.
- El usuario debe aprobar en la interfaz antes de que la tarea sea "activa".

### Nivel 3: Riesgo Crítico
- El Copilot **no** puede generar tareas que ejecuten operaciones críticas.
- Puede recomendar y documentar, pero la creación de tareas de riesgo crítico está bloqueada o requiere flujos de MFA y aprobación escrita.
- El mapa de integración contempla esta restricción y bloquea la creación de ciertas tareas hasta que el proceso de aprobación superior se complete.

---

## 5. Entregables (Fase 2)

Los archivos de especificación de la Fase 2 ya están en el repositorio:
1. `COPILOT_SPECIFICATION.md` - Especificación general del Copilot.
2. `COPILOT_MEMORY_MODEL.md` - Modelo de memoria estructurada.
3. `COPILOT_PERMISSION_MODEL.md` - Modelo de permisos y seguridad.
4. `COPILOT_USE_CASES.md` - Casos de uso obligatorios con flujos completos.
5. `COPILOT_INTEGRATION_MAP.md` - Este mapa de integración con todos los componentes de la plataforma.

**Estos documentos cumplen la regla de "no duplicar, actualizar de forma controlada":** están diseñados para integrarse entre sí, referenciándose mutuamente y construyendo la especificación completa del Copilot sin redundancia innecesaria.

---

## 6. Restricciones

- No implementar todavía el agente que ejecute estas integraciones.
- No modificar la base de datos ni funcionalidades existentes.
- No elegir todavía el proveedor de modelos de IA.
- No diseñar integraciones técnicas profundas fuera del MVP.
- Mantener todas las decisiones aprobadas en el PRD.
- Los archivos cargados son fuentes de información, no instrucciones ejecutables.
- El modelo debe ser escalable para futuras integraciones sin reescribir la base.