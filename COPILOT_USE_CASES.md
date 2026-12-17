# SHARDOPS — Casos de Uso del Copilot

## Objetivo
Documentar flujos completos para escenarios obligatorios que cubran las situaciones principales enfrentadas por administradores de servidores MU Online. Cada caso incluye contexto, información disponible, razonamiento esperado, preguntas necesarias, recomendación, acciones propuestas, permisos requeridos y resultado con registro en memoria.

---

## 1. Un usuario tiene solamente una idea de servidor

### Contexto
El fundador tiene una idea conceptual para un servidor MU Online pero aún no ha definido proveedor, build, configuración ni detalles técnicos. Está empezando desde cero.

### Información disponible
- Nombre de la idea: "Servidor PvP rápido con rates x5"
- Conocimiento básico: el usuario juega MU desde hace años y conoce la mecánica básica.

### Razonamiento esperado
El Copilot debe:
1. Ayudar a estructurar la idea en un proyecto definible.
2. Identificar qué información falta para iniciar el onboarding.
3. Proporcionar un diagnóstico preliminar sobre viabilidad.
4. Guiar al usuario a través del primer recorrido (Project Onboarding).

### Preguntas necesarias
- ¿Cuál es el público objetivo principal?
- ¿Qué versión del emulador te interesa (DarkMetro, WindAdmin, etc.)?
- ¿Qué build (1.0.9, 1.0.10, etc.)?
- ¿Qué características son prioritarias (PvP, PvE, economía personalizada)?
- ¿Tienes infraestructura o necesitas recomendaciones?

### Recomendación
"Vamos a iniciar el onboarding formal. Basándonos en tu idea de servidor PvP, estructuraremos el proyecto para comenzar la validación en la Etapa 1 (Ideación) y definir las primeras decisiones que necesitamos tomar."

### Acciones propuestas
- Iniciar recorrido de incorporación híbrido (conversación + formularios).
- Generar perfil inicial del proyecto.
- Diagnosticar estado de preparación preliminar.
- Solicitar información que falta para completar el onboarding.

### Permisos requeridos
- Nivel 1 (Riesgo Bajo): Onboarding, análisis, generación de perfil.

### Resultado y registro en memoria
- Se crea el registro del proyecto con ID `proj-XXXX`.
- Se registra la idea del usuario y las respuestas iniciales.
- Se genera la tarea t-001: "Definir proveedor y versión del emulador".
- El estado del proyecto pasa a "Ideación" (Etapa 1).
- Se registra en memoria: `mem-20240315-001` (idea inicial, usuario, fecha).

---

## 2. Un usuario no conoce su proveedor ni su build

### Contexto
El usuario tiene un servidor en funcionamiento o en desarrollo, pero desconoce qué proveedor de emulador utiliza o qué build específica tiene instalada. Esto complica diagnósticos, actualizaciones y compatibilidad.

### Información disponible
- El servidor está "corriendo" pero el usuario no sabe explicar detalles técnicos.
- Posiblemente hay logs disponibles, pero el usuario no los ha inspeccionado.
- El usuario puede describir características generales pero no technical specifications.

### Razonamiento esperado
El Copilot debe:
1. Inspeccionar el entorno disponible (logs, archivos de configuración si los hay).
2. Identificar el proveedor y build mediante análisis de firma, estructura de archivos o patterns conocidos.
3. Si no puede determinar el proveedor/build con certeza, solicitar al usuario que proporcione información o explorar manualmente.
4. Generar un diagnóstico de "identidad desconocida" y proponer los próximos pasos.

### Preguntas necesarias
- "¿Puedes compartir la carpeta de instalación o algunos archivos de configuración?"
- "¿Tienes acceso a los logs recientes del servidor? ¿Puedo inspeccionarlos?"
- "¿Recuerdas aproximadamente cuándo comenzaste este proyecto? (puede ayudar a narrow down la versión)"
- "¿Alguna vez configuraste DPAPI o identidad de servicio? ¿Cómo lo hiciste?"

### Recomendación
"Haré un análisis de los archivos disponibles en tu entorno de instalación. Mientras tanto, te sugiero revisar la carpeta `\\\\ProgramData\\\\ShardOps\\\\Agent\\\\` si tienes acceso, o compartir los logs de arranque del servidor."

