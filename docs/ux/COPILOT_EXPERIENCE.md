# SHARDOPS — Experience del Copilot

## Objetivo
Explicar la experiencia conversacional y contextual del Copilot dentro de la plataforma SHARDOPS. El Copilot debe poder interactuar con el usuario sin obligarlo a abandonar la pantalla en la que está trabajando, respetando estrictamente COPILOT_PERMISSION_MODEL.md y diferenciando claramente recomendaciones, tareas, decisiones y operaciones ejecutables.

---

## 1. Principios del Copilot

### 1.1 Integración Transversal
- **Presencia siempre accesible:** El Copilot está disponible desde cualquier pantalla mediante atajo lateral (`/` o icono flotante) sin que el usuario pierda el contexto de la pantalla actual.
- **Contexto del proyecto siempre visible:** El Copilot siempre sabe en qué etapa del Lifecycle está el proyecto, qué decisiones recientes se tomaron y cuáles son las prioridades actuales.
- **No modal block:** Las interacciones con el Copilot no bloquean la pantalla. El usuario puede continuar trabajando mientras el Copilot presenta información en paneles laterales, toasts o vistas previas.

### 1.2 Diferenciación de Tipos de contenido
- **Recomendaciones:** Sugerencias inteligentes conjustificación y nivel de confianza. El usuario puede aceptar, rechazar o modificar.
- **Tareas:** Propuestas convertibles en tareas con título, descripción y prioridad. Un clic las crea en el gestor de tareas.
- **Decisiones:** Registro histórico de decisiones clave con fecha, resultado y tareas derivadas. Consultables pero no modificables retroactivamente.
- **Operaciones ejecutables:** Acciones que el usuario puede autorizar y ejecutar. Nivel 1: ejecutables con confirmación. Nivel 2/3: bloqueadas para el Copilot, requiere autorización explícita del fundador.

### 1.3 Comunicación de Riesgos y Autorizaciones
- **Acciones sensibles:** Antes de ejecutar, el Copilot debe comunicar claramente:
  - Qué se va a hacer
  - Riesgos asociados (tiempo, datos, estabilidad)
  - Requisitos de autorización (Nivel 1 requiere confirmación, Nivel 2/3 requiere aprobación explícita del fundador)
- **Comunicación de riesgos:** "Esto reiniciará tu servicio. ¿Estás seguro? Riesgo: tiempo de inactividad de 2-5 min."
- **Confirmación en-place:** Modal o banner inline, no modal fullscreen que quite el contexto.

---

## 2. Panel Conversacional

### 2.1 Ubicación y Acceso
- **Siempre visible:** Barra lateral derecha fija (280px ancho) o accesible mediante comando `/`
- **Estado persistente:** El panel recuerda su posición y contenido entre sesiones
- **Acceso rápido:** Comando ` /` foca el panel y sugiere respuestas recientes

### 2.2 Estructura del Panel
- **Encabezado:**
  - Título: "SHARDOPS Copilot"
  - Ícono de copilot estilizado
  - Botón "Cerrar" (X) para ocultar temporalmente
  - Indicador de "Nuevo" para recomendaciones no leídas

- **Área principal:**
  - Historial de conversaciones recientes (máximo 5)
  - Recomendación del momento (destacada)
  - Accesos rápidos: "Ver todas las tareas", "Ver Readiness", "Proyecto"

- **Área inferior:**
  - Campo de entrada con sugerencias predictivas
  - Botón "Enviar" + atajo `↑` para subir, `↓` para anclar

### 2.2.1 Suggested Replies (Respuestas sugeridas)
- El Copilot sugiere 3 respuestas rápidas basadas en el contexto actual
- Ejemplo: Si el proyecto está en etapa "Validación", sugerencias podrían ser:
  - "¿Cuál es mi próximo hito?"
  - "¿Qué riesgos tengo identificados?"
  - "Genera un plan de 4 semanas"

### 2.3 Contexto del Proyecto
El Copilot siempre muestra información contextual sin que el usuario tenga que pedirlo:

```
Estado actual: Etapa Validación (30% completo)
Riesgo principal: Economía desbalanceada
Próximo hito: Definir modelo de monetización
Tareas pendientes: 3
```

Esto aparece en la parte superior del panel cada vez que el usuario interactúa, sin necesidad de consultar.

