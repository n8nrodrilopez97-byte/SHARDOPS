# SHARDOPS — Wireframe Funcional: Planificación y Tareas

## 1. Objetivo Gestionar el plan de desarrollo del proyecto.
- **Usuario:** Que necesita organizar el trabajo y seguir progreso
- **Cuándo:** Al planificar sprints, definir próximas acciones, revisar qué está pending

## 2. Estructura General

```
+===================================================================+
|  SHARDOPS HEADER                                                    |
|  [Selector Proyecto] [Notificaciones] [Copilot /]                 |
+-------------------------------------------------------------------+
|  [1] LISTA DE TAREAS                                              |
|  +----------------------------------------------------------------+ |
|  |  [T1] Crear tarea: Ajustar rates de economía                    | □ Pendiente |
|  |      Prioridad: Alta | Fundación: Copilot | 2026-12-17                           | |
|  |                                                                 |           |
|  |  [T2] Definir modelo de monetización                            | □ Pendiente |
|  |      Prioridad: Alta | Fundación: Admin  | 2026-12-20                           | |
|  |                                                                 |           |
|  |  [T3] Revisar configuración de seguridad                          | □ Pendiente |
| |      Prioridad: Media | Fundación: Admin  | 2026-12-22                           | |
|  +----------------------------------------------------------------+ |
|  |  [T4] Probar conexión con proveedor DarkMetro                   | ✅ Completada | |
|  |      Prioridad: Baja | Fundación: Admin  | 2026-12-18                           | |
|  +----------------------------------------------------------------+ |
|  |  [T5] Generar reporte financiero mensual                        | ⏳ Bloqueada |
||      Prioridad: Media | Fundación: Admin  | Pendiente de insumos                 | |
|  +----------------------------------------------------------------+ |
|  |  *Total: 5 tareas | 3 Pendientes | 1 Completada | 1 Bloqueada*            | |
+-------------------------------------------------------------------+
|  [2] ACCIONES PRINCIPALES                                         |
|  +-------------------------------------------+--------------------+------+ |
|  |  Crear tarea nueva                                    | [✏️ Nueva tarea]   | 2 min  | |
|  |  Importar tareas de decisión anterior                                   | [📥 Importar]     | 3 min  | |
|  |  Priorizar automáticamente                                    | [🔄 Priorizar]    | 1 min  | |
|  +-------------------------------------------+--------------------+------+ |
+-------------------------------------------------------------------+
|  [3] FILTROS Y ORDENAMIENTO                                       |
|  +----------------------+------------+------------+-----------+ |
|  |  Filtrar por:        |   ✅ Hecho | ⏳ Pendiente| ❌ Bloqueada| |
|  |  Prioridad:          |  Alta      |  Media     |  Baja       | |
|  |  Área:               |  Gestión   |  Infraestructura | Configuración | |
|  |  Fecha:              |  Esta semana|  Este mes  |  Próximos 3 ms| |
|  +----------------------+------------+------------+-----------+ |
|  [Aplicar filtros]                                                               |
+-------------------------------------------------------------------+
|  [4] VISTA ROADMAP SIMPLE                                            |
|  +-----------------------------------------------------------+-------+ |
|  |  Nov 28       Nov 30        Dic 2        Dic 9        |       | |
|  |  [T1]         [T2]                               [T5]      |       | |
|  |                                                                 |       | |
|  |  Leyenda: □ Pendiente  ✅ Completada  ⏳ Bloqueada          |       | |
|  +-----------------------------------------------------------+-------+ |
+-------------------------------------------------------------------+
|  [5] CONEXIÓN CON DECISIONES                                      |
|  +----------------------+----------------------------+-------+ |
|  |  Decisión            |  Tareas derivadas          | Estado  | |
|  |  "Definir economía"  |  - Ajustar rates (T1)      | □ Activa| |
|  |                      |  - Revisar config (T3)     |         | |
|  |  "Crear servidor"    |  - Probar conexión (T4)    | ✅ Hecha| |
|  +----------------------+----------------------------+-------+ |
|  [Ver todas las decisiones]                                             |
+===================================================================+
```

## 3. Distribución de Secciones y Elementos

### 3.1 Header (Siempre visible)
- **Selector Proyecto:** Nombre del proyecto actual, badge con etapa
- **Notificaciones:** Ícono de badge con contador
- **Copilot:** Acceso comando `/`

