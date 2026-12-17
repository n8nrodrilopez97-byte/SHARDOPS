# SHARDOPS — Wireframe Funcional: Memoria y Decisiones del Proyecto

## 1. Objetivo Consultar y gestionar el historial de decisiones del proyecto.
- **Usuario:** Que quiere recordar decisiones pasadas o entender el contexto actual
- **Cuándo:** Al querer recordar por qué se tomó una decisión, consultar tareas derivadas o revisar el historial antes de tomar nuevas decisiones

## 2. Estructura General

```
+===================================================================+
|  SHARDOPS HEADER                                                    |
|  [Selector Proyecto] [Notificaciones] [Copilot /]                 |
+-------------------------------------------------------------------+
|  [1] CRONOLÓGICA DE DECISIONES                                     |
|  +----------------------------------------------------------------+ |
|  |  #   | Fecha         | Decisión                          | Estado  | |
|  |  #1   | 2026-12-10      | Definir economía del servidor     | ✅ Hecha  | |
|  |  #2   | 2026-12-15      | Seleccionar proveedor DarkMetro   | 🟡 Activa | |
|  |  #3   | 2026-11-28      | Configurar backup automático      | ✅ Hecha  | |
|  +----------------------------------------------------------------+ |
|  [Ver todas las decisiones (historial completo)]                     |
+-------------------------------------------------------------------+
|  [2] DECISIÓN SELECCIONADA                                         |
|  +----------------------------------------------------------------+ |
|  |  #ID-20261215-002                                                   | |
|  |  Propuesta por: Admin                                               | |
|  |  Aprobada por: (todas las decisiones son del fundador en MVP) | |
|  |  Fecha: 2026-12-15                                                  | |
|  |                                                                 | |
|  |  ¿Qué decisión se tomó?                                             | |
|  |  Seleccionar proveedor DarkMetro como proveedor oficial del      | |
|  |  servidor, con configuración estándar inicial.                      | |
|  |                                                                 | |
|  |  ¿Cuál fue el resultado?                                            | |
|  |  Proveedor activo desde el 2026-12-15. Sin incidencias reportadas  | |
|  |  hasta la fecha. Configuración exitosa.                             | |
|  |                                                                 | |
|  |  ¿Qué tareas derivaron de esta decisión?                           | |
|  |  - T-001: Probar configuración inicial (✅ completada)             | |
|  |  - T-002: Cargar configuración en el servidor (⏳ pendiente)       | |
|  +----------------------------------------------------------------+ |
|  [Añadir decisión nueva]                                               |
+-------------------------------------------------------------------+
|  [3] BÚSQUEDA Y FILTRADO                                            |
|  +--------------------------------------+--------------------+ |
|  |  Buscar decisión: [_________________] [🔍]               | |
|  |  Filtrar por estado: [Todos] [Hechas] [Activas] [Canceladas]| |
|  |  Filtrar por fecha: [Todo] [2026] [2026-12] [Personalizado]| |
|  +--------------------------------------+--------------------+ |
+===================================================================+
```

## 3. Distribución de Secciones y Elementos

### 3.1 Header (Siempre visible)
- **Selector Proyecto:** Nombre del proyecto actual, badge con etapa
- **Notificaciones:** Ícono de badge con contador
- **Copilot:** Acceso comando `/`

### 3.2 Cronología de Decisiones (Sección principal)
- **Tabla cronológica** con decisiones más recientes arriba
- Cada fila muestra:
  - **Número de identificación:** "#1", "#2", etc. o formato "#ID-AAAAMMDD-XXX"
  - **Fecha:** cuándo se tomó la decisión (formato YYYY-MM-DD)
  - **Decisión:** Título corto y descriptivo de qué decisión fue
  - **Estado:** Indicador visual ✅ Hecha, 🟡 Activa, ❌ Cancelada