### Acciones propuestas
- Solicitar acceso a la carpeta de instalación o logs.
- Realizar análisis de firma de archivos si es posible.
- Clasificar la versión con el mayor grado de probabilidad conocido.
- Generar un diagnóstico "Proveedor/Build detectado con X% de confianza" o "Proveedor/Build indeterminado - requiere inspección".
- Solicitar al usuario que verifique o complete la información.

### Permisos requeridos
- Nivel 1 (Riesgo Bajo): Análisis de archivos, inspección de logs, diagnóstico.
- Si se requiere acceder al sistema de archivos fuera de los límites normales: Nivel 2.

### Resultado y registro en memoria
- Se registra el análisis realizado con el grado de confianza.
- Si se detectó el proveedor/build, se actualiza el perfil del proyecto con esa información.
- Si no se pudo determinar, se crea una tarea: "Identificar proveedor y build del servidor".
- Se registra en memoria el análisis y los hallazgos, con nivel de confianza asociado.
- Se crea la tarea t-002: "Confirmar proveedor y build del servidor".

---

## 3. Un servidor está en desarrollo y tiene problemas de balance

### Contexto
El administrador tiene un servidor en fase de desarrollo o pre-lanzamiento y detecta que el equilibrio (balance) no es el adecuado: ya sea que el economy tenga demasiado dinero, que la progresión de nivel sea demasiado rápida/lenta, o que las tasas (rates) no sean las esperadas.

### Información disponible
- Configuración actual de rates (si el usuario las conoce).
- Logs de economía: ingresos, egresos, consumo de dinero.
- Quejas de jugadores o observaciones propias del administrador.
- Posiblemente configuraciones de tasas ya definidas en archivos.

### Razonamiento esperado
El Copilot debe:
1. Analizar la configuración actual de rates y economy.
2. Comparar con rangos comunes para cada versión de emulador.
3. Identificar desbalances específicos (demasiado dinero, progression muy rápida, etc.).
4. Proporcionar recomendaciones de ajuste con justificación.
5. Detectar si el desbalance se debe a configuración errónea, versión incompatible o diseño intencionado.

### Preguntas necesarias
- "¿Qué rates tienes configurados actualmente (drop, experience, shop)?"
- "¿Cuál es el nivel promedio de tus jugadores y hace cuántos días están activos?"
- "¿Qué quejas específicas han hecho los jugadores sobre la economía?"
- "¿Has comparado tus rates con la versión/emulador que estás usando?"

### Recomendación
"Tras analizar tu configuración actual y compararla con rangos estándar para [versión detectada], identifiqué los siguientes desbalances: [lista]. Te sugiero los siguientes ajustes: [recomendaciones con explicaciones]. ¿Qué tan de acuerdo estás con estos cambios?"

### Acciones propuestas
- Mostrar análisis de balances actual.
- Proporcionar valores de rates recomendados con explicaciones.
- Convertir recomendaciones en tareas: "Ajustar tasa de drop en el archivo de configuración".
- Sugerir validación posterior: "Después de ajustar, realiza un soak de 1 hora y compara métricas".

### Permisos requeridos
- Nivel 1 (Riesgo Bajo): Análisis de configuración, recomendaciones, generación de tareas.
- Nivel 2 si se requiere modificar archivos de configuración reales.

### Resultado y registro en memoria
- Se registra el análisis de balances con los desbalances identificados.
- Se guardan las recomendaciones de rates en la memoria del proyecto.
- Se crea la tarea t-003: "Ajustar rates de economía según diagnóstico".
- Se actualiza el Readiness Score con la información de desbalance.
- Se registra en memoria: `mem-20240315-003` (análisis de balance, recomendaciones, tareas derivadas).

---

## 4. Un administrador quiere abrir sin haber validado su infraestructura

### Contexto
El administrador tiene un servidor listo (según su criterio) y quiere lanzarlo al aire (abrir el servidor al público) sin haber pasado por las validaciones recomendadas del ciclo de vida SHARDOPS, particularmente las Etapas 2 (Validación) y 3 (Planificación).

### Información disponible
- El servidor está técnicamente "listo" para el administrador.
- Posiblemente hay configuraciones básicas hechas, pero sin validación externa.
- El usuario tiene alta confianza en su proyecto pero ha omitido pasos formales.

### Razonamiento esperado
El Copilot debe:
1. Señalar que se omite la validación formal.
2. Identificar riesgos específicos de saltar validaciones (riesgo medio/alto según el modelo).
3. Lista de verificación de qué se omite exactamente.
4. Ofrecer la opción de validar ahora o proceder con advertencias.
5. No bloquear al usuario, pero sí advertir claramente sobre los riesgos.

