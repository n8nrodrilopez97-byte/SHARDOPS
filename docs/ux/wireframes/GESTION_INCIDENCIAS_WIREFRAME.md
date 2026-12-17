# SHARDOPS — Wireframe Funcional: Gestión de Incidencias

## 1. Objetivo Reportar, rastrear y resolver problemas del proyecto.
- **Usuario:** Que encuentra un problema y quiere que se aborde
- **Cuándo:** Al detectar un fallo, error, comportamiento inesperado en el servidor

## 2. Estructura General

```
+===================================================================+
|  SHARDOPS HEADER                                                    |
|  [Selector Proyecto] [Notificaciones] [Copilot /]                 |
+-------------------------------------------------------------------+
|  [1] REPORTAR NUEVA INCIDENCIA                                     |
|  +---------------------------------------------------------------+ |
|  |  Descripción: _____________________________________________   | |
|  |                                                                 | |
|  |  Severidad: [✓ Baja] [✓ Media] [✓ Alta] [radio group]        | |
|  |                                                                 | |
|  |  Componente afectado: [Servidor] [Cliente] [Base de datos]    | |
| |                          [Otros ____________________]           | |
|  |                                                                 | |
|  |  Pasos para reproducir:                                        | |
|  |  1. _________________________________________________________   | |
|  |  2. _________________________________________________________   | |
|  |  3. _________________________________________________________   | |
|  +---------------------------------------------------------------+ |
|  [Añadir captura de pantalla] [Añadir logs]                      |
+-------------------------------------------------------------------+
|  [2] LISTA DE INCIDENCIAS ABERTAS Y CERRADAS                       |
|  +----------------------------------------------------------------+ |
|  |  # | Descripción                           | Severidad | Estado    | |
|  | 1  | Los jugadores se desconectan cada hora | 🔴 Alta  | 🟡 Abierta | |
|  | 2  | Retardo en carga de tienda            | 🟡 Media | ✅ Cerrada | |
|  | 3  | Símbolos faltando en interfaz         | 🟢 Baja  | 🟡 Abierta | |
|  +----------------------------------------------------------------+ |
|  |  Total: 3 incidencias | 2 Abiertas | 1 Cerrada                              | |
+-------------------------------------------------------------------+
|  [3] ACCIONES PRINCIPALES                                         |
|  +-------------------------------------------+--------------------+------+ |
|  |  Crear incidencia nueva                                                 | [✏️ Nueva incidencia]   | 5 min  | |
|  |  Ver historial completo                                                 | [📜 Ver historial]     | Inmediato| |
|  |  Filtrar por estado/severidad                                         | [🔽 Filtrar]           | Inmediato| |
|  +-------------------------------------------+--------------------+------+ |
+-------------------------------------------------------------------+
|  [4] DETALLE DE INCIDENCIA SELECCIONADA                            |
|  +----------------------------------------------------------------+ |
|  | Incidencia #ID-20261217-001                                         | |
|  |  Descripción: Los jugadores se desconectan cada hora            | |
|  |  Severidad: Alta                                                    | |
|  |  Componente: Servidor                                               | |
|  |  Reportero: Admin                                                   | |
|  |  Fecha apertura: 2026-12-17                                         | |
|  |  Cronología:                                                       | |
|  |  - 2026-12-17 10:00: Admin reportó incidencia                    | |
|  |  - 2026-12-17 10:15: Copilot sugirió revisar configuración      | |
|  |  - 2026-12-17 10:30: Admin probó configuración, problema persiste| |
|  |  - 2026-12-17 11:00: Se reinició el servicio                     | |
|  |  - 2026-12-17 11:30: Incidencia marcada como resuelta (temporal) | |
|  +----------------------------------------------------------------+ |
|  [Comentarios: Agregar comentario] [Cerrar incidencia]             |
+===================================================================+
```

## 3. Distribución de Secciones y Elementos

### 3.1 Header (Siempre visible)
- **Selector Proyecto:** Nombre del proyecto actual, badge con etapa
- **Notificaciones:** Ícono de badge con contador
- **Copilot:** Acceso comando `/`

### 3.2 Reportar Nueva Incidencia (Sección superior)
- **Campo de descripción:** Texto grande, multiline, "Descripción del problema..."
- **Severidad:** Radio group 4 opciones: Baja, Media, Alta (una seleccionada por defecto: Baja)
- **Componente afectado:** Dropdown con opciones: Servidor, Cliente, Base de datos, Otros (campo libre)
- **Pasos para reproducir:** Área de texto multiline, 3 líneas prellenadas o guía "1. 2. 3."
- **Acciones adjunctas:** 
  - "Añadir captura de pantalla": área para subir imagen o arrastrar
  - "Añadir logs": área para pegar texto de logs del servidor