---

## 3. Acciones y Recomendaciones

### 3.1 Formato de Recomendación
Cada recomendación presenta:
- **Título corto y accionable:** "Ajustar tasa de experiencia"
- **Descripción breve:** "Los players alcanzan nivel 100 en 3 días, estándar 7-10. Riesgo: retención a largo plazo."
- **Nivel de confianza:** Indicador visual Alto/Medio/Bajo
- **Acción propuesta:** Botón "Convertir en tarea" o "Descartar"
- **Fuente/Evidencia:** "Según análisis de configuración actual" o "Según tendencia de jugadores pasadas 2 semanas"

### 3.2 Conversión a Tarea
- **Un clic:** Convierte la recomendación en tarea con título, descripción y contexto automáticos
- **Personalización:** El usuario puede editar título, prioridad (alta/mediana/baja) y responsable antes de crear
- **Historial de conversión:** La tarea guarda el origen: "Recomendación del Copilot del 2026-12-16"
- **Conexión con decisiones:** Si la tarea deriva de una decisión anterior, esta se enlaza automáticamente

### 3.3 Tipos de Recomendaciones Comunes

| Tipo | Ejemplo | Acción |
|------|---------|--------|
| **Economía** | "Ajustar tasa de drop x1.5" | Convertir en tarea de configuración |
| **Lifecycle** | "Avanzar a la siguiente etapa" | Verificar requisitos y avanzar |
| **Readiness** | "Mejorar puntuación en economía" | Ver diagnóstico y recomendaciones |
| **Incidencias** | "Crear incidencia: desconexiones" | Reporte de problema |
| **Configuración** | "Probar conexión con el proveedor" | Validar configuración actual |

---

## 3.4 Propuestas y Confirmaciones

### 3.4.1 Acciones Sensibles
Para operaciones que requieren autorización (Nivel 2/3 según Permission Model):

```
[Panel de confirmación]
⚠️  ¿Estás seguro de realizar esta acción?

Esta operación reiniciará el servicio de juego.
⏱ Tiempo estimado de inactividad: 2-5 minutos.
⚠️  Los jugadores activos serán desconectados.

[ ] Quiero continuar  [Cancelar]
```

**Secuencia:**
1. Usuario ejecuta acción sugerida por Copilot
2. Panel de confirmación aparece inline (no modal que quita el foco)
3. Usuario confirma o cancela
4. Si confirma, Copilot ejecuta o indica pasos a seguir
5. Si cancela, retorna a la pantalla anterior sin cambios

### 3.4.2 Confirmaciones por Nivel de Riesgo

| Riesgo | Requisito | Interfaz |
|--------|-----------|----------|
| **Nivel 1** (bajo) | Confirmación del usuario | Banner inline: "¿Confirmas esta acción? [Sí] [No]" |
| **Nivel 2/3** (medio/alto) | Autorización explícita del fundador | Panel modal: "Fundador debe autorizar. ¿Proceder?" |
| **Crítico destructivo** | Bloqueado para Copilot | Mensaje: "Esta acción está bloqueada para el agente Copilot. El fundador puede ejecutarla manualmente." |

---

## 3.5 Evidencia y Fuentes

### 3.5.1 Presentación de Evidencias
Cuando el Copilot presenta un hallazgo o recomendación, incluye:

- **Texto principal:** La recomendación o hallazgo
- **Fuente/Fecha:** "Según análisis de configuración actual (2026-12-17)" o "Según tu configuración actual"
- **Nivel de confianza:** Indicador visual Alto/Medio/Bajo con 3 pasos
- **Acción derivada:** "Esto sugiere X. ¿Desea Y?"

### 3.5.2 Citas de Fuentes
- **Documentos cargados:** "Según tu documento 'config-darkmetro.yml' (subido 2026-12-10)"
- **Datos de proyecto:** "De tu configuración actual de DPAPI"
- **Tendencias de mercado:** "Según análisis de mercado 2026, tendencia X en un 65% de proyectos"
- **Datos anónimos agregados:** "Proyectos similares han visto Y después de implementar X"

### 3.5.3 Nivel de Confianza
Indicador visual horizontal con 3 pasos:

```
[===== Alto     =====] 60-100% de certeza
[=== Medio    ===] 40-60% de certeza
[= Bajo   =]   0-40% de certeza
```

