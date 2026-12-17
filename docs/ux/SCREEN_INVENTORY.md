# SHARDOPS — Screen Inventory (Inventario de Pantallas MVP)

## Objetivo
Contener el inventario completo de pantallas y estados del MVP de SHARDOPS. Cada pantalla se describe con su objetivo, usuario, información presentada, acciones disponibles, interacciones con el Copilot, estados vacíos, estados de carga y errores. Esto asegura cobertura total de todas las pantallas del producto sin duplicar funcionalidades fuera del alcance aprobado.

---

## 1. Dashboard
- **Objetivo:** Vista general del estado del proyecto con acceso rápido a acciones principales
- **Usuario:** Administrador que necesita panorama general rápidamente
- **Pantallas:**
  - Dashboard principal (ver UX_UI_ARCHITECTURE.md §7.1)
  - Modo edición (para configurar qué muestra el dashboard)
- **Información presentada:** Etapa, prioridades, riesgos principales, tareas próximas, recomendación del Copilot
- **Acciones disponibles:** Ver todas las tareas, ver todas las recomendaciones, abrir Copilot, cambiar etapa
- **Interacciones con Copilot:** Recomendación principal, convertir en tarea, consultar sobre situación
- **Estados vacíos:** "No hay tareas pendientes", "No hay riesgos identificados", "Bienvenido - completa el onboarding para ver más"
- **Estados de carga:** Esqueleto con indicador de "cargando configuración del proyecto"
- **Errores:** "No se pudo cargar el estado del proyecto. Verifique la conexión o reinicie sesión."

### Estados Vacíos Específicos
- **Sin onboarding completado:** Pantalla completa de bienvenida con progreso y llamado a acción
- **Proyecto recién creado:** Dashboard minimizado con indicadores de "sin datos"

### Estados de Carga
- Skeletons por sección (etapa, prioridades, riesgos, tareas)
- Spinner global mientras se carga la configuración del proyecto
- Progress bar para operaciones > 2 segundos

### Errores Comunes
- "No se pudo cargar el estado del proyecto. Verifique la conexión o reinicie sesión."
- "Su sesión ha expirado. Inicie sesión nuevamente para actualizar el dashboard."
- "No se pudieron cargar las prioridades. Intente de nuevo más tarde."

---

## 2. Lifecycle
- **Objetivo:** Visualizar y gestionar la etapa actual del proyecto
- **Usuario:** Que quiere entender dónde está su proyecto y qué viene después
- **Pantallas:**
  - Etapa actual con descripción y duración estimada
  - Hitos y próximas fechas límite
  - Transiciones posibles a siguientes etapas
  - Checklist de requisitos para avanzar
  - Historial de etapas pasadas
- **Información presentada:** Etapa actual, duración, requisitos para avanzar, próximos hitos, historial de etapas pasadas
- **Acciones disponibles:** Avanzar etapa (si se cumplen requisitos), retrocesar, ver historial, editar etapa
- **Interacciones con Copilot:** "¿Cuál es mi siguiente hito?", "¿Qué necesito para avanzar a la siguiente etapa?", "Analiza si estoy listo para avanzar"
- **Estados vacíos:** "Aún no has definido tu etapa. Completa el onboarding."
- **Estados de carga:** Indicador de "cargando ciclo de vida del proyecto"
- **Errores:** "No se pudo determinar la etapa actual. Verifique la configuración del proyecto."

### Estados Vacíos Específicos
- **Nunca ha definido etapa:** Pantalla completa con onboarding rápido
- **Proyecto en etapa desconocida:** Opción "Establecer etapa actual"

### Errores Comunes
- "No se pudo determinar la etapa actual. Verifique la configuración del proyecto."
- "No hay hitos definidos para esta etapa. Complete el checklist de requisitos."

---

## 3. Readiness
- **Objetivo:** Evaluar preparación del proyecto en áreas clave
- **Usuario:** Que quiere saber en qué puntos mejorar su proyecto
- **Pantallas:**
  - Puntuación global (0-100) con indicador visual
  - 7 dimensiones con puntuaciones individuales
    1. Gestión y planificación
    2. Infraestructura y estabilidad
    3. Configuración y desarrollo
    4. Economía y balance
    5. Seguridad y protección
    6. Experiencia del jugador
    7. Marketing y sostenibilidad
  - Fortalezas y áreas de mejora
  - Recomendaciones específicas por área
