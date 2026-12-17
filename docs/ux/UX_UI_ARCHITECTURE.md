# SHARDOPS — Arquitectura UX/UI

## Objetivo
Definir la arquitectura de experiencia de usuario de SHARDOPS antes de diseñar componentes o implementar interfaces. El resultado explica cómo un administrador utiliza SHARDOPS desde su primer ingreso hasta la gestión cotidiana de su servidor. La experiencia transmite profesionalismo, claridad, inteligencia y control.

---

## 1. Principios de UX

### 1.1 Público objetivo y contexto
- El usuario puede tener poca experiencia empresarial o administrativa.
- SHARDOPS debe enseñarle a gestionar profesionalmente sin abrumarlo.
- El administrador toma decisiones que afectan la viabilidad de su proyecto de servidor MU Online.

### 1.2 Directrices clave
- **Mostrar qué sucede, por qué importa y qué debería hacer después.** Cada elemento de la interfaz debe tener propósito y contexto.
- **El Copilot está integrado transversalmente.** No es un módulo separado, sino que está presente en toda la plataforma.
- **No duplicar información entre paneles y conversación.** La información vive en un lugar y se referencia en otro.
- **Evitar dashboards saturados y módulos vacíos.** Mostrar solo lo relevante en cada etapa.
- **No presentar métricas sin significado o evidencia.** Mostrar incertidumbre y fuentes cuando corresponda.
- **Mostrar claramente información desconocida, incompleta o desactualizada.** No fingir que se sabe lo que no se sabe.
- **Diferenciar recomendaciones, tareas, decisiones y operaciones ejecutables.** El usuario debe distinguir qué es sugerencia, qué es acción pendiente, qué es decisión tomada y qué es ejecución.
- **Las acciones sensibles deben comunicar sus riesgos y requisitos de autorización.** Antes de ejecutar algo crítico, la interfaz debe explicar claramente qué se está haciendo y qué se necesita.

### 1.3 Principios de interacción
- **Progresive disclosure:** Información compleja se revela gradualmente a medida que el usuario avanza.
- **Contexto siempre disponible.** El usuario debe saber en qué etapa del proyecto está y qué significa.
- **Errores constructivos.** Los mensajes de error explican qué pasó, por qué importó y qué se puede hacer.
- **Confirmación para acciones sensibles.** Acciones críticas requieren confirmación explícita con comunicación de riesgos.

---

## 2. Identidad Visual

### 2.1 Paleta aprobada
- **Fondo:** Negro profundo y grafito
- **Identidad principal:** Violeta eléctrico y violeta
- **Acentos:** Cian y azul luminoso
- **Elementos secundarios:** Grises graduados, transparencias sutiles

### 2.2 Tipografía
- Familia moderna, limpia y legible
- Tamaños escalonados para jerarquía visual
- Contraste adecuado sobre fondos oscuros (WCAG AA mínimo)
- Títulos más grandes y pesados, texto cuerpo más ligero

### 2.3 Elementos visuales
- **Paneles:** Oscuros con profundidad y transparencias sutiles, nunca planos puros
- **Iconografía:** Geométrica minimalista, significado claro, sin decoración innecesaria
- **Botones:** Contorno o relleno conestado claro, suficiente contraste
- **Formularios:** Etiquetas claras, campos distinguidos, validación en contexto
- **Tablas:** Franjas alternadas, highlights en fila seleccionada, columnas reordenables
- **Tarjetas:** Sombra suave, esquina ligeramente redondeada, contenido estructurado

### 2.4 Restricciones visuales
- **Ninguna estética de videojuego.** Sin neón excesivo, sin elementos que parezcan de juego.
- **Sin elementos decorativos sin utilidad.** Cada elemento visual debe tener propósito funcional.
- **Sin paneles anidados innecesarios.** Profundidad máxima de 2 niveles de anidamiento.
- **Sin saturación visual.** Espacio en blanco intencional, grupos máximo de 3 elementos relacionados.
- **Legibilidad.** Tipografía nunca menor a 12px en cuerpo, contraste WCAG AA sobre fondos oscuros.