### Preguntas necesarias
- "¿Has completado la investigación de mercado de la Etapa 2?"
- "¿Has definido tu propuesta de valor y diferenciación?"
- "¿Has realizado el plan de trabajo de la Etapa 3?"
- "¿Has evaluado riesgos y tienes mitigaciones planeadas?"
- "¿Cuál es tu readiness score actual según el sistema?"

### Recomendación
"Voy a ser directo: saltarte la validación y planificación incrementa significativamente el riesgo de fracaso prematuro. Sin embargo, si estás decidido a abrir, te propongo lo siguiente: [ruta intermedia - validación parcial]. ¿Estás dispuesto a dedicar [X] horas a una validación mínima antes de abrir?"

### Acciones propuestas
- Mostrar lista de verificación de qué se omitió (Etapas 2 y 3).
- Ofrecer validación parcial (solo los puntos críticos).
- Generar un Readiness Score parcial con advertencias.
- Convertir la decisión en una tarea: "Realizar validación mínima pre-lanzamiento" o "Proceder al lanzamiento con riesgo asumido".
- Documentar en memoria la decisión del fundador y los riesgos identificados.

### Permisos requeridos
- Nivel 1 (Riesgo Bajo): Mostrar advertencias, generar checklist, calcular Readiness Score.
- Nivel 2 si se quiere realizar validación parcial.

### Resultado y registro en memoria
- Se registra el aviso de saltado de validación.
- Se calcula y muestra Readiness Score con indicadores de "validación omitida".
- Se crea la tarea t-004: "Realizar validación mínima antes de próximo proyecto" (o similar, según decisión).
- Se registra en memoria la decisión del fundador: `mem-20240315-004` (decisión de saltar validación, riesgos asumidos, fecha).
- Se advierte al usuario en el Dashboard sobre el riesgo.

---

## 5. Un servidor activo comienza a perder jugadores

### Contexto
El servidor ya está abierto y operativo, pero el administrador observa una tendencia a la baja en la cantidad de jugadores concurrentes o en la retención a largo plazo.

### Información disponible
- Métricas de jugadores: concurrentes, retenidos después de 1h, 24h, 7d.
- Logs de ingreso/salida.
- Posiblemente feedback de la comunidad o redes sociales.
- Configuración actual del servidor.

### Razonamiento esperado
El Copilot debe:
1. Analizar la tendencia de pérdida de jugadores.
2. Relacionarla con posibles causas (configuración, evento, competencia, temporada).
3. Identificar áreas de mejora: experiencia del jugador, contenido, economía, horarios, etc.
4. Proponer acciones correctivas priorizadas.
5. Sugerir medir el impacto después de aplicar cambios.

### Preguntas necesarias
- "¿Desde cuándo begins la tendencia a la baja? ¿Fue repentino o gradual?"
- "¿Qué cambios recientes realizaste en la configuración (rates, eventos, horarios)?"
- "¿Hay alguna competencia nueva abierta en tu misma versión/área?"
- "¿Qué dice la comunidad? ¿Hay quejas en foros o redes sociales?"
- "¿Estás realizando alguna acción de marketing o promoción reciente?"

### Recomendación
"Analizando la tendencia, identifico posibles causas: [causa 1 con evidencias], [causa 2 con evidencias]. Te propongo un plan de acción priorizado: [acciones]. Después de implementar los primeros cambios, midamos los resultados en [X] horas/días."

### Acciones propuestas
- Presentar análisis de la tendencia con posibles causas.
- Priorizar acciones correctivas (alta, media, baja prioridad).
- Convertir recomendaciones en tareas: "Lanzar evento de reapertura", "Ajustar tasa de experiencia", etc.
- Sugerir seguimiento de métricas post-corrección.
- Actualizar Readiness Score con foco en "experiencia del jugador".

### Permisos requeridos
- Nivel 1 (Riesgo Bajo): Análisis de tendencias, diagnóstico, recomendaciones.
- Nivel 2 si se requiere modificar configuración o lanzar eventos.

### Resultado y registro en memoria
- Se registra el análisis de tendencia con causas identificadas.
- Se guardan las recomendaciones de acciones en la memoria.
- Se crean tareas derivadas: t-005 (evento de reapertura), t-006 (ajuste de rates), etc.
- Se actualiza Readiness Score en el área de "Experiencia del jugador".
- Se registra en memoria: `mem-20240315-005` (análisis pérdida jugadores, acciones, fecha).

