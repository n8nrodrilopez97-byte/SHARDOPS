# SHARDOPS — Fundamentos del Diseño Visual (Fase 3.2)

## Objetivo
Documentar los fundamentos del diseño visual de alta fidelidad basándose en la obligatoriedad de: PRD y documentación aprobada de Fase 2, Arquitectura UX/UI de Fase 3.0, validación de Fase 3.0.1, wireframes funcionales aprobados de Fase 3.1 y Design System Specification existente. Este documento establece la base sobre la cual se desarrollarán los diseños visuales de alta fidelidad.

## 1. Auditoría Previa Realizada

### 1.1 Documentos Revisados para Fundamentos

#### Fase 2 Documentos (Aprobados, sin modificar):
- **PRD.md** - Product Requirements Document v1.0 (Secciones 8.7 Business Management y 15 Principio Rector)
- **COPILOT_SPECIFICATION.md** - Especificación del Copilot Fase 2 (Secciones 8, 9, 15)
- **COPILOT_MEMORY_MODEL.md** - Modelo de memoria estructurada
- **COPILOT_PERMISSION_MODEL.md** - Modelo de permisos y seguridad (3 niveles de riesgo)
- **COPILOT_USE_CASES.md** - 10 casos de uso obligatorios (especialmente Caso #9)
- **COPILOT_INTEGRATION_MAP.md** - Mapa de integración (Sección 1.H Business Management)

#### Fase 3.0 Documentos (UX Discovery)
- **UX_UI_ARCHITECTURE.md** - Principios de UX, identidad visual, navegación, onboarding, dashboard, experiencia del Copilot
- **SCREEN_INVENTORY.md** - Inventario de 10 pantallas del MVP con estados vacíos, carga y errores
- **DESIGN_SYSTEM_SPECIFICATION.md** - Fundamentos visuales y componentes conceptuales (colores, tipografía, espaciado, bordes, sombras, iconografía)
- **COPILOT_EXPERIENCE.md** - Experiencia conversacional y contextual del Copilot (9 secciones detalladas)

#### Fase 3.1 Documentos (Wireframes Aprobados)
- **WIREFRAMES_OVERVIEW.md** - Alcance, principios, inventario de pantallas, relaciones y navegación
- **USER_FLOWS.md** - Flujos principales, recorridos alternativos, interacciones con Copilot, autorizaciones
- **RESPONSIVE_BEHAVIOR.md** - Adaptación desktop, tablet y mobile para las 10 pantallas
- **PHASE_3_0_1_UX_VALIDATION.md** - Clasificación de 5 observaciones (OBS-001 a OBS-005)
- **PHASE_3_1_WIREFRAMES_REVIEW.md** - Auditoría de consistencia, cobertura, observaciones, dictamen

#### Documentos Adicionales Revisados
- **PHASE_3_0_UX_DISCOVERY_REVIEW.md** - Validación completa Fase 3.0 con dictamen final
- **PHASE_2_FINAL_GATE_REVIEW.md** - Verificación final de gate antes de UX/UI
- **docs/roadmap/LOGS.txt** - Logs de la roadmap (153,636 bytes, intacto, sin modificar)
- **AGENT_ROADMAP.md** - Revisado para contexto de decisiones de producto

### 1.2 Principales Hallazgos de la Auditoría

#### Hallazgos de Consistencia Visual
- **Identidad visual consistente** en todos los documentos Fase 2 y Fase 3: fondo oscuro, violeta eléctrico como identidad, cian/azul luminoso como acentos
- **System de diseño coherente**: DESIGN_SYSTEM_SPECIFICATION.md proporciona tokens CSS exactos que se mantienen en todos los deliverables
- **Permisos del Copiloto consistentes**: COPILOT_PERMISSION_MODEL.md respetado en todos los wireframes y user flows (Nivel 1, Nivel 2/3, riesgo crítico bloqueado)
- **No se introducen colores o estilos nuevos** en Fase 3.0/3.1 que contradigan la identidad aprobada

#### Hallazgos de Observaciones (Fase 3.0.1)
- **OBS-001 (Validador de expiración):** Afecta componentes de tiempo en interfaces de autorización. Requiere definición visual en pantallas donde hay acciones Nivel 2/3 (Dashboard, Lifecycle, Readiness, Memoria).
- **OBS-002 (Parser de contenido):** Afecta componente de búsqueda en Biblioteca Documental. Requiere definición de cómo se presentan los resultados de búsqueda visualmente.
- **OBS-003 (Contador modo emergencia):** Excluido del diseño. Documentado que no forma parte del MVP. Ningún elemento visual sugerente de un contador automático debe aparecer.
- **OBS-004 (Interfaz confirmación):** Afecta flujos donde hay modificación de datos (Dashboard, Planificación/Tareas, Memoria). Requiere diseño de confirmación inline con opciones confirmar/corregir/reaschazar.
- **OBS-005 (Validación ADR-004):** Afecta módulos de configuración y finanzas. Requiere nota de "Validar con ADR-004 antes de definir comportamiento final" en diseños, pero no define comportamiento visual específico si el ADR-004 tiene restricciones.

#### Hallazgos de Wireframes (Fase 3.1)
- **10 pantallas wireframeadas** con cobertura completa del SCREEN_INVENTORY.md
- **User flows documentados** con 10 flujos principales + 3 recorridos alternativos
- **Behavior responsive** definido para los 3 dispositivos (desktop, tablet, mobile)
- **Trazabilidad completa** de las 5 observaciones en todos los deliverables Fase 3.1

### 1.3 Matriz de Seguimiento de Observaciones (Actualizada)

| ID | Observación | Afecta Diseño Visual | Decisión en Esta Fase (3.2) | Fase de Cierre |
|---|---|---|---|---|
| **OBS-001** | Validador de expiración | Sí - componentes tiempo en autorizaciones | **Parcialmente resuelta:** Diseñar indicador placeholder de "autorización activa" en pantallas afectadas. Documentar en VISUAL_DESIGN_FOUNDATIONS.md y VISUAL_DESIGN_SYSTEM.md que este componente requiere definición visual detallada en Fase 3.2 o posterior. | Fase 3.2 (definición visual) |
| **OBS-002** | Parser de contenido | Sí - componente búsqueda en Biblioteca | **Parcialmente resuelta:** Diseñar componente de búsqueda básica con campo y resultados en lista. Documentar que resaltado avanzado de trechos es para Fase posterior. | Fase 3.2 (definición visual básica) |
| **OBS-003** | Contador modo emergencia | No - excluido del MVP | **Resuelta:** Confirmar explícitamente en todo diseño visual: "No existe contador de modo emergencia en el MVP. Las autorizaciones son por operación única y temporales." | Cerrado (sin implementar) |
| **OBS-004** | Interfaz confirmación | Sí - flujos modificación datos | **Parcialmente resuelta:** Diseñar flujo conceptual de confirmación inline con opciones [Confirmar] [Corregir] [Rechazar] en pantallas afectadas. Definir apariencia visual en VISUAL_DESIGN_SYSTEM.md. | Fase 3.2 (diseño visual de confirmación) |
| **OBS-005** | Validación ADR-004 | Sí - módulos configuración/finanzas | **Pendiente de validación técnica:** Agregar nota en diseños: "Validar con ADR-004 antes de definir comportamiento final." No definir comportamiento visual específico hasta validar ADR-004. | Futura (después validación ADR) |

## 2. Identidad Visual Aprobada (Reiteración y Aplicación)

### 2.1 Paleta de Colores Oficial (Tokens CSS Definidos)

Los tokens siguientes vienen del `DESIGN_SYSTEM_SPECIFICATION.md` y deben servirse como fuente de verdad en el diseño visual:

```css
:root {
  /* Fondos */
  --color-fondo: #0a0a0f;         /* Negro profundo - fondo principal */
  --color-grafito: #1a1a2e;       /* Grafito - fondos secundarios */
  --color-superficie: #16213e;    /* Azul noche suave - cartas/paneles */
  --color-superficie-hover: #1e2d4b; /* Hover surfaces */

  /* Identidad - Violeta */
  --color-violeta: #9b59b6;       /* Violeta principal - acciones primarias */
  --color-violeta-electrico: #a259ff; /* Violeta eléctrico - identidad principal */
  --color-violeta-oscuro: #6f42c1; /* Violeta oscuro - estados activos */

  /* Acentos - Cian y Azul */
  --color-cian: #00d4ff;          /* Cian - enlaces, highlights */
  --color-azul-luminoso: #4ecdc4; /* Azul luminoso - información/éxito */

  /* Texto */
  --color-texto: #e0e7ff;         /* Texto principal - alto contraste */
  --color-texto-secundario: #a5b1cd; /* Texto secundario/deshabilitado */
  --color-texto-comentario: #6b7a9b; /* Comentarios/auxiliar */

  /* Estados */
  --color-éxito: #47d147;         /* Verde - acciones exitosas */
  --color-advertencia: #ffd60a;   /* Amarillo - advertencias */
  --color-error: #ff4d4d;         /* Rojo - errores/críticos */
  --color-info: #4ecdc4;          /* Azul información */
}
```

### 2.2 Tipografía Oficial
- **Familia:** Inter o Roboto, sans-serif
- **Tamaños escalados (mantenir exactamente):**
  - `--font-size-xxs: 10px`
  - `--font-size-xs: 12px`
  - `--font-size-sm: 14px`
  - `--font-size-md: 16px` (cuerpo base)
  - `--font-size-lg: 18px`
  - `--font-size-xl: 20px`
  - `--font-size-xxl: 24px`
  - `--font-size-xxxl: 32px`
  - `--font-size-xxxxl: 40px`
- **Pesos:** normal(400), medium(500), bold(700)
- **Altura de línea:** tight(1.2), normal(1.5), relaxed(1.75)

### 2.3 Espaciado (Sistema 8px Oficicial)
- `--spacing-0: 0`
- `--spacing-1: 4px`
- `--spacing-2: 8px`
- `--spacing-3: 12px`
- `--spacing-4: 16px` (espacio base entre componentes)
- `--spacing-5: 20px`
- `--spacing-6: 24px`
- `--spacing-7: 32px`
- `--spacing-8: 40px`
- `--spacing-9: 48px`
- `--spacing-10: 64px`

### 2.4 Bordes y Radios Oficiales
- `--radius-none: 0`
- `--radius-sm: 4px`
- `--radius-md: 8px` (radio estándar para componentes)
- `--radius-lg: 12px` (radio para tarjetas/modales)
- `--radius-full: 9999px` (para avatares/círculos)

### 2.5 Sombras y Elevación Oficiales
- `--sombra-superficie: 0 2px 8px rgba(0,0,0,0.3)`
- `--sombra-superficie-lg: 0 4px 12px rgba(0,0,0,0.4)`
- `--sombra-acción: 0 2px 4px rgba(0,0,0,0.2)`
- `--sombra-focus: 0 0 0 3px rgba(155, 89, 198, 0.4)` (--color-violeta-electrico)

### 2.6 Iconografía Oficial
- **Conjunto:** SHARDOPS Icons (propio, línea única)
- **Estilo:** Relleno para fondos oscuros, 2px de trazo si fuera necesario en fondos claros (aunque SHARDOPS es oscuro siempre)
- **Tamaños:** 16px (inline), 20px (alongside text), 24px (botones/acciones), 32px (headers/sections)
- **Nombres de iconos estandarizados** (mismo set del DESIGN_SYSTEM_SPECIFICATION.md):
  - `icon-configuracion`, `icon-jugador`, `icon-servidor`, `icon-dinero`
  - `icon-alerta`, `icon-exito`, `icon-error`
  - `icon-copiar`, `icon-borrar`, `icon-busqueda`, `icon-fecha`
  - `icon-flecha`, `icon-descargar`, `icon-publicar`

### 2.6 Restricciones Visuales Reafirmadas
- **Ninguna estética de videojuego:** Sin neón excesivo, sin elementos que parezcan de juego
- **Sin elementos decorativos sin utilidad:** Cada elemento visual debe tener propósito funcional
- **Sin paneles anidados innecesarios:** Profundidad máxima de 2 niveles de anidamiento
- **Sin saturación visual:** Espacio en blanco intencional, grupos máximo de 3 elementos relacionados
- **Legibilidad:** Tipografía nunca menor a 12px en cuerpo, contraste WCAG AA sobre fondos oscuros
- **Sensación:** Autoridad, claridad, inteligencia, control operativo (no estética de chatbot con herramientas)

## 3. Principios Rectores del Diseño Visual

### 3.1 A partir de la Arquitectura UX/UI (Fase 3.0)
- **Mostrar qué sucede, por qué importa y qué debería hacer después:** Cada elemento de la interfaz debe tener propósito y contexto
- **El Copilot está integrado transversalmente:** No es un módulo separado, sino que está presente en toda la plataforma
- **No duplicar información entre paneles y conversación:** La información vive en un lugar y se referencia en otro
- **Evitar dashboards saturados y módulos vacíos:** Mostrar solo lo relevante en cada etapa
- **No presentar métricas sin significado o evidencia:** Mostrar incertidumbre y fuentes cuando corresponda
- **Mostrar claramente información desconocida, incompleta o desactualizada:** No fingir que se sabe lo que no se sabe
- **Diferenciar recomendaciones, tareas, decisiones y operaciones ejecutables:** El usuario debe distinguir qué es sugerencia, qué es acción pendiente, qué es decisión tomada y qué es ejecución
- **Las acciones sensibles deben comunicar sus riesgos y requisitos de autorización:** Antes de ejecutar algo crítico

### 3.2 A partir de la Validación Fase 3.0.1
- **Trazabilidad de observaciones:** Las 5 observaciones deben mantener visibilidad en el diseño visual (aunque sean "pending" o "excluidas")
- **No nuevas funcionalidades:** Sólo documentar lo ya aprobado en el alcance del MVP
- **Wireframes como base:** Los diseños visuales deben ser conversiones directas de los wireframes funcionales aprobados sin rehacer la arquitectura

### 3.3 A partir de los Wireframes Fase 3.1
- **Funcional sobre estético:** Comprensión prioritaria sobre apariencia visual
- **Coherencia con Fase 3.0:** Todos los diseños deben alinearse con UX_UI_ARCHITECTURE.md
- **Trazabilidad de observaciones:** Las 5 observaciones deben estar documentadas en cada diseño afectado
- **Respetar Permission Model:** El comportamiento visual del Copilot debe respetar COPILOT_PERMISSION_MODEL.md en todos los diseños
- **Wireframes de baja fidelidad a alta fidelidad:** Los wireframes deben servir como estructura base, no rediseñarse desde cero

## 4. Estructura de los Ejemplos Visuales

### 4.1 Enfoque en Pantallas Prioritarias (Orden)
1. **Onboarding** - Primer ingreso, creación de proyecto, identidad del servidor
2. **Dashboard Principal** - Estado general, recomendaciones del Copilot, acciones rápidas
3. **Copiloto SHARDOPS** - Panel conversacional visual, recomendaciones con formato consistente
4. **Gestión del Proyecto** - Lifecycle, Readiness, planificación y tareas
5. **Planificación y Tareas** - Lista de tareas, roadmap, conexión decisiones
6. **Documentación** - Biblioteca documental con búsqueda y filtrado
7. **Finanzas** - Business Management, presupuesto, proyecciones, punto equilibrio
8. **Investigación de Mercado** - Market Intelligence, hallazgos, competidores, oportunidades
9. **Gestión básica de comunidad e inteligencia técnica** - Según inventario aprobado

### 4.2 Estructura por Pantalla en el Diseño Visual
Para cada pantalla, el diseño visual debe documentar:
1. **Estructura de layout** (posiciones de los componentes)
2. **Tipografía y colores** aplicados (tokens CSS exactos)
3. **Componentes visuales** (botones, tarjetas, formularios, tablas, modales)
4. **Estados de interacción** (normal, hover, focus, activo, disabled, loading, error, vacío)
5. **Estados vacíos y de carga** específicos de cada pantalla
6. **Errores comunes** y mensajes asociados
7. **Comportamiento responsive** (desktop, tablet, mobile)
8. **Integración con Copilot** (cómo se presenta visualmente en esa pantalla)
9. **Referencia a observaciones pendientes** y cómo se tratan visualmente

## 5. Documentos Previos que Soportan el Diseño Visual

Para garantizar consistencia, el diseño visual debe respetar y hacer referencia a:

1. **PRD.md** - Para contextos de negocio y financieros (no modificar)
2. **COPILOT_PERMISSION_MODEL.md** - Para autorizaciones y restricciones visuales (no modificar)
3. **DESIGN_SYSTEM_SPECIFICATION.md** - Para tokens CSS, tipografía, espaciado (no modificar)
4. **UX_UI_ARCHITECTURE.md** - Para principios de interacción y navegación (no modificar)
5. **SCREEN_INVENTORY.md** - Para cobertura de pantallas (no modificar)
6. **Wireframes Fase 3.1** - Para estructura funcional a convertir en visual (no modificar)
7. **User Flows Fase 3.1** - Para comportamiento y interacciones (no modificar)
8. **PHASE_3_0_1_UX_VALIDATION.md** - Para trazabilidad de observaciones (consultar, no modificar)

## 6. Restricciones para el Diseño Visual

### 5.1 Restricciones Obligatorias
- **No modificar PRD ni documentos de Fase 2:** Los documentos normativos permanecen intactos
- **No modificar ADRs:** Las decisiones arquitectónicas permanecen intactas
- **No modificar arquitectura técnica:** Los componentes de backend/sistema permanecen sin cambios
- **No implementar frontend ni backend:** Esta fase es documentación y diseño visual only
- **No instalar dependencias:** No se añaden nuevas librerías o herramientas al proyecto
- **No crear componentes de producción:** Los diseños son especificación, no implementación
- **No modificar datos ni configuraciones:** Los datos de ejemplo deben ser representativos pero no reales
- **No realizar commits ni cambios en Git:** Documentación only, sin alteraciones de repo
- **No eliminar ni sobrescribir documentación anterior:** Todo documento previo permanece como fuente de verdad

### 5.2 Restricciones de Decisión
- **Si se necesita modificar una decisión aprobada:** Justificar el motivo y documentar la propuesta sin aplicarla unilateralmente
- **Si hay conflicto entre observaciones y decisiones visuales:** Documentar el conflicto y proponer resolución (no decidir unilateralmente)
- **Si una observación invalida una decisión visual:** Documentar el conflicto y proponer resolución para Fase 3.2 o subsiguiente

## 7. Dictamen de la Auditoría

**Dictamen: AUDITORÍA PREVIA COMPLETADA - LISTO PARA DISEÑO VISUAL**

Los fundamentos del diseño visual de SHARDOPS Fase 3.2 están establecidos sobre una base de:

1. **Consistencia documentada:** Todos los documentos de Fase 2 y Fase 3 son coherentes visual y funcionalmente
2. **Trazabilidad de observaciones:** Las 5 observaciones de Fase 3.0.1 están mapeadas y sus impactos visuales identificados
3. **Identidad visual preservada:** La paleta de colores, tipografía y espaciado definidos en DESIGN_SYSTEM_SPECIFICATION.md son la fuente de verdad
4. **Wireframes como base:** Los 10 wireframes aprobados en Fase 3.1 son la estructura de conversión a visual
5. **No contradicciones detectadas:** No hay elementos en la documentación que sugieran diseños que contradigan el Permission Model o la identidad aprobada
6. **Responsive behavior definido:** El comportamiento en desktop, tablet y mobile ya está especificado en RESPONSIVE_BEHAVIOR.md

**Condiciones para proceder al diseño visual de alta fidelidad:**
- Las 5 observaciones mantienen su trazabilidad en la documentación visual
- Los componentes visuales pending (OBS-001, OBS-002, OBS-004) se documentan con estado "pending visual definition"
- La validación ADR-005 (OBS-005) se documenta con estado "pending technical validation"
- El diseño visual mantiene consistencia con los tokens CSS ya definidos

**Dictamen:** LA AUDITORÍA PREVIA ESTÁ APROBADA. El diseño visual de alta fidelidad puede proceder con los fundamentos documentados en este documento.

**Fecha:** 2026-12-17  
**Auditoría realizada por:** Sistema de validación SHARDOPS Fase 3.2  
**Siguiente paso:** Crear VISUAL_DESIGN_SYSTEM.md y proceder al HIGH_FIDELITY_SCREENS.md