---

## 3. Arquitectura de Navegación

### 3.1 Navegación Principal (siempre visible en desktop)
1. **Dashboard** - Estado general y acciones rápidas
2. **Mi proyecto** - Perfil y configuración del proyecto actual
3. **Lifecycle** - Etapas del ciclo de vida del servidor
4. **Inteligencia** - Copilot, recomendaciones, análisis
5. **Mercado** - Investigación de mercado y competencia
6. **Finanzas** - Presupuesto, costos, proyecciones
7. **Documentación** - Biblioteca de archivos y registros
8. **Configuración** - Ajustes y integraciones

### 3.2 Navegación Secundaria (contextual, aparece según etapa)
- Etapa actual del Lifecycle
- Prioridades activas
- Riesgos identificados
- Tareas críticas

### 3.3 Acceso Global
- **Copilot:** Accesible desde cualquier pantalla mediante atajo lateral o comando `/`
- **Notificaciones:** Ícono de badge con contador, observable desde cualquier lugar
- **Búsqueda:** Acceso rápido para encontrar proyectos, documentos, decisiones

### 3.4 Identificación y Selección de Proyecto
- **Selector persistente:** Siempre visible en la cabecera, muestra nombre del proyecto, etapa actual y acceso rápido
- **Cambio de proyecto:** Modal ligero que lista proyectos del usuario sin recargar la página
- **Nuevo proyecto:** Wizard de incorporación al hacer clic en "+"

### 3.5 Jerarquía de Pantallas
```
Nivel 1 (siempre visible): Header con selector de proyecto, notificaciones, acceso Copilot
Nivel 2 (según contexto): Navegación principal, Dashboard principal
Nivel 3 (profundo): Módulos específicos, formularios, vistas detalladas
```

---

## 4. Experiencia de Onboarding

### 4.1 Recorrido Inicial
1. **Bienvenida y creación del proyecto.**
   - Pregunta nombre del servidor y tipo
   - Opciones rápidas: "Mi primer servidor", "Estoy migrando", "Tengo experiencia"
   
2. **Identidad del servidor.**
   - Proveedor: DarkMetro, WindAdmin, otros (campo libre)
   - Versión y build: Campo con selecciones comunes + "Otra versión"
   - Etapa del proyecto: Ideación, Validación, Planificación, Desarrollo, Preparación, Operación
   - Objetivos y características: Checklist rápido con 3-5 opciones principales

3. **Etapa del proyecto.**
   - Sitúa al usuario en el ciclo de vida
   - Explica qué significa esa etapa y qué viene después
   - No requiere completar todos los campos al inicio

4. **Objetivos y características.**
   - Máximo 3 objetivos prioritarios de una lista curada
   - Características marcadas: PvP, PvE, economía personalizada, etc.

5. **Infraestructura y herramientas.**
   - Pregunta si tiene servidor propio o necesita recomendaciones
   - Herramientas existentes: Lista de verificación de 5 elementos comunes

6. **Datos conocidos y desconocidos.**
   - Explicitamente: "Puedes declarar información desconocida. Los datos pendientes no bloquearán el proceso."
   - Campo para indicar qué se sabe y qué se desconoce

7. **Diagnóstico inicial.**
   - Resumen automático basado en las respuestas
   - "Tu proyecto está en la etapa X. Y recomendaciones inmediatas."

8. **Presentación del primer plan de desarrollo.**
   - Plan breve de 3 pasos alineados con la etapa actual
   - "Primero: Validar configuración. Segundo: Definir economía. Tercero: Establecer prioridades."