### 3.2 Lista de Tareas (Sección principal)
- **Lista de hasta 5 tareas principales** (puede haber más con "Ver todas")
- Cada tarea tiene:
  - **Título descriptivo** (prellenado o desde plantilla)
  - **Estado:**checkbox [□ Pendiente] / [✅ Completada] / [⏳ Bloqueada]
  - **Prioridad:** Alta/Media/Baja (ícono de color junto al título)
  - **Responsable:** quién creó o fue asignado (nombre o "Copilot")
  - **Fecha:** fecha de creación y fecha objetivo
- **Contador inferior:** "Total: N tareas | P Pendientes | C Completadas | B Bloqueadas"

### 3.3 Acciones Principales
- **Crear tarea nueva:** Modal/panel lateral para crear tarea desde cero
- **Importar tareas de decisión anterior:** Trae tareas derivadas de decisiones recientes en memoria
- **Priorizar automáticamente:** Copilot reordena la lista basándose en fechas, dependencias y prioridades

### 3.4 Filtros y Ordenamiento
- **Filtrar por estado:** Hecho, Pendiente, Bloqueada
- **Filtrar por prioridad:** Alta, Media, Baja
- **Filtrar por área:** Gestión, Infraestructura, Configuración, etc.
- **Filtrar por fecha:** Esta semana, Este mes, Próximos 3 meses, Todos
- **Aplicar filtros:** Botón para aplicar los filtros seleccionados

### 3.4 Vista Roadmap Simple
- **Línea de tiempo horizontal** con fechas (semanas)
- **Tareas posicionadas** según fecha objetivo
- **Legenda visual:** □ Pendiente ✅ Completada ⏳ Bloqueada
- **Visualización rápida** de qué tareas están próximas y cuáles ya se completaron

### 3.5 Conexión con Decisiones
- **Tabla ligera** que muestra decisiones recientes y las tareas derivadas
- Cada decisión tiene: nombre + tareas vinculadas + estado de cada tarea
- **Botón "Ver todas las decisiones"** para navegador completo al módulo Memoria

## 4. Jerarquía Visual y Prioridades

1. **Nivel 1 (máximo énfasis):** Lista de tareas + contador estado (tarjeta superior)
2. **Nivel 2 (énfasis alto):** Acciones principales (segunda fila)
3. **Nivel 3 (énfasis medio):** Filtros y ordenamiento (tercer área)
4. **Nivel 4 (énfasis medio):** Roadmap simple (cuarta área)
5. **Nivel 5 (mínimo énfasis):** Conexión con decisiones (quinta área)

**Relación de tamaño:**
- Título tarea: 16px--color-texto
- Estado checkbox: 14px
- Prioridad Alta: --color-error rojo; Media: --color-advertencia amarillo; Baja: --color-texto-secundario gris
- Contador: 12px--color-texto-secundario

## 5. Información que Debe Mostrarse

### Siempre visible en lista:
- Título de tarea (descriptivo, prellenable)
- Estado visual (checkbox con estado actual)
- Prioridad (ícono/color junto al título)

### Metadatos de cada tarea:
- **Responsable:** quién creó/asignó (nombre o "Copilot")
- **Fecha creación:** cuándo fue creada
- **Fecha objetivo:** para cuándo se espera completarla

### Contador inferior:
- Total de tareas por estado (Hecho/Pendiente/Bloqueada)
- Total por prioridad (Alta/Media/Baja)

### Roadmap:
- Línea de tiempo con marcas de fecha
- Tareas posicionadas cronológicamente
- Leyenda visual clara

### Conexión decisiones:
- Decisión reciente + tareas derivadas
- Estado de cada tarea (hecha/pending/bloqueada)
- Botón para ver más decisiones

## 6. Acciones Disponibles

| Acción | Descripción | Destino |
|--------|-------------|---------|
| Crear tarea nueva | Modal/panel lateral prellenado | Crear tarea en módulo |
| Editar tarea | Abre formulario rápido para modificar título, prioridad, responsable | Actualiza tarea |
| Marcar completada | Cambia estado □ → ✅, decrementa contador pendientes | Actualiza tarea + toast |
| Bloquear/Desbloquear | Cambia estado ⏳, indica razón breve | Actualiza tarea |
| Priorizar automáticamente | Copilot reordena lista por fechas/dependencias | Nueva orden de tareas |
| Ver tareas por filtro | Aplica filtro y actualiza lista | Lista filtrada |
| Convertir recomendación Copilot | Toma recomendación y crea tarea prellenada | Módulo Planificación |

## 7. Navegación de Entrada y Salida

### Entrada a Planificación y Tareas:
- Desde Dashboard (tarjeta "Tareas pendientes" + "Ver todas")
- Desde Readiness (recomendaciones que se convierten en tareas)
- Del Copilot (consulta "¿Cuáles son mis tareas pendientes?")
- Del módulo Memoria (tareas derivadas de decisiones pasadas)