### 3.2 Lista de Incidentes (Segunda sección)
- **Tabla condensada** con columnas: #, Descripción, Severidad, Estado
- **Filas alternadas** con distinto fondo (--color-superficie vs transparente)
- **Íconos visuales:** color según severidad (🔴 roja, 🟡 ámbar, 🟢 verde) + estado (abierta/cerrada)
- **Contador total:** "Total: N incidencias | Abiertas | Cerradas"

### 3.3 Acciones Principales
- **Crear incidencia nueva:** Abre formulario de reporte (sección 3.1)
- **Ver historial completo:** Navegador o enlace al historial de todas las incidencias ever
- **Filtrar por estado/severidad:** Dropdowns o tags para filtrar la lista

### 3.4 Detalle de Incidencia Seleccionada (al hacer clic en una de la lista)
- **Número de incidencia:** "#ID-Fecha-001" formato identificador
- **Descripción:** Texto completo de la descripción original
- **Metadatos:** Severidad, componente, reportero, fecha apertura
- **Cronología:** Línea de tiempo con eventos registrados (fecha/hora/acción/usuario)
- **Área de comentarios:** Campo de texto para añadir nuevos comentarios/actualizaciones
- **Botón "Cerrar incidencia":** Solo visible para quien tiene permisos, cierra la incidencia con validación

## 4. Jerarquía Visual y Prioridades

1. **Nivel 1 (máximo énfasis):** Formulario reportar nueva incidencia (tarjeta superior destacada)
2. **Nivel 2 (énfasis alto):** Lista de incidentes (segunda área - muestra problemas activos)
3. **Nivel 3 (énfasis medio):** Detalle de incidencia seleccionada (cuando se hace clic)
4. **Nivel 4 (mínimo énfasis):** Acciones principales (fila inferior)

**Relación de tamaño:**
- Título incidencia lista: 14px--color-texto
- Severidad ícono: 16px (colores: rojo/error, ámbar/adv, verde/éxito)
- Texto descripción: 12px en lista (resumido), 14px en detalle
- Fecha/usuario: 10px--color-texto-secundario

## 5. Información que Debe Mostrarse

### En el formulario "Reportar nueva incidencia":
- **Descripción del problema:** Texto libre, obligatorio
- **Severidad:** Baja/Media/Alta (radio buttons, Alta podría tener color rojo prominente)
- **Componente afectado:** Dropdown con opciones principales + "Otros"
- **Pasos para reproducir:** Texto multiline, guía de formato
- **Capturas de pantalla:** Miniatura o indicador de "1 captura adjunta"
- **Logs:** Área de texto con formato código (monospace), límite de caracteres

### En la lista de incidentes:
- **Número de identificación:** Formato automático "#ID-AAAAMMDD-XXX"
- **Descripción resumida:** Primera línea o versión corta de la descripción
- **Severidad visual:** Color junto al número de incidencia
- **Estado visual:** Color/badge (Abierta/Cerrada) junto a la severidad

### En el detalle de incidencia:
- **Descripción completa:** Texto completo original
- **Cronología:** Lista de eventos con marcas de tiempo y quién realizó cada acción
- **Comentarios:** Área para añadir comentarios adicionales (siempre visible o expandible)
- **Estado actual:** Indicador claro de si está abierta, en seguimiento, cerrada, etc.

## 6. Acciones Disponibles

| Acción | Descripción | Destino |
|--------|-------------|---------|
| Crear incidencia nueva | Abre formulario reporte | Nuevo formulario limpio |
| Editar incidencia | Abre formulario prellenado con datos actuales | Actualiza todos los campos |
| Añadir comentario | Agrega nuevo comentario a la cronología | Actualiza vista con nuevo entry |
| Cerrar incidencia | Valida condiciones y cambia estado a "Cerrada" | Actualiza estado + toast |
| Asignar responsable | Designar quién seguirá el caso | Actualiza ficha de incidencia |
| Priorizar incidencia | Cambiar severidad (Baja→Media→Alta o inversa) | Actualiza lista y colores |
| Ver historial | Navegador lateral o modal con todas las cambios | Ver evolución completa |

## 7. Navegación de Entrada y Salida