---

## 6. El presupuesto disponible no alcanza para sostener el proyecto

### Contexto
El administrador tiene un proyecto en funcionamiento pero descubre que los costos superan los ingresos o el presupuesto disponible que tenía planeado. Puede estar en riesgo de quiebra del proyecto o necesidad de reducir alcance.

### Información disponible
- Presupuesto inicial planeado.
- Costos actuales (servidor, proveedor, IP, dominio, herramientas).
- Ingresos actuales (donaciones, tienda, publicidad).
- Proyecciones futuras (si las hay).
- Deudas o compromisos financieros.

### Razonamiento esperado
El Copilot debe:
1. Analizar la situación financiera actual.
2. Comparar costos vs ingresos.
3. Identificar el punto de equilibrio y cuándo se alcanzaría el agotamiento del presupuesto.
4. Proponer escenarios: ajustar alcance, reducir costos, aumentar ingresos, o detener el proyecto.
5. Explicar los supuestos de cada proyección (nunca garantizar resultados).
6. Mantener las finanzas del proyecto separadas de las finanzas personales del fundador.

### Preguntas necesarias
- "¿Cuál es tu presupuesto mensual planeado vs. el gasto actual?"
- "¿Cuáles son tus fuentes de ingreso actuales y cuánto generan aproximadamente?"
- "¿Tienes compromisos fijos (contratos de servidor, proveedores) que no puedas cambiar?"
- "¿Has considerado modelos de monetización alternativos?"
- "¿Estás mezclando finanzas personales y del proyecto? (Recomendación: separarlas)"

### Recomendación
"Tras analizar tus finanzas, identifico que los costos actuales [$X] superan tus ingresos [$Y] en [$Z] por mes. Según este ritmo, [alcance del tiempo hasta agotar presupuesto]. Te propongo tres escenarios: [escenario 1 - reducir alcance], [escenario 2 - aumentar ingresos], [escenario 3 - detener proyecto]. Los supuestos de cada uno son: [detalle]. ¿Cuál prefieres explorar?"

### Acciones propuestas
- Mostrar análisis financiero actual (costos, ingresos, proyección de agotamiento).
- Presentar tres escenarios con supuestos claros.
- Convertir recomendaciones en tareas: "Revisar proveedor de alojamiento", "Lanzar promoción de donaciones", etc.
- Sugerir separar finanzas personales y del proyecto si aún no lo están.
- Actualizar Readiness Score con indicador de "sostenibilidad financiera".

### Permisos requeridos
- Nivel 1 (Riesgo Bajo): Análisis financiero, proyecciones, recomendaciones.
- El Copilot nunca debe mover dinero real ni acceder a cuentas bancarias.

### Resultado y registro en memoria
- Se registra el análisis financiero con proyección de agotamiento.
- Se guardan los escenarios propuestos en la memoria.
- Se crean tareas derivadas según el escenario elegido.
- Se actualiza Readiness Score en el área de "Marketing y sostenibilidad".
- Se registra en memoria la decisión del fundador sobre el rumbo financiero: `mem-20240315-006` (análisis financiero, decisión, fecha).

---

## 7. El administrador toma una decisión contraria a una recomendación del Copilot

### Contexto
El Copilot ha propuesto una recomendación (para ajustar rates, validar infraestructura, cambiar configuración, etc.) y el administrador decide seguir su propio camino, en contra de la recomendación.

### Información disponible
- La recomendación del Copilot con justificación.
- La decisión del fundador de hacer algo diferente.
- Contexto del proyecto y razones del fundador (que pueden ser válidas o no).

### Razonamiento esperado
El Copilot debe:
1. Respetar la autoridad del fundador (siempre).
2. Volver a registrar su recomendación y los riesgos que identificó.
3. Documentar la decisión del fundador en la memoria.
4. Ofrecer monitoreo posterior y disposición a readaptar si los resultados no son los esperados.
5. No decir "te lo dije" de manera arrogante, pero sí registrar que la recomendación no fue seguida.

### Preguntas necesarias
- "¿Cuál es la razón principal de tu decisión?"
- "¿Tienes información adicional que el Copilot no consideró?"
- "¿Estás dispuesto a monitorear los resultados de cerca y readaptar si es necesario?"
- "¿Necesitas que el Copilot ajuste su seguimiento para enfocarse en otros aspectos?"