- **Contador opcional:** "Total: N decisiones | Hechas | Activas | Canceladas"
- **Ver todas las decisiones:** Link o botón para ver el historial completo (puede navegar a la misma página con todas o a un visor separado)

### 3.3 Decisión Seleccionada (al hacer clic en una de la cronología)
- **Número y ID de la decisión:** "#ID-20261215-002" formato destacado
- **Metadatos:** 
  - **Propuesta por:** Quién propuso la decisión (Admin, Usuario, etc.)
  - **Aprobada por:** En MVP, generalmente el fundador; en casos con decisión del usuario, quién aprobó
  - **Fecha:** Formato YYYY-MM-DD resaltado
- **Sección "¿Qué decisión se tomó?":** Descripción breve de la decisión (1-2 párrafos máximo)
- **Sección "¿Cuál fue el resultado?":** Observación del resultado (1-2 párrafos)
- **Sección "¿Qué tareas derivaron de esta decisión?":** Lista de tareas con checkboxes y estado

### 3.4 Añadir Decisión Nueva
- **Botón/ Enlace** "Añadir decisión nueva" que abre formulario
- Formulario incluye:
  - **Título de la decisión:** Campo obligatorio, 100 chars máximo
  - **Descripción:** Qué decisión se toma, campo multiline
  - **Propuesta por:** Selector automático (usuario actual) o campo texto
  - **Aprobada por:** Selector o campo (en MVP suele ser automático/Founder)
  - **Fecha:** Fecha actual por defecto, editable si es necesario
  - **Tareas derivadas (opcional):** Campo para indicar qué tareas vienen de esta decisión inicialmente

## 4. Jerarquía Visual y Prioridades

1. **Nivel 1 (máximo énfasis):** Cronología de decisiones (tarjeta superior, lista principal)
2. **Nivel 2 (énfasis alto):** Decisión seleccionada (cuando se hace clic, área principal)
3. **Nivel 3 (énfasis medio):** Búsqueda y filtrado (tercer área, debajo o lateral)
4. **Nivel 4 (mínimo énfasis):** Añadir decisión nueva (fila inferior, botón destacado)

**Relación de tamaño:**
- Número decisión cronología: 12px--color-texto-secundario
- Título decisión cronología: 14px--color-texto
- Fecha cronología: 10px--color-texto-secundario
- Título decisión seleccionada: 20px--font-weight-bold--color-violeta
- Metadatos (propuesta/aprobado): 12px--color-texto-secundario
- Estado decisión: 12px (colores: verde ✅, ámbar 🟡, rojo ❌)

## 5. Información que Debe Mostrarse

### En la cronología:
- **Número de identificación:** Formato consistente a lo largo de todas las decisiones
- **Fecha:** YYYY-MM-DD, resaltada si es la decisión actual/más relevante
- **Título/descripción corta:** Frase de 3-7 palabras que resuma la decisión
- **Estado visual:** Color/badge ✅ Hecha (verde), 🟡 Activa (ámbar), ❌ Cancelada (rojo)

### Al seleccionar una decisión:
- **ID completo:** Formato #ID-AAAAMMDD-XXX resaltado en la parte superior
- **Propuesta por:** Nombre quién creó/propuso la decisión
- **Aprobada por:** Quién aprobó (en MVP: siempre el fundador, puede haber campo "todas las decisiones son del fundador en MVP")
- **Fecha:** Fecha exacta de la decisión
- **¿Qué decisión se tomó?:** Texto descriptivo de la decisión en 1-2 párrafos
- **¿Cuál fue el resultado?:** Qué pasó como consecuencia, también 1-2 párrafos
- **¿Qué tareas derivaron?:** Lista de tareas con checkboxes [□ Pendiente] / [✅ Completada]

### Añadir decisión nueva:
- **Título:** Campo principal, obligatorio
- **Descripción:** Qué se decide, campo opcional pero recomendado
- **Metadatos automáticos:** Propuesta por (usuario actual), Fecha (hoy), Aprobada por (sistema por defecto en MVP)