### Entrada a Gestión de Incidencias:
- Desde Dashboard (tarjeta "Incidencias abiertas" + contador)
- Desde Copilot (consulta "Crear incidencia: los jugadores se desconectan")
- Desde Planificación y Tareas (tareas derivadas de incidentes)
- Del módulo Memoria y Decisiones (incidentes relacionados con decisiones pasadas)

### Salida de Gestión de Incidencias:
- A Dashboard (botón "Volver" + actualizar contador de incidencias abiertas)
- A Planificación y Tareas (incidencia puede crear tarea automáticamente)
- A Memoria y Decisiones (incidente documentado y vinculado a decisión)
- A Configuración e Integraciones (incidente sugiere configuración corregir)

## 8. Comportamientos e Interacciones

### 8.1 Interacción con "Crear incidencia nueva"
```
Usuario completa el formulario:
  - Descripción: "Los jugadores se desconectan cada hora"
  - Severidad: Alta
  - Componente: Servidor
  - Pasos: "1. Conectar al servidor 2. Jugar 3. Desconexión después de 1 hora"
  - Añade captura de pantalla: captura del error
  - Añade logs: texto del error de consola
                        ↓
Usuario hace clic en: [Reportar incidencia]
                        ↓
Incidencia creada con ID automático: "#ID-20261217-001"
                        ↓
Lista actualiza inmediatamente:
  - Nueva incidencia aparece en la posición #1
  - Contador incrementado: "Total: 4 incidencias | 3 Abiertas | 1 Cerrada"
  - Toast: "Incidencia reportada exitosamente. #ID-20261217-001"
  - Copilot registra en memoria: "Incidencia reportada: #ID-20261217-001 el 2026-12-17"
  - Panel lateral Copilot: "Nueva incidencia reportada. ¿Desea crear tarea derivada?"

### 8.2 Interacción con "Añadir comentario"
```
Usuario escribe en área de comentario: "Probé reiniciando el servicio, la desconexión persisted durante 2 horas"
                        ↓
Usuario hace clic en: [Añadir comentario]
                        ↓
Comentario añadido a la cronología:
  - "2026-12-17 14:00: Admin añadió comentario: 'Probé reiniciando el servicio...'"
  - Campo de texto se limpia
  - Cronología actualiza abajo del detalle
  - Toast: "Comentario agregado exitosamente."
  - Copilot registra: "Comentario añadido a incidencia #ID-20261217-001"
```

### 8.3 Interacción con "Cerrar incidencia"
```
Usuario hace clic en: [Cerrar incidencia] (solo si tiene permisos)
                        ↓
Modal de confirmación:
  "¿Estás seguro de cerrar esta incidencia?"
  "La incidencia #ID-20261217-001 pasará a estado Cerrada."
  "¿Se ha resuelto el problema de manera definitiva?"
  [ ] Sí, problema resuelto  [ ] No, solo temporal  [ ] Cancelar
                        ↓
Si confirma:
  - Estado cambia de "Abierta" a "Cerrada"
  - Fecha de cierre se auto-registro: "2026-12-17 15:30"
  - Si marked "temporal": añadido comentario automático al cronología
  - Toast: "Incidencia #ID-20261217-001 cerrada exitosamente."
  - Copilot registra: "Incidencia cerrada: #ID-20261217-001 por Admin el 2026-12-17"
  - Si la incidencia estaba vinculada a una tarea: tarea marcada como resuelta o reabierta según caso