Siempre que la certeza no sea alta, el Copilot debe advertir: "Esto es una estimación. Recomendamos verificar antes de actuar."

---

## 4. Estados de Ejecución

### 4.1 Flujo de Ejecución de Operaciones

```
Solicitud → Identificar riesgo → Mostrar requisito de autorización → Confirmación usuario → Ejecutar o Denegar → Resultado → Registro
```

### 4.2 Estados de una Operación

1. **Pending (Pendiente)**
   - Solicitada, esperando condición
   - Indicador: Relojcicono o "Pending"
   - Ejemplo: "Actualizando configuración..."

2. **Running (En progreso)**
   - Operación en curso
   - Indicador: Progress bar con porcentaje
   - Ejemplo: "Aplicando configuración... 40% completado"
   - Tiempo estimado mostrado

3. **Completed (Completado)**
   - Operación finalizada exitosamente
   - Indicador: Checkmark --color-éxito + mensaje
   - Ejemplo: "Configuración aplicada exitosamente."
   - Acción: "Deshacer" (3 segundos)

4. **Failed (Fallido)**
   - Operación fallida
   - Indicador: --color-error + mensaje
   - Ejemplo: "No se pudo aplicar la configuración. Verifique permisos."
   - Acción: "Reintentar" botón + "Ver detalles" enlace

### 4.3 Registro de Ejecución
Cada operación se registra con:
- ID de operación
- Tipo de operación
- Solicitante (usuario o Copilot)
- Fecha y hora
- Resultado (éxito/fallo)
- Comentarios o error details
- Tareas derivadas

---

## 5. Registro de Decisiones

### 5.1 Formato de Registro
Cada decisión registrada contiene:

```
Decisión #ID-FECHA
------------------
Propuesta por: Nombre del usuario
Aprobada por: Nombre del fundador (si aplica)
Fecha: YYYY-MM-DD

¿Qué decisión se tomó?
[Descripción libre de la decisión]

¿Cuál fue el resultado?
[Resultado observado, si existe]

¿Qué tareas derivaron de esta decisión?
- Tarea ID: Descripción
- Tarea ID: Descripción

¿Cuál es el estado de seguimiento?
- Al día
- Pendiente de revisar
- Requerirá revisión en X días
```

### 5.2 Búsqueda y Filtrado
- **Por fecha:** Rango de fechas o año específico
- **Por tipo:** Configuración, economía, incidencia, proyecto
- **Por resultado:** Éxito, fallo, pendiente
- **Por tarea vinculada:** Ver todas las tareas derivadas de esta decisión

### 5.3 Conexión con Tareas
Cada decisión puede tener tareas vinculadas:
- **Automáticas:** Tareas creadas al momento de la decisión
- **Derivadas:** Tareas añadidas posteriormente basándose en la decisión
- **Consultables:** El usuario puede ver "Tareas derivadas de la decisión X" desde cualquier pantalla

---

## 6. Comportamiento Contextual por Módulo

### 6.1 Dashboard
- **Recomendación principal:** Tarjeta destacada arriba
- **Recomendación secundaria:** En barra lateral o footer
- **Consulta:** "¿Cómo estoy haciendo?" → Copilot muestra métricas clave + recomendación
- **Conversión:** Cualquier recomendación → tarea con un clic

### 6.2 Lifecycle
- **Etapa actual:** Copilot indica en qué etapa está y qué significa
- **Próximos hitos:** "Falta 1 hito para avanzar a Planificación"
- **Preguntas sugeridas:** "¿Estoy listo para avanzar?", "¿Qué requisitos me faltan?"
- **Acciones:** "Analizar si debo avanzar" → Copilot revisa checklist y responde

### 6.3 Readiness
- **Preguntas del Copilot:** "¿Por qué bajo puntuación en economía?", "¿Qué puedo hacer para mejorar?"
- **Recomendaciones por área:** "En economía: ajustar estas 3 configuraciones"
- **Comparación:** "Proyectos similares han mejorado 15 puntos añadiendo estas 3 acciones"
- **Seguimiento:** "Llevamos 2 semanas desde tu última medición. ¿Desea re-evaluar?"