- **Información presentada:** Puntuación global, puntuaciones por dimensión, comparación con promedios, tendencia (mejorando/estancándose/degradándose)
- **Acciones disponibles:** Ver recomendaciones por área, establecer metas, registrar progreso, comparar con etapas anteriores
- **Interacciones con Copilot:** "¿Por qué tengo baja puntuación en economía?", "¿Qué puedo hacer para mejorar mi Readiness?", "Comparar con proyectos similares anónimos"
- **Estados vacíos:** "Aún no hay datos suficientes. Completa el onboarding y registra primeras decisiones."
- **Estados de carga:** Cuadros con patrón de malla y indicador de carga
- **Errores:** "No hay suficientes datos para calcular Readiness. Registre más decisiones y configuraciones."

### Estados Vacíos Específicos
- **Primer acceso:** Pantalla explicando qué es Readiness y cómo mejora con datos
- **Sin datos suficientes:** Lista de verificación de qué registrar para mejorar la puntuación

### Errores Comunes
- "No hay suficientes datos para calcular Readiness. Registre más decisiones y configuraciones."
- "No se pudo calcular la tendencia. Verifique que hay datos suficientes para comparar."

---

## 4. Planificación y Tareas
- **Objetivo:** Gestionar el plan de desarrollo del proyecto
- **Usuario:** Que necesita organizar el trabajo y seguir progreso
- **Pantallas:**
  - Lista de tareas con estado (por hacer, en progreso, completadas, bloqueadas)
  - Vista de roadmap/gantt simplificado
  - Filtros por prioridad, área, responsable, fecha
  - Modal para crear/editar tarea
- **Información presentada:** Título, descripción, prioridad, responsable, fecha objetivo, estado, conexión con decisiones
- **Acciones disponibles:** Crear tarea, editar tarea, marcar completada, bloquear/desbloquear, asignar responsable, cambiar prioridad
- **Interacciones con Copilot:** "Crear tarea: 'Ajustar rates de economía'", "¿Cuáles son mis tareas pendientes?", "Priorizar mis tareas", "¿Cuál es el siguiente paso después de esta decisión?"
- **Estados vacíos:** "Aún no hay tareas. 'Crear tu primera tarea usando el Copilot'."
- **Estados de carga:** Cuadros de tarea con skeleton y indicador
- **Errores:** "No se pudo guardar la tarea. Verifique los permisos o intente de nuevo."

### Estados Vacíos Específicos
- **Primer tarea:** "No hay tareas aún. 'Dile al Copilot qué tarea necesitas crear'."
- **Todas completadas:** "¡Excelente! Todas tus tareas están al día. '¿Crear una nueva tarea de mantenimiento?'."

### Errores Comunes
- "No se pudo guardar la tarea. Verifique los permisos o intente de nuevo."
- "No se pudo actualizar el estado de la tarea. El estado objetivo no puede ser anterior a la fecha actual."

---

## 5. Biblioteca Documental
- **Objetivo:** Cargar, organizar y consultar documentos del proyecto
- **Usuario:** Que necesita referencia de configuraciones, decisiones, logs y documentación técnica
- **Pantallas:**
  - Lista de archivos cargados con preview/miniatura
  - Filtrar por tipo (configuración, logs, decisiones, diseños, etc.)
  - Buscar contenido dentro de documentos
  - Modal para cargar nuevo documento
- **Información presentada:** Nombre, tipo, fecha de subida, tamaño, uploader, etiquetas/tags, tamaño de preview
- **Acciones disponibles:** Cargar documento, descargar, eliminar, etiquetar, buscar dentro, compartir vínculo
- **Interacciones con Copilot:** "¿Puedo consultar mi configuración actual?", "¿Dónde están los logs de error de la semana pasada?", "¿Qué decisiones se documentaron en marzo?"
- **Estados vacíos:** "Aún no hay documentos cargados. 'Arrastra un archivo aquí o haz clic para subir'."
- **Estados de carga:** Lista vacía con acción CTA
- **Errores:** "El archivo no puede ser procesado. Formato no compatible. Tipos admitidos: .md, .txt, .json, .yaml, .csv."

### Estados Vacíos Específicos
- **Ningún archivo cargado:** "Arrastra un archivo aquí o haz clic para subir tu documentación."
- **Archivo seleccionado:** "Vista previa de tu archivo. Cargar."