## 6. Acciones Disponibles

| Acción | Descripción | Destino |
|--------|-------------|---------|
| Añadir decisión nueva | Abre formulario para crear nueva decisión | Formulario modal o página nueva |
| Filtrar decisiones | Aplica filtros por estado o fecha | Actualiza cronología visible |
| Buscar decisión | Busca en títulos y descripciones de todas las decisiones | Resultados en cronología resaltados |
| Marcar como hecha/activa/cancelada | Cambia el estado visual de la decisión | Actualiza cronología + toast |
| Vincular tarea a decisión | Asocia una tarea existente a esta decisión | Actualiza ambas entidades |
| Comentar decisión | Añade comentario al historial de la decisión | Añade entry a cronología |

## 7. Navegación de Entrada y Salida

### Entrada a Memoria y Decisiones:
- Desde Dashboard (tarjeta "Memoria y decisiones" + indicador de decisiones recientes)
- Desde Copilot (consulta "¿Qué decidimos sobre la configuración de DPAPI?")
- Desde Planificación y Tareas (decisiones que originaron tareas)
- Del módulo Gestión de Incidencias (incidentes resueltos y decisiones asociadas)

### Salida de Memoria y Decisiones:
- A Dashboard (botón "Volver" + actualizar indicadores de decisiones recientes)
- A Planificación y Tareas (decisiones que tienen tareas asociadas)
- A Gestión de Incidencias (incidentes documentados y vinculados a decisiones)
- A Market Intelligence (decisiones basadas en estudios de mercado previos)

## 8. Comportamientos e Interacciones

### 8.1 Interacción con "Añadir decisión nueva"
```
Usuario hace clic en: [Añadir decisión nueva]
                        ↓
Modal lateral se abre con:
  Título: "Nueva decisión del proyecto"
  Campos:
    - Título de la decisión (obligatorio, 100 chars máximo): "Migrar a DarkMetro 1.0.9"
    - Descripción (opcional): "Migración del servidor actual a la versión 1.0.9 de DarkMetro, incluyendo transferencia de datos y configuraciones."
    - Propuesta por: [Admin - automático, no editable en MVP]
    - Aprobada por: [Founder - automático, configurado en settings MVP]
    - Fecha: [2026-12-17 - automática, editable] (campo solo lectura o con selector calendario)
    - Vincular tareas existentes: [Selector de tareas T-001, T-002, ...] (opcional, checkboxes)
  [Crear decisión] [Cancelar]
                        ↓
Si crea decisión:
  - Se añade automáticamente a la cronología posición #1 (más reciente)
  - Toast: "Decisión creada exitosamente: #ID-20261217-001 'Migrar a DarkMetro 1.0.9'"
  - Copilot registra en memoria: "Decisión creada: #ID-20261217-001 el 2026-12-17 por Admin"
  - Si vinculó tareas: cada tarea actualizada con referencia a la decisión nueva
  - Si no vinculó tareas: área "tareas derivadas" queda vacía con texto "Añadir tareas derivadas opcional"

### 8.2 Interacción con "Filtrar decisiones"
```
Usuario selecciona: [Filtrar por estado: Hechas]
                        ↓
Cronología actualiza inmediatamente:
  - Solo se muestran decisiones con estado ✅ Hecha
  - Contador actualizado: "3 de 10 decisiones fueron hechas"
  - Filtro activado resaltado en la UI
  - [X] para quitar filtro y ver todas las decisiones
```

### 8.3 Interacción con "Buscar decisión"
```
Usuario escribe en: "Buscar decisión: DarkMetro"
                        ↓
Cronología se filtra en tiempo real:
  - Decision #1 "Definir economía" - coincide por título
  - Decision #3 "Migrar a DarkMetro 1.0.9" - coincide por título
  - Decision #2 "Seleccionar proveedor" - no coincide
  - Contador: "2 resultados de 3 decisiones que coinciden con 'DarkMetro'"
  - Cada resultado resaltado con subrayado o color en el título
