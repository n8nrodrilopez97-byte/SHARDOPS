# SHARDOPS — Wireframe Funcional: Dashboard

## 1. Objetivo Principal
Comunicar claramente el estado general del proyecto, la etapa de desarrollo, preparación y riesgos, prioridades y tareas pendientes, actividad reciente, recomendaciones del Copiloto y decisiones importantes próximas. Evitar saturación de tarjetas, indicadores decorativos y módulos sin información útil.

## 2. Usuario y Contexto de Uso
- **Quién:** Administrador de servidor MU Online
- **Cuándo:** Ingreso a la plataforma, consulta rápida del estado, toma de decisiones
- **Contexto:** Puede ingresar después del onboarding o desde cualquier pantalla del proyecto

## 3. Estructura General

```
+===================================================================+
|  SHARDOPS HEADER                                                    |
|  [Selector Proyecto] [Notificaciones] [Copilot /]                 |
+-------------------------------------------------------------------+
|  [1] ESTADO GENERAL DEL PROYECTO                                  |
|  +------------------------------------------------------------+ |
|  |  ETAPA ACTUAL: Validación  |  🟡 30% completo                | |
|  |  Duración estimada: 2-4 sem                            | |
|  +------------------------------------------------------------+ |
|  Readiness: 72/100 ████████░░░░░░░░                               |
|  Riesgo principal: Economía desbalanceada                       |
+-------------------------------------------------------------------+
|  [2] PRIORIDADES Y TAREAS PENDIENTES                             |
|  +--------------------------+--------------------------------+ |
|  |  Tareas: 3 pendientes    |  1. Ajustar rates de economía    | |
|  |  - Crear tarea           |  2. Revisar configuración        | |
|  |  - Prioridad Alta        |  3. Definir modelo monetización  | |
|  +--------------------------+--------------------------------+ |
|  [Ver todas las tareas]                                      |
+-------------------------------------------------------------------+
|  [3] ACTIVIDAD RECIENTE                                         |
|  +----------------------+--------------------------------+ |
|  |  Última acción:      |  Configuración guardada          | |
|  |  hace 15 min         |  por: Admin                      | |
|  +----------------------+--------------------------------+ |
|  |  Última decisión:    |  Definir objetivos             | |
|  |  hace 2 días         |  aprobado por: Fundador          | |
|  +----------------------+--------------------------------+ |
+-------------------------------------------------------------------+
|  [4] RECOMENDACIONES DEL COPILOTO                               |
|  +--------------------+--------------------------------+ |
|  |  💡 Sugerencia principal:                              | |
|  |  Ajustar tasa de drop x1.5                         | |
|  |  Según análisis de configuración actual              | |
|  |  [Convertir en tarea] [Descartar]                    | |
|  +--------------------+--------------------------------+ |
|  |  💡 Sugerencia secundaria:                           | |
|  |  Verificar hitos de la etapa                         | |
|  |  Según tendencia de jugadores pasadas 2 semanas      | |
|  |  [Más información]                                  | |
+-------------------------------------------------------------------+
|  [5] PRÓXIMAS DECISIONES IMPORTANTES                          |
|  +--------------------+--------------------------------+ |
|  |  Hito próximo: Avanzar a Planificación                | |
|  |  Condición: 3/3 tareas de validación completadas      | |
|  |  [Analizar si avanzar]                              | |
|  +--------------------+--------------------------------+ |
+===================================================================+
```

## 4. Distribución de Secciones y Elementos

### 4.1 Header (Siempre visible)
- **Selector Proyecto:** Nombre del proyecto actual, badge de etapa
- **Notificaciones:** Ícono de badge con contador (0-99+)
- **Copilot:** Acceso comando `/` o icono lateral

### 4.2 Estado General del Proyecto (Sección principal)
- **Etapa actual:** Etiqueta grande con nombre de etapa (ej. "Validación") + barra de progreso porcentaje
- **Readiness:** Puntuación 0-100 con barra visual + indicador de tendencia (▲/▼/→)
- **Riesgo principal:** Etiqueta corta con el riesgo más significativo identificado

### 4.3 Prioridades y Tareas Pendientes
- **Contador de tareas:** "Tareas: N pendientes" (número pequeño)
- **Lista de hasta 3 tareas principales** con título y prioridad (Alta/Mediana/Baja)
- **Botón "Ver todas las tareas"** para navegar al módulo de Planificación

### 4.4 Actividad Reciente
- **Última acción:** Formato "hace X min/día" + descripción breve + quién
- **Última decisión:** Formato similar, vinculada a decisión en memoria

### 4.5 Recomendaciones del Copiloto
- **Sugerencia principal:** Destacada, con título corto, descripción breve, nivel de confianza ( Alto/Medio/Bajo indicador pequeño), acción "Convertir en tarea" o "Descartar"
- **Sugerencia secundaria:** Menos prominente, con acción "Más información"

### 4.6 Próximas Decisiones Importantes
- **Hito próximo:** Título descriptivo + condición para avanzar
- **Botón "Analizar si avanzar"** que consulta al Copilot y muestra resultado