### Errores Comunes
- "El archivo no puede ser procesado. Formato no compatible. Tipos admitidos: .md, .txt, .json, .yaml, .csv."
- "El archivo es demasiado grande. El límite es 10MB."

---

## 5. Gestión de Incidencias
- **Objetivo:** Reportar, rastrear y resolver problemas del proyecto
- **Usuario:** Que encuentra un problema y quiere que se aborde
- **Pantallas:**
  - Formulario reporte de incidencia: descripción, severidad, componente afectado, pasos para reproducir
  - Lista de incidencias abiertas y cerradas
  - Detalle de incidencia: cronología, comentarios, resolución
  - Modal para cerrar incidencia con validación
- **Información presentada:** Título, descripción, severidad (baja/alta), componente, reportero, fecha de apertura, estado, cronología de comentarios
- **Acciones disponibles:** Crear incidencia, añadir comentario, cambiar estado, asignar responsable, cerrar incidencia
- **Interacciones con Copilot:** "Crear incidencia: 'Los jugadores se desconectan cada hora'", "¿Cuáles son mis incidencias abiertas?", "Priorizar estas incidencias", "¿Qué causas sugerís para esta incidencia?"
- **Estados vacíos:** "Aún no hay incidencias reportadas. 'Sé el primero en reportar un problema'."
- **Estados de carga:** Lista vacía con acción CTA
- **Errores:** "No se pudo crear la incidencia. Verifique los permisos."

### Estados Vacíos Específicos
- **Primera incidencia:** "Sé el primero en reportar un problema. Describa qué está sucediendo."
- **Todas cerradas:** "No hay incidencias abiertas. ¡Excelente mantenimiento!"

### Errores Comunes
- "No se pudo crear la incidencia. Verifique los permisos."
- "No se pudo actualizar el estado de la incidencia. Intente de nuevo."

---

## 7. Market Intelligence
- **Objetivo:** Investigación de mercado, competencia y tendencias
- **Usuario:** Que quiere entender su posición competitiva y oportunidades
- **Pantallas:**
  - Hallazgos recientes con fuente y fecha
  - Competidores identificados con comparación básica
  - Tendencias de jugadores y modalidades
  - Oportunidades de diferenciación
  - Modelos de monetización observados
- **Información presentada:** Lista de hallazgos con título, fuente, fecha, nivel de confianza, acción sugerida
- **Acciones disponibles:** Filtrar por fecha/tema, nuevo estudio, comparar competidores, guardar hallazgo, exportar reporte
- **Interacciones con Copilot:** "Investigar competidores en [versión]", "¿Qué tendencias hay en [área]?", "Sugerir diferenciadores para mi proyecto", "Analizar viabilidad de este modelo de monetización"
- **Estados vacíos:** "Aún no hay hallazgos. 'Realizar primer estudio de mercado'."
- **Estados de carga:** Cuadros con patrón y indicador
- **Errores:** "No se pudieron cargar hallazgos. Intente de nuevo más tarde."

### Estados Vacíos Específicos
- **Primer estudio:** "Realizar primer estudio de mercado. Seleccione versión y área de interés."
- **Sin hallazgos recientes:** "Realizar nuevo estudio. Los hallazgos se almacenan por 30 días."

### Errores Comunes
- "No se pudieron cargar hallazgos. Intente de nuevo más tarde."
- "No hay hallazgos para los filtros aplicados. Amplíe los criterios de búsqueda."

---

## 8. Business Management y Finanzas
- **Objetivo:** Presupuesto, costos, ingresos y proyecciones financieras
- **Usuario:** Que gestiona la sostenibilidad económica del proyecto
- **Pantallas:**
  - Presupuesto inicial vs. gasto actual
  - Costos fijos y variables desglosados
  - Ingresos y egresos mensuales
  - Proyecciones con escenarios (optimista, realista, pesimista)
  - Punto de equilibrio y horizonte de agotamiento
  - Rentabilidad estimada con supuestos