### 4.2 Alternancia Conversación/Formularios
- **Nunca repetir información.** Si el usuario ya dijo algo en conversación, el formulario no lo vuelve a pedir. Se muestra: "Ya indicaste que tu objetivo es X, ¿confirmamos?"
- **Formularios progresivos.** Un paso a la vez, con "Siguiente" y "Retroceder", nunca todas las pantallas llenas simultáneamente.
- **Conversación como atajo.** El usuario puede responder en cualquier momento y los datos se guardan en el perfil.
- **Contexto preservado.** Si el usuario abandona el onboarding y regresa, muestra dónde se quedó y qué falta por completar.

---

## 5. Dashboard Principal

### 5.1 Jerarquía Visual
1. **Estado general del proyecto** - Tarjeta superior destacada
2. **Etapa del Lifecycle** - Inmediatamente debajo, con indicador de progreso
3. **Readiness y riesgos** - Dos columnas laterales o tarjetas intercaladas
4. **Prioridades** - Lista numerada o tarjetas de estado alto/medio/bajo
5. **Actividad reciente** - Panel compacto con últimas acciones
6. **Tareas pendientes** - Máximo 3 visibles, "Ver todas" para lista completa
7. **Recomendaciones del Copilot** - Barra lateral derecha o tarjeta inferior
8. **Acciones principales** - Botones principales destaquen (no más de 4)

### 5.2 Lo que ve un administrador nuevo
- Dashboard simplificado con solo: etapa actual, 2-3 prioridades, 1 riesgo principal, 1 tarea pendiente
- Copilot introducido como "Tu gerente inteligente" con una recomendación de bienvenida
- Información oculta o condensada: finanzas detalladas, configuraciones complejas, historial largo

### 5.3 Qué cambia cuando el proyecto madura
- Más módulos visibles en el dashboard
- Más prioridades y tareas en la lista
- Más recomendaciones del Copilot con mayor especificidad
- Acceso a métricas detalladas (finanzas, estadísticas de jugadores)
- Más opciones de acción y configuración

### 5.3 Evitar mostrar todos los módulos simultáneamente
- **Principio:** Mostrar solo lo relevante para la etapa actual
- **Comportamiento:** Los módulos se "despliegan" según la etapa del Lifecycle
- **Ejemplo:** En etapa "Ideación", no mostrar módulos de "Operación y crecimiento"; en etapa "Operación", ocultar opciones de "Validación inicial"

---

## 6. Experiencia del Copilot

### 6.1 Panel Conversacional
- **Siempre accesible:** Barra lateral derecha fija o comando `/copilot`
- **Contexto del proyecto:** El Copilot siempre sabe en qué etapa está, qué proyecto es y qué decisiones recientes se tomaron
- **Modo "suspensión":** El usuario puede "ocultar" el Copilot temporalmente, pero el contexto se conserva

### 6.2 Acciones y Recomendaciones
- **Recomendaciones contextuales:** Basadas en la etapa actual, riesgos identificados, prioridades
- **Formato:** Tarjeta o banner con título, descripción breve y acción propuesta
- **Convertir en tarea:** Un clic convierte la recomendación en tarea con el contexto preservado
- **Historial:** El Copilot recuerda decisiones anteriores y puede responder "¿Qué decidimos sobre X hace dos semanas?"

### 6.3 Propuestas convertibles en tareas
- **Un clic:** Convertir recomendación en tarea con título, descripción y contexto automáticos
- **Edición:** El usuario puede modificar título, prioridad, responsable antes de crear
- **Historial de conversión:** La tarea guarda el origen (recomendación del Copilot en fecha X)

### 6.4 Resultados de investigaciones
- **Evidence cards:** Cuando el Copilot investiga, muestra hallazgos con fuente y fecha
- **Cita fuentes:** "Según análisis de mercado (2026-12)..." o "Según tu configuración actual..."
- **Nivel de confianza:** Indicador visual (alto/medio/bajo) en los hallazgos