## 5. Jerarquía Visual y Prioridades

1. **Nivel 1 (máximo énfasis):** Estado actual + Readiness (tarjeta superior destacada)
2. **Nivel 2 (énfasis alto):** Prioridades y tareas pendientes (segunda fila)
3. **Nivel 3 (énfasis medio):** Actividad reciente (tercera fila)
4. **Nivel 4 (énfasis medio-bajo):** Recomendaciones del Copiloto (cuarta fila)
5. **Nivel 5 (mínimo énfasis):** Próximas decisiones (quinta fila)

**Relación de tamaño de fuentes:**
- Etapa actual: 24px--font-weight-bold
- Readiness: 18px--color-violeta
- Título de tareas: 16px--color-texto
- Texto secundario: 14px--color-texto-secundario

## 6. Información que Debe Mostrarse

### Siempre visible:
- Etapa actual del proyecto + porcentaje completitud
- Puntuación Readiness 0-100
- Número de tareas pendientes (con contador)
- Riesgo principal identificado

### Contextual (según etapa):
- Hitos próximos
- Próximos pasos naturales

### Del Copilot:
- 1-2 recomendaciones principales con acción convertible a tarea
- Hallazgos relevantes del análisis contextual

## 7. Acciones Disponibles

| Acción | Descripción | Destino |
|--------|-------------|---------|
| Ver todas las tareas | Abre lista completa de tareas | Módulo Planificación y Tareas |
| Convertir recomendación en tarea | Guarda recomendación como tarea con contexto | Módulo Planificación (pre-creada) |
| Más información | Expande detalle de recomendación secundaria | Panel lateral Copilot o modal |
| Analizar si avanzar | Consulta al Copilot sobre condiciones de hito | Modal con resultado Copilot |
| Cambiar etapa | Abre selector de etapas | Modal Lifecycle |
| Ver notificaciones | Abre panel de notificaciones | Panel lateral |
| Abrir Copilot | Enfoca panel conversacional | Panel lateral Copilot |

## 8. Navegación de Entrada y Salida

### Entrada a Dashboard:
- Desde Onboarding (después de crear proyecto)
- Desde cualquier módulo (siempre visible en header)
- Del Copilot (consulta "¿Cómo estoy?")

### Salida de Dashboard:
- A cualquier módulo secundario (Lifecycle, Readiness, etc.)
- A Planificación y Tareas (ver todas las tareas)
- A Configuración e Integraciones (ajustes)
- Volver al Onboarding (reinicio)

## 9. Comportamientos e Interacciones

### 9.1 Interacción con Recomendaciones del Copilot
```
Usuario ve: "Ajustar tasa de drop x1.5 - Según análisis de configuración actual"
                        ↓
Usuario hace clic en: [Convertir en tarea]
                        ↓
Copilot crea tarea prellena: 
  Título: "Ajustar tasa de drop x1.5"
  Descripción: "Según análisis de configuración actual (2026-12-17)"
  Prioridad: Alta (heredada de recomendación)
  Proyecto: [proyecto actual]
                        ↓
Usuario puede editar antes de crear: título, prioridad, responsable
                        ↓
Si confirma: Tarea creada en módulo Planificación
Si cancela: Nada cambia, retorna a dashboard
```

### 9.2 Interacción con Hito Próximo
```
Usuario ve: "Hito próximo: Avanzar a Planificación - Condición: 3/3 tareas de validación completadas"
                        ↓
Usuario hace clic en: [Analizar si avanzar]
                        ↓
Copilot verifica: cuenta tareas de validación completadas
                        ↓
Resultado mostrado: "Puedes avanzar" / "Aún te faltan 2 tareas" / "No puedes aún"
                        ↓
Si puede avanzar: Navegación a selector de etapa o acción directa
Si no puede: Explicación de qué falta + sugerencia de completar
```

### 9.3 Estados de Carga
- **Skeleton:** Esqueleto con indicador "cargando configuración del proyecto" (2-5s)
- **Progress bar:** Para operaciones > 2s (cargar datos, verificar estado)

### 9.4 Estados Vacíos
- **Proyecto recién creado:** Dashboard minimizado con indicadores "sin datos"
  - "Etapa: aún no definida. Completa el onboarding para ver más."
  - "Readiness: sin datos suficientes. Registra primeras decisiones."
  - "Tareas: ninguna. 'Crear tu primera tarea usando el Copilot'."
  - "Recomendaciones: ninguna hasta tener datos de proyecto."

### 9.5 Estados de Error
- "No se pudo cargar el estado del proyecto. Verifique la conexión o reinicie sesión."
- "No se pudieron cargar las prioridades. Intente de nuevo más tarde."
- "No se pudo determinar la etapa actual. Verifique la configuración del proyecto."

## 10. Estados Vacíos

### 10.1 Proyecto Nuevo / Onboarding No Completado
Dashboard en modo minimizado con estado "bienvenido":