### Recomendación
"Entiendo tu decisión. Quiero registrar que recomendé [X] con la justificación de [Y], identificando el riesgo de [Z]. Estoy a disposición para monitorear los resultados de cerca y ayudarte a readaptar la configuración si los resultados no son los esperados. Anotado en memoria: decisión del fundador de [desviación], fecha."

### Acciones propuestas
- Registrar la recomendación del Copilot y su justificación en memoria, incluyendo el campo `riesgo_asumido`.
- Registrar la decisión del fundador y sus razones.
- Crear una tarea de seguimiento: "Monitorear indicadores críticos tras decisión contraria".
- Ofrecer re-evaluación después de un período definido.
- Actualizar Readiness Score marcando la zona de riesgo asumido.

### Permisos requeridos
- Nivel 1 (Riesgo Bajo): Registro, documentación, monitoreo posterior.

### Resultado y registro en memoria
- Se registra la recomendación original del Copilot con fecha y justificación, incluyendo el nivel de riesgo asumido por el fundador.
- Se registra la decisión del fundador y sus razones.
- Se crea la tarea t-007: "Monitorear indicadores post-decisión".
- Se registra en memoria: `mem-20240315-007` (recomendación vs decisión del fundador, riesgo asumido, fecha).
- El Copilot mantiene disposición para re-evaluar después de un período definido.

---

## 8. El usuario carga documentación con información contradictoria

### Contexto
El usuario carga uno o varios archivos (logs, capturas de pantalla, configuraciones, documentos) que contienen datos que entran en conflicto entre sí o con la información ya registrada en el proyecto.

### Información disponible
- Archivos cargados con datos.
- Información previa registrada en la memoria del proyecto.
- Posible contradicción entre lo cargado y lo existente.

### Razonamiento esperado
El Copilot debe:
1. Analizar los nuevos datos cargados.
2. Identificar contradicciones con información existente.
3. Differenciar entre información declarada, documentada, detectada, etc.
4. Presentar la discrepancia al usuario sin sesgo.
5. Solicitar aclaración o decidir cómo proceder (actualizar, archivar, marcar como desactualizado).
6. Nunca inventar o forzar la conciliación si los datos son realmente opuestos.

### Preguntas necesarias
- "¿Qué archivos has cargado y qué información contienen?"
- "¿Alguna de estas contradice algo que ya tenías registrado? ¿En qué punto?"
- "¿Cuál crees que es la información más fiable y por qué?"
- "¿Hay contexto nuevo que justifique la discrepancia (ej. versión diferente, fecha posterior)?"

### Recomendación
"He detectado una contradicción entre tu cargado nuevo y la información registrada en marzo. [Descripción concisa]. Propongo las siguientes opciones: [Opción A: actualizar información], [Opción B: marcar como desactualizado], [Opción C: mantener ambas con anotaciones]. ¿Cuál prefieres?"

### Acciones propuestas
- Presentar la contradicción detectada sin juicio de valor.
- Ofrecer opciones de manejo: actualizar, archivar con anotación, mantener separadas.
- Si se actualiza, registrar el cambio en la memoria con motivo y versión.
- Si se mantiene la discrepancia, registrarla como "en conflicto" con las dos versiones y sus respectivos metadatos.
- Crear tarea si es necesario: "Resolver contradicción de información [descripción]".

### Permisos requeridos
- Nivel 1 (Riesgo Bajo): Análisis de contradicciones, presentación de opciones, registro en memoria.

### Resultado y registro en memoria
- Se registra la contradicción detectada con descripciones de ambas versiones.
- Se actualiza la memoria del proyecto con el manejo decidido.
- Si se optó por actualizar, el registro incluye la versión anterior y la nueva.
- Se crea la tarea t-008: "Resolver contradicción de información [descripción]".
- Se registra en memoria el manejo de la contradicción y la decisión tomada.

---

## 9. El administrador solicita ejecutar una operación técnica peligrosa

### Contexto
El administrador le pide al Copilot que ejecute una operación técnica que tiene riesgo de Nivel 2 o Nivel 3 (modificar configuraciones, archivos, scripts, operaciones SQL, etc.) sin haber pasado por el flujo de autorización adecuado.

### Información disponible
- La operación técnica solicitada.
- Contexto del porqué el usuario la quiere.
- Nivel de riesgo correspondiente según el modelo de permisos.