### Salida de Planificación y Tareas:
- A Dashboard (botón "Volver" + actualizar contador de tareas)
- A Readiness (tareas nuevas pueden mejorar puntuación)
- A Memoria y Decisiones (ver decisiones que originaron tareas)
- A Configuración e Integraciones (tareas que involucran configuraciones)

## 8. Comportamientos e Interacciones

### 8.1 Interacción con "Crear tarea nueva"
```
Usuario hace clic en: [Crear tarea nueva] o [✏️ Nueva tarea]
                        ↓
Modal lateral se abre con:
  Título: "Crear nueva tarea"
  Campos:
    - Título de la tarea (obligatorio, 100 chars máximo)
    - Descripción opcional (200 chars máximo)
    - Prioridad: [Alta] [Media] [Baja] (selección única)
    - Área: [Gestión] [Infraestructura] [Configuración] [Economía] [Seguridad] [Jugadores] [Marketing]
    - Fecha objetivo: selector calendario (hoy + 1d a +30d)
    - Vincular decisión: [Selector de decisiones recientes] (opcional)
  [Crear] [Cancelar] [Usando Copilot] (opcional)
                        ↓
Si crea tarea:
  - Título prelleno: "Nueva tarea: [título ingresado]"
  - Prioridad: Alta por defecto para nuevas tareas
  - Fecha objetivo: hoy + 7 días por defecto
  - Toast: "Tarea creada exitosamente. T-001: [título]"
  - Se añade automáticamente a la lista principal
  - Copilot registra en memoria: "Tarea creada: T-001 el 2026-12-17"
```

### 8.2 Interacción con "Priorizar automáticamente"
```
Usuario hace clic en: [🔄 Priorizar]
                        ↓
Copilot analiza:
  - Fechas objetivo de todas las tareas
  - Dependencias entre tareas (si T3 depende de T1)
  - Prioridades actuales (Alta/Media/Baja)
  - Fechas de creación (orden FIFO para mismas prioridades)
                        ↓
Lista se reordena automáticamente:
  - Las tareas con fecha objetivo antes se mueven arriba
  - Las de prioridad Alta se posicionan antes que Media/Baja
  - Si hay dependencias, se mantienen ordenadas accordingly
  - Toast: "Tareas reordenadas. T1 y T3 mantenidas por dependencia."
  - Si no hay cambios notables: "Las tareas ya estaban optimizadas."
```

### 8.3 Interacción con "Marcar completada"
```
Usuario hace clic en: [□ Pendiente] → [✅ Completada] junto a T1
                        ↓
Estado de T1 cambia visualmente:
  - Checkbox se marca ✅
  - Título tiene línea través (strikethrough) o cambia color --color-éxito
  - Contador inferior actualiza: Pendientes -1, Completadas +1
  - Toast: "Tarea completada: T1. ¡Excelente progreso!"
  - Copilot registra: "Tarea completada: T1 (Ajustar rates de economía) el 2026-12-17"
  - Si esa tarea era requisito para algún hito: actualizar estado de hito relacionado
```

### 8.4 Interacción con "Convertir recomendación Copilot"
```
Usuario tiene recomendación en Dashboard: "Ajustar rates de economía"
                        ↓
Usuario hace clic en "Convertir en tarea" desde el indicador del dashboard
                        ↓
Modal lateral se abre prellenado:
  - Título: "Ajustar rates de economía" (copiado de recomendación)
  - Descripción: "Según análisis de configuración actual (2026-12-17)" (copiada)
  - Prioridad: Alta (heredada de recomendación de alta prioridad)
  - Área: Economía (heredada de la categoría del Copilot)
  - Fecha objetivo: sugiere 7 días a partir de hoy
  - [Crear tarea] [Modificar descripción] [Descartar]
                        ↓
Si crea tarea:
  - Se añade a lista principal en Planificación y Tareas
  - Toast: "Tarea creada desde recomendación del Copilot: T-005"
  - El indicador del dashboard cambia a "Convertida en tarea"
```

### 8.5 Estados de Carga
- **Skeleton:** Cuadros de tarea con skeleton y indicador de carga para listas largas (>5s)
- **Progress bar:** Para operaciones > 2s (actualizar reordeno, aplicar filtros)

### 8.6 Estados Vacíos
- **Nuevos proyecto:** 
  ```
  +===================================================================+
  |  SHARDOPS - No hay tareas aún                                     |
  +-------------------------------------------------------------------+
  |  Aún no hay tareas. 'Crear tu primera tarea usando el Copilot'. |
  |                                                                 |
  |  [Dile al Copilot qué tarea necesitas crear]                    |
  +===================================================================+
  ```