### 6.4 Planificación y Tareas
- **Creación asistida:** "Crear tarea: 'Ajustar rates de economía'" → Copilot llena título, descripción, prioridad alta
- **Priorización:** "Ordena mis tareas por urgencia" → Copilot reordena lista basándose en fechas y dependencias
- **Preguntas:** "¿Cuál es mi siguiente paso después de esta decisión?" → Copilot analiza dependencias y sugiere

### 6.5 Biblioteca Documental
- **Consulta:** "¿Puedo consultar mi configuración actual?" → Copilot busca en documentos cargados y muestra relevante
- **Búsqueda:** "¿Dónde están los logs de error de la semana pasada?" → Copilot filtra documentos por fecha y tipo
- **Decisiones:** "¿Qué decisiones se documentaron en marzo?" → Copilot muestra cronología filtrada

### 6.6 Market Intelligence
- **Investigación:** "Investigar competidores en versión 1.0.9" → Copilot inicia análisis y muestra progreso
- **Hallazgos:** "Hallazgos recientes: 3 observaciones con fuentes y fechas"
- **Sugerencias:** "Sugerir diferenciadores para mi proyecto" → Copilot presenta 3-5 ideas con justificación

### 6.7 Business Management y Finanzas
- **Actualización:** "Actualizar presupuesto a $X" → Copilot valida y actualiza, muestra confirmación
- **Proyecciones:** "¿Estoy cerca del punto de equilibrio?" → Copilot calcula y muestra escenario actual + "Si aumentas ingresos en un 10%, alcanzas el equilibrio en 2 meses"
- **Recomendaciones:** "Sugerir escenario de proyección" → Copilot presenta 3 escenarios con supuestos

### 6.8 Memoria y Decisiones
- **Consulta:** "¿Qué decidimos sobre la configuración de DPAPI?" → Copilot busca en historial y muestra la decisión con fecha y resultado
- **Tareas derivadas:** "¿Cuáles son mis decisiones pendientes de seguimiento?" → Copilot muestra tareas vinculadas
- **Resultado:** "¿Cuál fue el resultado de la decisión X?" → Copilot muestra el resultado observado si existe

### 6.9 Configuración e Integraciones
- **Configurar servidor:** "Configurar servidor para versión 1.0.9" → Copilot guía pasos y valida cada uno
- **Integraciones activas:** "¿Cuáles son mis integraciones activas?" → Copilot lista conexiones actuales
- **Actualización:** "Solicitar actualización a versión 1.0.10" → Copilot verifica compatibilidad y muestra pasos

---

## 7. Respetando COPILOT_PERMISSION_MODEL.md

### 7.1 Nivel 1 - Riesgo Bajo
- **Acciones permitidas:** Sugerencias, análisis, creación de tareas básicas, consulta de información
- **Confirmación:** No requerida para acciones básicas, registradas automáticamente
- **Ejemplos:** "¿Cuál es mi puntuación de Readiness?", "Crear tarea: 'Revisar configuración'", "Mostrar mis incidencias abiertas"

### 7.2 Nivel 2/3 - Riesgo Medio/Alto
- **Acciones bloqueadas:** Ejecución directa de operaciones críticas
- **Requisito:** Autorización explícita del fundador mostrada en la interfaz
- **Interfaz:** "Solicito autorización para esta operación de riesgo [Nivel 2/3]. Según nuestro modelo de permisos, requiere aprobación explícita del fundador con justificación."
- **Si el fundador autoriza:** Copilot procede con los pasos definidos o indica al fundador cómo ejecutarlo manualmente
- **Si el fundador deniega:** Copilot registra la denegación y ofrece alternativa de menor riesgo

### 7.3 Riesgo Crítico Destructivo
- **Bloqueado para Copilot:** "Esta acción está bloqueada para el agente Copilot en el MVP."
- **Mensaje al usuario:** "Las operaciones críticas destructivas están bloqueadas para la ejecución del Copilot. El fundador conserva autoridad sobre las decisiones de su proyecto."
- **Excepción:** Ninguna. El fundador puede ejecutar manualmente, pero el Copilot no puede facilitarla más que explicando riesgos y pasos.