```

### 8.4 Estados de Carga
- **Skeleton:** Filas de tabla mientras cargan incidentes (2-4s)
- **Progress bar:** Para operaciones > 3s (guardar nuevo comentario, cerrar incidencia)

### 8.5 Estados Vacíos
- **Nuevos proyecto, sin incidencias:**
  ```
  +===================================================================+
  |  SHARDOPS - No hay incidencias reportadas                        |
  +-------------------------------------------------------------------+
  |  Sé el primero en reportar un problema. Describa qué está sucediendo. |
  |                                                                 |
  |  [Formulario reporte rápido estará disponible al primer reporte] |
  +===================================================================+
  ```
- **Todas cerradas:**
  ```
  +===================================================================+
  |  SHARDOPS - Excelente! No hay incidencias abiertas.             |
  +-------------------------------------------------------------------+
  |  No hay incidencias abiertas. ¡Excelente mantenimiento!          |
  |                                                                 |
  |  'Sé el primero en reportar un problema'                       |
  +===================================================================+
  ```

### 8.6 Estados de Error
- "No se pudo crear la incidencia. Verifique los permisos."
- "No se pudo actualizar el estado de la incidencia. Intente de nuevo."
- "No se pudieron cargar las incidencias. Su sesión ha expirado. Inicie sesión nuevamente."

## 9. Comportamento Responsive

### 9.1 Desktop - Layout
- Header completo
- Formulario reporte: ancho completo, pestañas o secciones delineadas
- Lista incidentes: 2 columnas (izquierda: información básica, derecha: íconos de severidad/estado) o 1 columna vertical si ancho reducido
- Detalle incidencia: panel lateral derecho (350px) al hacer clic, o modal centrado
- Acciones principales: 3 botones en línea arriba de la lista

### 9.2 Tablet - Adaptación
- Header compacto
- Formulario reporte: ancho completo, disposición de columnas simples (un campo por renglón)
- Lista incidentes: 1 columna vertical, íconos de severidad/estado visibles al final de cada renglón
- Detalle incidencia: modal centrado, ancho 90% viewport
- Acciones principales: 2 botones visibles, resto por menú dropdown

### 9.3 Mobile - Experiencia funcional
- Header: menú hamburguesa + nombre proyecto + badge etapa
- Formulario reporte: 1 campo por pantalla, scroll vertical
  - Cada campo (descripción, severidad, componente, pasos) ocupa una "pantalla" o sección bien delimitada
- Lista incidentes: 1 incidencia por pantalla, scroll vertical
  - Cada incidencia muestra: número + descripción resumida + ícono severity + badge estado
- Detalle incidencia: modal centrado, ocupa 95% viewport
  - Cronología scrollable dentro del modal
  - Botones "Añadir comentario" y "Cerrar incidencia" en footer del modal

### 9.4 Reorganización por Dispositivo
| Elemento | Desktop | Tablet | Mobile |
|----------|---------|--------|--------|
| Header | Completo | Compacto | Hamburguesa |
| Formulario reporte | Ancho completo, secciones | Ancho completo, un campo/renglón | 1 campo por pantalla, scroll |
| Lista incidentes | 2 cols o 1 columna | 1 columna | 1 incidencia por pantalla |
| Detalle incidencia | Panel lateral 350px | Modal centrado | Modal centrado (95% viewport) |
| Acciones principales | 3 botones en línea | 2 botones + menú | 1 botón + menú completo |

## 10. Relación con el Copiloto SHARDOPS

### 10.1 Presencia Transversal
- **Acceso comando `/`:** Enfoca panel lateral Copilot manteniendo contexto incidencias
- **Sugerencia automática:** Al detectar patrón en descripción, Copilot sugiere categorías de severidad o componentes

### 10.2 Comportamiento en Gestión de Incidencias
- **Creación asistida por Copilot:** "Crear incidencia: 'Los jugadores se desconectan cada hora'" → Copilot llena descripción, sugiere severidad Alta (por patrón), componente Servidor, y los 3 pasos comunes de desconexión
- **Sugerencia de pasos:** Copilot analiza descripción y sugiere los 3 pasos para reproducir basándose en patrones conocidos de problemas de servidores MU Online
- **Historial de incidencias:** Copilot recuerda últimas 5 incidencias reportadas y sus resoluciones
- **Confirmaciones sensibles:** Cierre de incidencia requiere confirmación explícita (modal, no botón simple)

### 10.3 Preguntas Copilot-Inspiradas desde Gestión de Incidencias
- "¿Cuáles son mis incidencias abiertas?" → Gestión deincidencias filtra y muestra solo las abiertas con contador
- "Prioriza estas incidencias" → Copilot reordena la lista por severidad (Alta primero, luego Media, luego Baja)
- "¿Qué causas sugerís para esta incidencia?" → Copilot analiza descripción y propone causas comunes basándose en su base de conocimiento de problemas MU Online
- "Relacionar esta incidencia con una decisión" → Gestión de incidencias busca en memoria decisiones pasadas que aborden problemas similares y sugiere vinculación

---
**Wireframe Version:** 3.1-INCIDENCIAS v1.0
**Fecha:** 2026-12-17
**Base:** UX_UI_ARCHITECTURE.md §5, SCREEN_INVENTORY.md #6, COPILOT_EXPERIENCE.md §6.6
**Observaciones relacionadas:** OBS-001 (placeholder confirmación cierre incidencia), OBS-004 (flujo confirmación comentarios), OBS-005 (nota ADR-004 validación componentes)