- **Todas completadas:** 
  ```
  +===================================================================+
  |  SHARDOPS - Excelente! Todas tus tareas están al día           |
  +-------------------------------------------------------------------+
  |  No hay tareas pendientes.                                      |
  |                                                                 |
  |  '¿Crear una nueva tarea de mantenimiento?'                     |
  +===================================================================+
  ```

### 8.5 Estados de Error
- "No se pudo guardar la tarea. Verifique los permisos o intente de nuevo."
- "No se pudo actualizar el estado de la tarea. El estado objetivo no puede ser anterior a la fecha actual."
- "No se pudo actualizar el estado de la tarea. Verifique los permisos."

## 9. Comportamento Responsive

### 9.1 Desktop - Layout
- Header completo
- Lista de tareas: 2-3 columnas dependiendo ancho, tareas completas con vista previa
- Acciones principales: 3 botones en línea
- Filtros: selectores en línea arriba de la lista
- Roadmap: línea de tiempo completa ancho
- Conexión decisiones: tabla compacta

### 9.2 Tablet - Adaptación
- Header compacto
- Lista de tareas: 1 columna, tareas ampliadas con más información visible
- Acciones principales: 2 botones visibles, resto por menú
- Filtros: selectores dropdown arriba
- Roadmap: línea de tiempo simplificada, fechas más grandes
- Conexión decisiones: lista simple, 2-3 decisiones visibles

### 9.3 Mobile - Experiencia funcional
- Header: menú hamburguesa + nombre proyecto + badge etapa
- Lista de tareas: 1 tarea por "pantalla", scroll vertical
  - Cada tarea muestra: título, estado checkbox grande, prioridad ícono grande
- Acciones principales: 1 botón principal visible, resto por menú ✓
- Filtros: dropdown simple arriba, o enlace "Mostrar filtros"
- Roadmap: 1 hito por pantalla, fechas grandes
- Conexión decisiones: 1 decisión por pantalla, scroll

### 9.4 Reorganización por Dispositivo
| Elemento | Desktop | Tablet | Mobile |
|----------|---------|--------|--------|
| Header | Completo | Compacto | Hamburguesa |
| Lista tareas | 2-3 cols o 1 columna | 1 columna | 1 tarea por pantalla |
| Acciones principales | 3 botones en línea | 2 botones + menú | 1 botón + menú completo |
| Filtros | Selectores en línea | Dropdown arriba | Dropdown + enlace "mostrar" |
| Roadmap | Línea completa ancho | Línea simplificada | 1 hito por pantalla |
| Conexión decisiones | Tabla compacta | Lista simple | 1 decisión por pantalla |

## 10. Relación con el Copiloto SHARDOPS

### 9.1 Presencia Transversal
- **Acceso comando `/`:** Enfoca panel lateral Copilot manteniendo contexto planificación
- **Sugerencias predictivas:** Al empezar a escribir título, Copilot sugiere basándose en contexto

### 9.2 Comportamiento en Planificación y Tareas
- **Creación asistida por Copilot:** "Crear tarea: 'Ajustar rates de economía'" → Copilot llena título, descripción, prioridad alta, área economía, fecha objetivo 7 días
- **Priorización automática:** Copilot reordena lista basándose en fechas y dependencias
- **Historial de tareas:** Copilot recuerda últimas 5 tareas crecidas/modificadas
- **Confirmaciones sensibles:** Si la tarea implica operación Nivel 2/3 (ej. "reiniciar servicio"), interfaz comunica requisito de autorización antes de crear

### 9.3 Preguntas Copilot-Inspiradas desde Planificación
- "¿Cuáles son mis tareas pendientes?" → Planificación muestra lista filtrada pending
- "Prioriza mis tareas" → Copilot reordena automáticamente la lista
- "Crear tarea: 'Revisar configuración de seguridad'" → Copilot llena formulario y crea tarea
- "¿Cuál es el siguiente paso después de la decisión X?" → Planificación muestra tareas derivadas de esa decisión
- "Retrasaré T2 una semana" → Copilot reordena y actualiza fechas objetivo + avisa de dependencias

---
**Wireframe Version:** 3.1-PLANIFICACION v1.0
**Fecha:** 2026-12-17
**Base:** UX_UI_ARCHITECTURE.md §5, SCREEN_INVENTORY.md #4, COPILOT_EXPERIENCE.md §6.4
**Observaciones relacionadas:** OBS-001 (placeholder autorización en creación tarea Nivel 2/3), OBS-004 (flujo confirmación creación tarea), OBS-005 (nota ADR-004 validación prioridades)