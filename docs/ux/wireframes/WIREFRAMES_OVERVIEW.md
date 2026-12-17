# SHARDOPS — Wireframes Funcionales del MVP (Fase 3.1)

## Objetivo
Desarrollar los wireframes funcionales de SHARDOPS a partir de la arquitectura UX/UI aprobada en Fase 3.0 y de las validaciones de Fase 3.0.1. Transformar la arquitectura de experiencia en estructuras concretas de pantallas, navegación, jerarquías, distribución de información e interacciones. No implementar código ni desarrollar componentes.

## 1. Alcance

### 1.1 Pantallas a Documentar (10 del Inventario MVP)
Basado en `docs/ux/SCREEN_INVENTORY.md`, los siguientes módulos deben tener wireframes funcionales:

1. **Dashboard** - Vista general del estado del proyecto
2. **Lifecycle** - Etapas del ciclo de vida del servidor
3. **Readiness** - Evaluación de preparación del proyecto
4. **Planificación y Tareas** - Gestión de trabajo y roadmap
5. **Biblioteca Documental** - Cargar y consultar documentos
6. **Gestión de Incidencias** - Reportar y resolver problemas
7. **Market Intelligence** - Investigación de mercado y competencia
8. **Business Management y Finanzas** - Presupuesto y proyecciones
9. **Memoria y Decisiones del Proyecto** - Historial de decisiones
10. **Configuración e Integraciones** - Ajustes técnicos y conexiones

### 1.2 Principios Rectores de los Wireframes
- **Funcional sobre estético:** Comprensión prioritaria sobre apariencia visual
- **Coherencia con Fase 3.0:** Todos los diseños deben alinearse con UX_UI_ARCHITECTURE.md
- **Trazabilidad de observaciones:** Las 5 observaciones de Fase 3.0.1 deben estar documentadas en cada wireframe afectado
- **Respetar Permission Model:** El comportamiento del Copilot debe respetar COPILOT_PERMISSION_MODEL.md en todos los wireframes
- **No nuevas funcionalidades:** Sólo documentar lo ya aprobado en el alcance del MVP
- **Wireframes de baja fidelidad:** Diagramas de bloques, esquemas ASCII, Mermaid, tablas, flujos

## 2. Inventario de Pantallas y Relaciones

### 2.1 Estructura de Navegación en Wireframes
```mermaid
graph TD
    H[Dashboard] -->|Seleccionar| L[Lifecycle]
    H -->|Ver Readiness| R[Readiness]
    H -->|Ver Tareas| T[Planificación y Tareas]
    H -->|Abrir Biblioteca| D[Biblioteca Documental]
    H -->|Ver Incidencias| I[Gestión de Incidencias]
    H -->|Ver Finanzas| F[Business Management]
    H -->|Ver Memoria| M[Memoria y Decisiones]
    H -->|Configurar| C[Configuración e Integraciones]
    
    L -->|Volver| H
    R -->|Volver| H
    T -->|Volver| H
    D -->|Volver| H
    I -->|Volver| H
    F -->|Volver| H
    M -->|Volver| H
    C -->|Volver| H
    
    O[Onboarding] -->|Finalizar| H
    H -->|Retornar después| O
```

### 2.2 Jerarquía de Acceso
- **Siempre accesible:** Dashboard, Copilot (comando `/`)
- **Por etapa del Lifecycle:** Módulos relevantes según etapa actual
- **Profundo (navegación secundaria):** Detalles de cada módulo

## 3. Condición Obligatoria: Trazabilidad de las 5 Observaciones de Fase 3.0.1

Para cada wireframe, debe documentarse el estado de las 5 observaciones:

| ID | Observación | Pantallas Afectadas | Tratamiento en Wireframe | Estado Resolución | Fase Cierre |
|---|---|---|---|---|---|
| OBS-001 | Validador de expiración | Dashboard, Lifecycle, Readiness, Memoria | Indicador placeholder de "autorización activa" | Pendiente | Fase 3.2 |
| OBS-002 | Parser de contenido | Biblioteca Documental | Campo de búsqueda básico, lista sin resaltado | Pendiente | Fase 3.2 |
| OBS-003 | Contador modo emergencia | Ninguna (excluido) | Nota: "No implementado en MVP" | Excluido | Definido |
| OBS-004 | Interfaz confirmación | Dashboard, Planificación/Tareas, Memoria | Flujo conceptual confirmar/corregir/reaschazar | Pendiente | Fase 3.2 |
| OBS-005 | Validación ADR-004 | Configuración e Integraciones, Business Management | Nota: "Validar con ADR-004 antes de definir comportamiento" | Pendiente | Fase 3.2 |

## 4. Formato de Representación
- Diagramas de bloques para estructura de pantalla
- Esquemas ASCII para distribución de elementos
- Diagramos Mermaid para navegación y flujos
- Tablas de distribución y comportamiento
- Priorizar comprensión funcional sobre estética

No crear imágenes decorativas ni diseños visuales finales.

## 5. Entregables Generados

Este directorio contendrá:

1. `WIREFRAMES_OVERVIEW.md` - Este documento (alcance, principios, inventario, observaciones)
2. Un documento de wireframe por pantalla o conjunto de pantallas relacionadas
3. `USER_FLOWS.md` - Flujos principales, recorridos alternativos, interacciones con Copilot, autorizaciones
4. `RESPONSIVE_BEHAVIOR.md` - Adaptación desktop, tablet, mobile
5. `OBSERVATIONS_TRACEABILITY.md` - Las cinco observaciones, pantallas afectadas, tratamiento, estado de resolución, fase prevista de cierre
6. `PHASE_3_1_WIREFRAMES_REVIEW.md` - Auditoría de consistencia, cobertura del inventario, contradicciones detectadas, riesgos y decisiones pendientes, dictamen final

## 6. Restricciones (reiteradas)
- No modificar PRD ni documentos de Fase 2
- No modificar ADRs
- No modificar arquitectura técnica
- No implementar frontend ni backend
- No instalar dependencias
- No crear componentes de producción
- No modificar configuraciones operativas
- No modificar ni sobrescribir documentación histórica
- No realizar commits ni cambios en Git

## 7. Checklist de Calidad (pre-liminar)
Antes de avanazar, comprobar:
- [ ] Todas las 10 pantallas del inventario están representadas
- [ ] Los flujos principales tienen principio y fin
- [ ] Onboarding, dashboard y Copiloto son coherentes entre sí
- [ ] Los permisos del Copiloto respetan el modelo aprobado
- [ ] Las recomendaciones pueden relacionarse con tareas y seguimiento
- [ ] Los estados vacíos, errores y confirmaciones están contemplados
- [ ] Las cinco observaciones mantienen trazabilidad
- [ ] No se agregaron funcionalidades fuera del MVP
- [ ] Los wireframes pueden servir como base directa para la siguiente fase

---
**Fecha inicio:** 2026-12-17
**Fase:** 3.1
**Dictamen inicial:** PROCESO INICIADO - Estructura definida, documentación por crear