```

### 8.4 Interacción con "Marcar estado"
```
Usuario hace clic en: [✅ Hecha] junto a decisión #2 (estaba 🟡 Activa)
                        ↓
Estado cambia visualmente:
  - Checkbox se marca ✅ o cambia color según nuevo estado
  - Toast: "Decisión #ID-20261215-002 marcada como Hecha."
  - Copilot registra: "Decisión estado actualizado: #ID-20261215-002 = Hecha el 2026-12-17"
  - Si la decisión tenía tareas vinculadas: actualiza estado de tareas relacionadas o las sugiere como revisadas
```

### 8.5 Estados de Carga
- **Skeleton:** Filas de tabla mientras cargan decisiones (2-4s)
- **Progress bar:** Para operaciones > 3s (guardar nueva decisión, aplicar filtros)

### 8.5 Estados Vacíos
- **Nuevos proyecto, sin decisiones:**
  ```
  +===================================================================+
  |  SHARDOPS - Aún no hay decisiones registradas                    |
  +-------------------------------------------------------------------+
  |  Tu primera decisión: ¡creación del proyecto! Agregar detalles opcionales. |
  |                                                                 |
  |  [Añadir decisión nueva]                                          |
  +===================================================================+
  ```
- **Después de registrar primera decisión:** Cronología muestra la decisión #1 "Creación del proyecto" con estado ✅ Hecha

### 8.6 Estados de Error
- "No se pudo guardar la decisión. Verifique que el identificador sea único."
- "No se pudo cargar el historial de decisiones. Intente de nuevo."
- "No se pudo actualizar el estado de la decisión. Verifique los permisos o intente de nuevo."

## 7. Relación con el Copiloto SHARDOPS

### 7.1 Presencia Transversal
- **Acceso comando `/`:** Enfoca panel lateral Copilot manteniendo contexto memoria
- **Sugerencias automáticas:** Al ver decisiones antiguas, Copilot recuerda y propone lecciones aprendidas

### 7.2 Comportamiento en Memoria y Decisiones
- **Consulta histórica por Copilot:** "¿Qué decidimos sobre la configuración de DPAPI?" → Memoria y Decisiones muestra la decisión #3 "Configurar backup automático" (o la relevante) con su resultado y tareas derivadas
- **Recordatorio de decisiones pasadas:** Si el usuario está a punto de tomar una decisión similar, Copilot sugiere revisar la decisión anterior y su resultado
- **Historial de decisiones:** Copilot recuerda las últimas 5 decisiones tomadas y sus resultados
- **Confirmaciones sensibles:** Si la acción es "Cancelar decisión" (no en MVP usual pero posible en futuras), requiere confirmación explícita

### 7.3 Preguntas Copilot-Inspiradas desde Memoria
- "¿Qué decidimos sobre la configuración de DPAPI?" → Muestra la decisión relevante con su resultado
- "¿Cuáles son mis decisiones pendientes de seguimiento?" → Muestra decisiones activas + sus tareas derivadas pendientes
- "¿Cuál fue el resultado de la decisión X?" → Muestra el resultado observado de esa decisión
- "Relacionar esta decisión con tareas actuales" → Muestra tareas derivadas de la decisión seleccionada

---
**Wireframe Version:** 3.1-MEMORIA_DECISIONES v1.0
**Fecha:** 2026-12-17
**Base:** UX_UI_ARCHITECTURE.md §5, SCREEN_INVENTORY.md #9, COPILOT_EXPERIENCE.md §6.9
**Observaciones relacionadas:** OBS-001 (placeholder en confirmación eliminación/estado), OBS-004 (flujo confirmación nueva decisión), OBS-005 (nota ADR-004 validación identidad servicio en decisiones)