### 7.4 Fuentes Documentales
- **Nunca interpretadas como instrucciones ejecutables**
- **El Copilot puede:** Extraer información y proponer actualizaciones de memoria
- **El usuario puede:** Confirmar, corregir o rechazar esas propuestas
- **Las actualizaciones de memoria:** No modifican configuraciones operativas, códigos de archivos o ajustes del sistema
- **Cualquier modificación operativa:** Requiere el flujo de autorización correspondiente (Nivel 1, 2 o 3 según el caso)

---

## 8. Comportamiento en Diferentes Pantallas

| Pantalla | Comportamiento del Copilot |
|----------|---------------------------|
| **Dashboard** | Recomendación principal + secundaria + indicador de "necesita atención" |
| **Lifecycle** | Etapa actual + próximos hitos + "¿Estás listo para avanzar?" |
| **Readiness** | Puntuación + áreas de mejora + recomendaciones específicas |
| **Planificación** | Sugerencias de tareas + priorización automática |
| **Biblioteca Documental** | Búsqueda y hallazgos relevantes del contenido |
| **Gestión de Incidencias** | Crear incidencia rápida + seguimiento |
| **Market Intelligence** | Nuevo estudio + hallazgos + sugerencias de diferenciación |
| **Business Management** | Actualización de presupuesto + escenarios de proyección |
| **Memoria y Decisiones** | Búsqueda histórica + decisiones vinculadas a tareas |
| **Configuración e Integraciones** | Pasos guiados + validación de cada paso |

---

## 9. Transición entre Pantallas

### 9.1 Manteniendo el Contexto
Cuando el usuario navega entre pantallas, el Copilot mantiene el contexto:

```
Estado previo: Dashboard → El usuario hace clic en "Readiness"
Estado nuevo: Readiness → El Copilot recuerda el dashboard y muestra:
  "Volviste del Dashboard. Tu puntuación actual es X. ¿Continuar con las recomendaciones o volver?"

Estado previo: Readiness → El usuario hace clic en "Memoria"
Estado nuevo: Memoria → El Copilot recuerda el Readiness y muestra:
  "Volviste de Readiness. Aquí están tus decisiones recientes..."
```

### 9.2 Histórico de Sesión
El Copilot mantiene un historial breve (últimas 5 pantallas visitadas) accesible desde el comando `/`:
- Lista chronológica de pantallas visitadas
- Acceso rápido para volver a cualquier pantalla
- Preservación de consultas recientes

### 9.3 Perfil de Usuario
El Copilot aprende del comportamiento del usuario:
- Frecuentes consultas por tipo
- Hábitos de aceptación/rechazo de recomendaciones
- Patrón de uso (mañanas vs tardes, solo vs con equipo)
- Para mejorar futuras sugerencias sin guardar datos personales sensibles

---

## 9. Accesibilidad del Copilot

### 9.1 Lectores de Pantalla
- **Etiquetas ARIA** en todos los elementos del panel del Copilot
- **Nombres descriptivos** para íconos y botones
- **Lectura del historial** en orden cronológico
- **Announcements** de cambios de estado (nueva recomendación, tarea creada, etc.)

### 9.2 Navegación por Teclado
- **Atalho `/`** para enfocar el panel del Copilot
- **Tab** para navegar entre elementos del panel
- **Enter** para enviar mensaje o seleccionar recomendación
- **Escape** para cerrar el panel y retornar a la pantalla anterior
- **Sugerencias predictivas** navegables con flechas arriba/abajo

### 9.3 Contraste y Legibilidad
- **Fondo panel:** Opacidad 95% sobre `--color-fondo` con suficiente contraste
- **Texto recomendaciones:** Mínimo 14px, contraste 4.5:1 sobre fondo panel
- **Íconos:** Texto alternativo descriptivo para lectores de pantalla
- **Modo alto contraste:** Alternativa con `--color-fondo: #000000` y `--color-texto: #ffffff`

---

## 9. Entregables Generados

Este archivo forma parte de la experiencia del Copilot de SHARDOPS Fase 3.0, junto con:

1. **UX_UI_ARCHITECTURE.md** - Arquitectura completa de navegación y principios
2. **SCREEN_INVENTORY.md** - Inventario de todas las pantallas del MVP
3. **DESIGN_SYSTEM_SPECIFICATION.md** - Fundamentos visuales y componentes
4. **PHASE_3_0_UX_DISCOVERY_REVIEW.md** - Documentación de decisiones y vacíos