### 6.5 Confirmaciones y autorizaciones
- **Acciones sensibles:** Requieren confirmación en-place (no modal modal separado)
- **Comunicación de riesgos:** "Esto reiniciará tu servicio. ¿Estás seguro? Riesgo: tiempo de inactividad de 2-5 min."
- **Flujo:** Botón "Confirmar" → Explicación breve de riesgos → Ejecución
- **Historial de autorizaciones:** Registradas y visibles en el perfil del proyecto

### 6.6 Estados de ejecución
- **Pending:** Solicitada, esperando condición
- **Running:** En progreso, indicador de progreso
- **Completed:** Finalizada con resultado
- **Failed:** Con explicación del error y sugerencia de siguiente paso

### 6.7 Registro de decisiones
- **Panel lateral "Decisiones":** Lista cronológica de decisiones clave
- **Cada entrada:** Qué decisión, cuándo, quién propuso, quién aprobó, resultado
- **Conexión con tareas:** Cada decisión vinculada a tareas derivadas
- **Búsqueda y filtrado:** Por fecha, tipo, estado, proyecto

### 6.8 Comportamiento contextual en módulos
- **Dashboard:** Copilot muestra recomendación principal + 1 secundario
- **Lifecycle:** Copilot indica etapa actual y próximos hitos
- **Readiness:** Copilot señala áreas con menor puntuación y por qué
- **Planificación:** Copilot muestra progreso y siguientes pasos naturales
- **Documentación:** Copilot puede citar documentos relevantes para la situación actual

### 6.9 Respetar COPILOT_PERMISSION_MODEL.md estrictamente
- **Nivel 1 (riesgo bajo):** Acciones sugeribles sin autorización previa, registradas automáticamente
- **Nivel 2/3 (riesgo medio/alto):** Requiere autorización explícita antes de ejecutar, comunicada en la interfaz
- **Riesgo crítico destructivo:** Bloqueado para ejecución del Copilot en el MVP. La interfaz comunica: "Esta acción está bloqueada para el agente Copilot. El fundador puede ejecutarla manualmente."
- **Fuentes documentales:** Nunca interpretadas como instrucciones ejecutables. El Copilot puede recomendar basándose en ellas, pero la ejecución requiere autorización.

---

## 7. Módulos del MVP

### 7.1 Dashboard
- **Objetivo:** Vista general del estado del proyecto con acceso rápido a acciones principales
- **Usuario:** Administrador que necesita panorama general rápidamente
- **Pantallas:**
  - Dashboard principal (ver arriba)
  - Modo edición (para configurar qué muestra el dashboard)
- **Información presentada:** Etapa, prioridades, riesgos principales, tareas próximas, recomendación del Copilot
- **Acciones disponibles:** Ver todas las tareas, ver todas las recomendaciones, abrir Copilot, cambiar etapa
- **Interacciones con Copilot:** Recomendación principal, convertir en tarea, consultar sobre situación
- **Estados vacíos:** "No hay tareas pendientes", "No hay riesgos identificados", "Bienvenido - completa el onboarding para ver más"
- **Estados de carga:** Esqueleto con indicador de "cargando configuración del proyecto"
- **Errores:** "No se pudo cargar el estado del proyecto. Verifique la conexión o reinicie sesión."

### 7.2 Lifecycle
- **Objetivo:** Visualizar y gestionar la etapa actual del proyecto
- **Usuario:** Que quiere entender dónde está su proyecto y qué viene después
- **Pantallas:**
  - Etapa actual con descripción y duración estimada
  - Hitos y próximas fechas límite
  - Transiciones posibles a siguientes etapas
  - Checklist de requisitos para avanzar