```
+===================================================================+
|  SHARDOPS - Bienvenido a tu servidor                            |
+-------------------------------------------------------------------+
|  Etapas del viaje:  1. Onboarding   2. Configuración   3. Dashboard|
+-------------------------------------------------------------------+
|  Etapa actual: Pendiente                                        |
|  Readiness: Sin datos suficientes                              |
|  Tareas pendientes: 0                                           |
|  Recomendaciones: Ninguna                                      |
+-------------------------------------------------------------------+
|  [Comenzar Onboarding]  [Configurar Servidor]  [Salir]          |
+===================================================================+
```

### 10.2 Proyecto Consolidado
Dashboard completo con todos los datos (sin estados vacíos).

## 11. Estados de Carga

### 11.1 Carga Inicial (0-5 segundos)
```
[Skeleton patterns en todas las secciones]
[Spinner global "cargando configuración del proyecto"]
```

### 11.2 Cargas Parciales (por sección)
- Cada sección tiene su propio skeleton independientemente
- Load time estimado mostrado en header: "Datos actualizados hace 30 seg"

### 11.3 Progress Bar (operaciones > 2s)
- Barra superior pequeña: "Actualizando estado... 40% completado"
- Tiempo estimado restante: "1 min 20 seg"

## 12. Errores Comunes

1. "No se pudo cargar el estado del proyecto. Verifique la conexión o reinicie sesión."
2. "No se pudieron cargar las prioridades. Intente de nuevo más tarde."
3. "No se pudo determinar la etapa actual. Verifique la configuración del proyecto."
4. "Su sesión ha expirado. Inicie sesión nuevamente para actualizar el dashboard."

## 13. Comportamento Responsive

### 13.1 Desktop (principal) - Layout 12 columnas
- Header completo con selector proyecto, notificaciones, acceso Copilot
- 2 filas de contenido principal (3 módulos por fila = 6 módulos máximo visibles)
- Sidebar derecha opcional para Recomendaciones del Copilot + Próximas decisiones
- Footer con información de versión (opcional)

### 13.2 Tablet - Adaptación
- Layout de 2-3 columnas por fila
- Header compacto: selector proyecto + notificaciones + ícono Copilot
- Contenido apilado verticalmente, 2-3 módulos visibles a la vez
- Sidebar colapsable a ícono (24px) con acceso a Copilot

### 13.3 Mobile - Experiencia funcional
- Layout de columna única, vertical
- Header: menú hamburguesa [☰] + nombre proyecto + badge etapa
- Contenido apilado: 1 módulo por "pantalla" (scroll vertical)
- Accesos táctiles grandes (≥44px) para todas las acciones
- Botón flotante Copilot `⧉` en esquina inferior derecha para abrir panel
- Header sticky: siempre visible con botón "Inicio" (return to dashboard)

### 13.4 Reorganización de Contenido por Dispositivo
| Elemento | Desktop | Tablet | Mobile |
|----------|---------|--------|--------|
| Header | Completo (12 cols) | Compacto (2-3 cols) | Hamburguesa |
| Estado General | Tarjeta completa | Tarjeta reducida | Tarjeta completa (columna única) |
| Prioridades | 3 tareas visibles | 2 tareas visibles | 1 tarea visible + "Ver todas" |
| Recomendaciones | 2 visibles + sidebar | 1 visible + ícono | Fullscreen modal Copilot |
| Próximas decisiones | Barra compacta | Lista simple | Modal "¿Avanzar hito?" |

## 14. Relación con el Copiloto SHARDOPS

### 14.1 Presencia Transversal
- **Acceso comando `/`:** Enfoca panel lateral Copilot manteniendo contexto dashboard
- **Indicador "Nuevo":** Badge en header cuando hay recomendaciones no leídas
- **Contexto siempre visible:** El Copilot recuerda en qué pantalla está el usuario

### 14.2 Comportamiento en Dashboard
- **Recomendación principal:** Tarjeta en sección [4] con acción "Convertir en tarea" (un clic)
- **Recomendación secundaria:** Menor prominencia, acción "Más información"
- **Estados de ejecución:** Si hay operación pending/running/completed, indicador en header
- **Confirmaciones sensibles:** Si el usuario intenta acciones Nivel 2/3, interfaz comunica riesgo y requiere autorización (ver COPILOT_PERMISSION_MODEL.md)

### 14.3 Preguntas Copilot-Inspiradas desde Dashboard
- "¿Cuál es mi puntuación de Readiness?" → Dashboard muestra inmediatamente
- "Crear tarea: 'Ajustar rates de economía'" → Dashboard añade tarea prellena en sección prioridades
- "¿Qué riesgos tengo identificados?" → Dashboard muestra riesgo principal + detalles
- "Analizar si debo avanzar a la siguiente etapa" → Dashboard consulta hito próximo + condiciones

---
**Wireframe Version:** 3.1-DASH v1.0
**Fecha:** 2026-12-17
**Base:** UX_UI_ARCHITECTURE.md §5, SCREEN_INVENTORY.md #1, COPILOT_EXPERIENCE.md §6.1
**Observaciones relacionadas:** OBS-001 (validador de expiración placeholder), OBS-004 (flujo confirmación conceptual), OBS-005 (nota ADR-004)