- **Información presentada:** Totales numéricos con indicadores visuales (verde/ámbar/rojo), tendencia de meses anteriores, supuestos de cada proyección
- **Acciones disponibles:** Actualizar presupuesto, añadir gasto/ingreso, cambiar escenarios, ver detalle de proyección, exportar reporte
- **Interacciones con Copilot:** "Actualizar presupuesto a $X", "¿Por qué mis costos aumentaron?", "Sugerir escenario de proyección", "¿Estoy cerca del punto de equilibrio?", "Exportar reporte financiero"
- **Estados vacíos:** "Aún no hay datos financieros. 'Registra tu presupuesto inicial para comenzar'."
- **Estados de carga:** Tarjetas con skeleton y progreso
- **Errores:** "No se pueden mostrar proyecciones sin datos de presupuesto. Registre su presupuesto inicial."

### Estados Vacíos Específicos
- **Sin presupuesto registrado:** "Registre su presupuesto inicial para comenzar a ver proyecciones."
- **Presupuesto inicial cargado:** "Presupuesto de $X activado. Configure gastos e ingresos para ver proyecciones."

### Errores Comunes
- "No se pueden mostrar proyecciones sin datos de presupuesto. Registre su presupuesto inicial."
- "No se pudo actualizar el presupuesto. Verifique que los valores sean numéricos válidos."

---

## 7. Memoria y Decisiones del Proyecto
- **Objetivo:** Consultar y gestionar el historial de decisiones del proyecto
- **Usuario:** Que quiere recordar decisiones pasadas o entender el contexto actual
- **Pantallas:**
  - Cronología de decisiones con fecha y resultado
  - Decisión seleccionada con detalles y tareas derivadas
  - Búsqueda y filtrado por fecha, tipo, estado
  - Modal para añadir decisión nueva
- **Información presentada:** Cada decisión con: qué, cuándo, quién propuso, quién aprobó, resultado, tareas derivadas, estado de seguimiento
- **Acciones disponibles:** Añadir decisión, editar decisión, filtrar, buscar, exportar historial
- **Interacciones con Copilot:** "¿Qué decidimos sobre la configuración de DPAPI?", "¿Cuáles son mis decisiones pendientes de seguimiento?", "¿Cuál fue el resultado de la decisión X?", "Relacionar esta decisión con tareas actuales"
- **Estados vacíos:** "Aún no hay decisiones registradas. 'Tu primer registro: la creación del proyecto'."
- **Estados de carga:** Lista vacía con acción CTA o skeleton de cronología
- **Errores:** "No se pudo cargar el historial de decisiones. Intente de nuevo."

### Estados Vacíos Específicos
- **Primer decisión:** "Tu primera decisión: ¡creación del proyecto! Agregar detalles opcionales."
- **Sin decisiones recientes:** "Aún no hay decisiones registradas en este proyecto. Agregue la decisión de creación."

### Errores Comunes
- "No se pudo cargar el historial de decisiones. Intente de nuevo."
- "No se pudo guardar la decisión. Verifique que el identificador sea único."

---

## 8. Configuración e Integraciones
- **Objetivo:** Ajustes técnicos y conexiones con herramientas externas
- **Usuario:** Que necesita configurar el entorno técnico del servidor
- **Pantallas:**
  - Configuración del servidor (host, puerto, versión)
  - Integraciones externas (discord, websocket, herramientas de terceros)
  - Permisos y accesos
  - Copias de seguridad y recuperación
  - Actualizaciones y mantenimiento
- **Información presentada:** Configuraciones actuales, estado de conexiones, fecha última actualización, opciones disponibles
- **Acciones disponibles:** Modificar configuración, probar conexión, gestionar permisos, programar copias de seguridad, solicitar actualización
- **Interacciones con Copilot:** "Configurar servidor para [versión]", "¿Cuáles son mis integraciones activas?", "¿Cuándo debo hacer una copia de seguridad?", "Solicitar actualización a [versión]"
- **Estados vacíos:** "Aún no hay configuraciones. 'Iniciar configuración del servidor'."
- **Estados de carga:** Cada sección skeleton con progreso independiente
- **Errores:** "No se pudieron guardar las configuraciones. Verifique los permisos."

### Estados Vacíos Específicos
- **Configuración inicial:** "Bienvenido a la configuración. Siga los pasos para configurar su servidor."
- **Configuración completa:** "Su configuración está actualizada. ¡Todo en orden!"

### Errores Comunes
- "No se pudieron guardar las configuraciones. Verifique los permisos."
- "No se pudo probar la conexión. Verifique la configuración de red y vuelva a intentar."

---