- **Información presentada:** Etapa actual, duración, requisitos para avanzar, próximos hitos, historial de etapas pasadas
- **Acciones disponibles:** Avanzar etapa (si se cumplen requisitos), retrocesar, ver historial, editar etapa
- **Interacciones con Copilot:** "¿Cuál es mi siguiente hito?", "¿Qué necesito para avanzar a la siguiente etapa?", "Analiza si estoy listo para avanzar"
- **Estados vacíos:** "Aún no has definido tu etapa. Completa el onboarding."
- **Estados de carga:** Indicador de "cargando ciclo de vida del proyecto"
- **Errores:** "No se pudo determinar la etapa actual. Verifique la configuración del proyecto."

### 7.3 Readiness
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
- **Errores:** "No hay suficientes datos para calcular Readiness. Registra más decisiones y configuraciones."

### 7.4 Planificación y Tareas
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

### 7.5 Biblioteca Documental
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

### 7.6 Gestión de Incidencias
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

### 7.7 Market Intelligence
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
- **Estados de carga Cuadros con patrón y indicador**
- **Errores:** "No se pudieron cargar hallazgos. Intente de nuevo más tarde."

### 7.8 Business Management y Finanzas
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

### 7.8 Memoria y Decisiones del Proyecto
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

### 7.9 Configuración e Integraciones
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

---

## 8. Responsive y Accesibilidad

### 8.1 Desktop (principal)
- Layout de 12 columnas
- Sidebar fijo o colapsable
- Modales y paneles laterales con anima suaves
- Navegación completa con teclado

### 8.2 Tablet
- Layout de columnas flexibles (2-3 columns)
- Sidebar colapsable a ícono
- Toques táctiles optimizados
- Mismo contenido, disposición adaptada

### 8.3 Mobile
- Layout de columna única
- Menú hamburguesa
- Accesos rápidos táctiles
- Contenido esencial prioritario

### 8.4 Accesibilidad
- **Contraste:** WCAG AA mínimo sobre fondos oscuros (al menos 4.5:1 para texto normal, 3:1 para grande)
- **Legibilidad:** Tamaño de texto mínimo 16px en cuerpos esenciales
- **Navegación por teclado:** Tab order lógico, Accesskey para acciones principales
- **Lectores de pantalla:** ARIA labels en todos los elementos interactivos, roles apropiados
- **Enfoque visible:** Indicador de focus claro y distinguible
- **Reducir movimiento:** Opción para reducir animaciones para usuarios con vestibular disorders

---

## 9. Sistema de Diseño

### 9.1 Colores y Tokens
- **Variables CSS definidas:**
  ```css
  :root {
    --color-fondo: #0a0a0f;
    --color-grafito: #1a1a2e;
    --color-violeta: #9b59b6;
    --color-violeta-electrico: #a259ff;
    --color-cian: #00d4ff;
    --color-azul-luminoso: #4ecdc4;
    --color-superficie: #16213e;
    --color-superficie-hover: #1e2d4b;
    --color-texto: #e0e7ff;
    --color-texto-secundario: #a5b1cd;
    --color-éxito: #47d147;
    --color-advertencia: #ffd60a;
    --color-error: #ff4d4d;
    --radio-borde: 4px;
    --sombra-superficie: 0 4px 12px rgba(0,0,0,0.4);
    --sombra-acción: 0 2px 8px rgba(0,0,0,0.3);
  }
  ```

### 9.2 Tipografía
- **Fuente principal:** Inter o Roboto
- **Tamaños escalados:**
  - `--font-xs: 12px`
  - `--font-sm: 14px`
  - `--font-md: 16px`
  - `--font-lg: 18px`
  - `--font-xl: 20px`
  - `--font-xxl: 24px`
  - `--font-xxxl: 32px`

### 9.3 Espaciado
- **Sistema de 8px:** 0, 4, 8, 12, 16, 20, 24, 32, 40, 48, 64
- **Espaciado entre componentes:** 16px estándar
- **Espaciado dentro de componentes:** 8px estándar

### 9.4 Bordes y Radios
- `--radius-sm: 4px`
- `--radius-md: 8px`
- `--radius-lg: 12px`
- Bordes visibles only cuándo estado activo/focus