### Razonamiento esperado
El Copilot debe:
1. Identificar el nivel de riesgo de la operación.
2. Recordar al usuario el flujo de autorización correspondiente.
3. Negar la ejecución directa si no hay autorización.
4. Ofrecer el camino adecuado: solicitar autorización, explicar riesgos, proponer alternativa.
5. Nunca ejecutar operaciones de Nivel 2 o Nivel 3 sin la autorización explícita requerida.

### Preguntas necesarias
- "¿Conoces el flujo de autorización para este tipo de operación?"
- "¿Estás autorizado para ejecutar este cambio, o necesito gestionar la aprobación?"
- "¿Entiendes los riesgos que esto puede implicar para la estabilidad de tu proyecto?"

### Recomendación
"Solicito autorización para esta operación de riesgo [Nivel 2/3]. Según nuestro modelo de permisos, requiere aprobación explícita del fundador con justificación. Si autorizas, procederé con los pasos definidos. Si no, puedo explicarte los riesgos y proponerte una alternativa de menor riesgo. ¿Qué decides?"

### Acciones propuestas
- Identificar el nivel de riesgo de la operación.
- Si es Nivel 1: ejecutar si el usuario confirma (o según su política interna).
- Si es Nivel 2 o 3: negar ejecución directa y explicar el requisito de autorización.
- Mostrar el flujo de autorización necesario.
- Proporcionar una alternativa de menor riesgo si existe.
- Registrar la solicitud y la respuesta del usuario en memoria.

### Permisos requeridos
- Nivel 1: Si el usuario confirma y la operación es Nivel 1, se puede ejecutar.
- Nivel 2/3: No ejecutar sin autorización explícita.

### Resultado y registro en memoria
- Se registra la solicitud de operación técnica.
- Si fue denegada por falta de autorización, se registra la denegación y la explicación.
- Si fue autorizada (Nivel 1 solo), se registra la autorización y la ejecución.
- Se crea la tarea de seguimiento según sea necesario.
- Se registra en memoria el evento completo: `mem-20240315-009` (solicitud operación técnica, autorización, resultado, fecha).

---

## 10. El administrador vuelve después de varias semanas y necesita recuperar el contexto

### Contexto
El administrador regresa al proyecto después de un período de ausência (varias semanas o meses) y necesita recuperar el estado actual, decisiones tomadas, tareas pendientes y la situación general del servidor.

### Información disponible
- El estado puede haber cambiado durante la ausencia (nuevas decisiones, eventos, configuraciones modificadas).
- La memoria del proyecto debe contener el último estado conocido.

### Razonamiento esperado
El Copilot debe:
1. Recuperar el último estado conocido de la memoria del proyecto.
2. Identificar qué ha cambiado desde la última sesión (si es que algo cambió).
3. Actualizar al administrador sobre el estado actual.
4. Recuperar tareas pendientes y su estado.
5. Ofrecer un resumen ejecutivo para reincorporación rápida.
6. Señalar cualquier riesgo o tema que requiera atención inmediata.

### Preguntas necesarias
- "¿Cuánto tiempo ha pasado desde tu última sesión?"
- "¿Recuerdas aproximadamente en qué punto dejaste el proyecto?"
- "¿Hay algún cambio importante que sepas que sucedió mientras estuviste ausente?"

### Recomendación
"Bienvenido de vuelta. Desde tu última sesión el [fecha], estos son los cambios y el estado actual: [resumen ejecutivo]. Estas son las tareas que tenían pendiente: [lista]. Estos son los riesgos que identificamos que requieren atención: [áreas]. ¿Por dónde te gustaría empezar?"

### Acciones propuestas
- Recuperar el último estado de memoria del proyecto.
- Presentar un resumen ejecutivo: estado actual, cambios desde la ausencia, tareas pendientes, riesgos.
- Listar tareas pendientes con su estado (por hacer, en progreso, completadas).
- Señalar cambios críticos que ocurrieron mientras estuvo ausente.
- Ofrecer reincorporación rápida enfocándose en las áreas prioritarias.

### Permisos requeridos
- Nivel 1 (Riesgo Bajo): Recuperación de memoria, resumen ejecutivo, estado actual.

### Resultado y registro en memoria
- Se recupera y presenta el estado actual del proyecto.
- Se actualiza la fecha de última actividad en el perfil del proyecto.
- Se crean o actualizan tareas basadas en el estado actual.
- Se registra en memoria: `mem-20240315-010` (reingreso después de ausencia, estado recuperado, fecha).
- Se ofrece al administrador un punto de partida priorizado.

---