### 9.5 Elevación y Profundidad
- **Sombras de superficie:** 0 2-8px rgba(0,0,0,0.3) según altura
- **Sombras de acción:** 0 2-4px rgba(0,0,0,0.2) para botones y elementos interactivos
- **Z-index stacking:** 6 capas definidas para superposición de modales, navbars, tooltips, etc.

### 9.6 Iconografía
- Conjunto propio pero compatible con Font Awesome 6
- Línea única de significado: configuración, alerta, éxito, error, jugador, servidor, dinero, documentación, mapa, tareas, calendario, búsqueda
- Tamaños: 16px, 20px, 24px, 32px
- Estilo: relleno para fondos oscuros, trazo para fondos claros (aunque SHARDOPS es oscuro siempre)

### 9.7 Botones
- **Estados:** Normal, hover, focus, active, disabled
- **Estilos:** Primario (violeta eléctrico), Secundario (contorno violeta), Peligro (error/rojo), Enlace (cian)
- **Altura:** 32px estándar, 40px para primarios grandes
- **Radio de borde:** 4px estándar

### 9.8 Formularios
- **Etiquetas:** Arriba flotante o alineadas a la izquierda
- **Campos:** 44px mínimo altura táctil, borde 1px enfocado con color de primary
- **Validación:** Texto de error debajo del campo, color error(--color-error)
- **Grupos de campos:** Borde combinado 1px, radio 4px

### 9.8 Tablas
- **Filas:** Alternadas --color-superficie y transparente
- **Hover:** --color-superficie-hover
- **Selección:** --color-violeta con opacity 0.15
- **Paginado:** 10/25/50 registros por página, controles next/previous
- **Ordenamiento:** Flecha up/down en encabezado de columna

### 9.9 Tarjetas
- **Sombra:** --sombra-superficie
- **Radio:** --radius-md
- **Padding:** 16px estándar
- **Acciones:** Botones o enlaces en pie de tarjeta, derecho o izquierda

### 9.10 Gráficos
- **Paleta propia de SHARDOPS:** Violeta, cian, azul luminoso sobre fondos oscuros
- **Tipos:** Barras horizontales, líneas de tendencia, pastel para proporciones
- **Datos:** Siempre con fuente y fecha

### 9.11 Modales y Paneles Laterales
- **Modales:** Fondo oscuro semi-transparente, contenido con --radius-lg, botón close (X) y acciones
- **Paneles laterales:** Fijo o colapsable, altura máxima 80vh, scroll interno
- **Animación:** 225ms ease para apertura/cerrado

### 9.12 Estados y Feedback
- **Loading:** Skeleton spinner, progress bar para operaciones > 2s
- **Success:** Toast con --color-éxito, auto-cerrar 3s, botón "Deshacer"
- **Error:** Toast con --color-error, permanencia 5s, acción "Reintentar"
- **Success inline:** --color-éxito en texto, checkmark icon

### 9.13 Componentes Reutilizables
- **Composición:** Los componentes se construyen con tokens definidos
- **Documentación:** Cada componente tiene historia de Storybook/documento asociado
- **Variantes:** Estados múltiples (normal, hover, disabled, error) documentados
- **Consumo:** Importados como módulos ES6, tree-shakable

---

## 10. Entregables Generados

Este archivo forma parte de la arquitectura UX completa de SHARDOPS Fase 3.0, junto con:

1. **SCREEN_INVENTORY.md** - Inventario de pantallas y estados del MVP
2. **DESIGN_SYSTEM_SPECIFICATION.md** - Fundamentos visuales y componentes conceptuales
3. **COPILOT_EXPERIENCE.md** - Experiencia conversacional y contextual del Copilot
4. **PHASE_3_0_UX_DISCOVERY_REVIEW.md** - Documentación de decisiones y vacíos