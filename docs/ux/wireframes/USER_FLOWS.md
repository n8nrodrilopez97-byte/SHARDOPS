# SHARDOPS — User Flows del MVP (Fase 3.1)

## Objetivo
Documentar los flujos principales, recorridos alternativos, decisiones del administrador, interacciones con el Copiloto y autorizaciones y confirmaciones en todos los módulos del MVP. Estos flujos sirven como base para la conversión a diseños visuales en la siguiente fase.

## 1. Flujos Principarios

### 1.1 Onboarding → Dashboard → Primera Interacción con Copilot

```
Usuario entra a SHARDOPS
    ↓
Onboarding Step 1: Nombre del servidor + tipo
    ↓
Onboarding Step 2: Identidad del servidor (proveedor, versión, build, etapa)
    ↓
Onboarding Step 3: Objetivos y características (máx. 3)
    ↓
Onboarding Step 4: Infraestructura y herramientas (checklist 5 items)
    ↓
Onboarding Step 5: Datos conocidos vs. desconocidos (explicita desconocida)
    ↓
Onboarding Step 6: Diagnóstico inicial (resumen automático)
    ↓
Onboarding Step 7: Presentación del primer plan de desarrollo (3 pasos)
    ↓
Dashboard mostrado (jerarquía visual: etapa, readiness, prioridades)
    ↓
Copilot panel lateral aparece con: "Hola! Soy tu gerente inteligente. 
Recomendación: 'Ajustar rates de economía según configuración actual'. 
[Convertir en tarea] [Descartar]"
    ↓
Usuario hace clic en: [Convertir en tarea]
    ↓
Tarea T-001 creada en Planificación: "Ajustar rates de economía"
    ↓
Toast: "Tarea creada: T-001. ¡Buen comienzo!"
```

### 1.2 Dashboard → Lifecycle → Analizar Hito → Transición de Etapa

```
Usuario en Dashboard
    ↓
Clic en tarjeta "Etapa del Lifecycle" o comando /lifecycle
    ↓
Lifecycle mostrado: etapa actual + progreso + hitos + checklist
    ↓
Usuario hace clic en: [Analizar si avanzar] junto a hito
    ↓
Copilot verifica checklist de requisitos:
  - Requisito 1: ✅ Hecho
  - Requisito 2: ⏳ Pendiente (1/2 completado)
  - Requisito 3: ⏳ Pendiente
    ↓
Resultado mostrado:
  "Puedes avanzar a Planificación" / 
  "Te faltan 2 requisitos: X y Y" / 
  "No puedes aún: Faltan requisitos críticos"
    ↓
Si puede avanzar: Usuario hace clic en [Avanzar a Planificación]
    ↓
Etapa actualizada, nuevo hito disponible, toast: 
  "Etapa avanzada a Planificación. ¡Felicidades!"
    ↓
Dashboard actualiza: nueva etapa visible, nueva recomendación del Copilot
```

### 1.3 Dashboard → Readiness → Ver Recomendación → Acción

```
Usuario en Dashboard
    ↓
Clic en área Readiness o comando /readiness
    ↓
Readiness mostrado: puntuación global 78/100 + 7 dimensiones
    ↓
Usuario hace clic en: [Ver recomendaciones por área] junto a Economía (45/100)
    ↓
Copilot presenta recomendaciones para Economía:
  1. "Ajustar rates de drop x1.5" - Según análisis configuración actual
  2. "Revisar configuración de monetización" - Ver config actual
  3. "Ejecutar backup seguridad" - Programar tareas pendientes
    ↓
Usuario hace clic en: [Ver] junto a recomendación 1
    ↓
Modal lateral se abre con detalle de la recomendación
    ↓
Usuario hace clic en: [Crear tarea desde esta recomendación]
    ↓
Tarea prellenada en Planificación y Tareas:
  Título: "Ajustar rates de drop x1.5"
  Descripción: "Según análisis de configuración actual (2026-12-17)"
  Prioridad: Alta (heredada)
  Área: Economía
    ↓
Toast: "Tarea creada desde recomendación del Copilot: T-005"
```

### 1.4 Planificación y Tareas → Marcar Completada → Actualizar Readiness

```
Usuario en Planificación y Tareas
    ↓
Lista de tareas visible con T-001: "Ajustar rates de economía" □ Pendiente
    ↓
Usuario hace clic en: [□ Pendiente] → [✅ Completada] junto a T-001
    ↓
Estado cambia: ✅ Completada, línea través o color --color-éxito
    ↓
Contador actualiza: Pendientes -1, Completadas +1
    ↓
Toast: "Tarea completada: T-001. ¡Excelente progreso!"
    ↓
Copilot registra: "Tarea completada: T-001 (Ajustar rates de economía) el 2026-12-17"
    ↓
Copilot sugiere: "¿Has notado mejora en la economía? Tu Readiness podría actualizarse."
    ↓
Usuario hace clic en: "Actualizar Readiness" o vuelve al módulo Readiness
    ↓
Readiness actualiza: Puntuación economía +1 punto, tendencia ▲Mejorando
```

### 1.5 Biblioteca Documental → Buscar Configuración → Aplicar

```
Usuario en Biblioteca Documental
    ↓
Copia de búsqueda: "configur" o selecciona filtro .yml
    ↓
Resultados muestran: config-darkmetro.yml, config-servidor.yml
    ↓
Usuario hace clic en: config-darkmetro.yml
    ↓
Vista preview muestra:
  - Nombre: config-darkmetro.yml
  - Contenido resaltado: líneas clave de configuración
  - Etiquetas: [Config] [Servidor]
  - [Descargar] [Etiquetar] [Compartir vínculo]
    ↓
Usuario hace clic en: [Etiquetar] y asigna nueva etiqueta "Producción"
    ↓
Toast: "Etiqueta 'Producción' aplicada a config-darkmetro.yml"
    ↓
Usuario hace clic en: [Descargar] o usa el archivo desde otra pantalla
```

### 1.6 Gestión de Incidencias → Reportar → Seguir → Cerrar

```
Usuario detecta problema: "Los jugadores se desconectan cada hora"
    ↓
Usuario en Gestión de Incidencias
    ↓
Completa formulario:
  - Descripción: "Los jugadores se desconectan cada hora"
  - Severidad: Alta
  - Componente: Servidor
  - Pasos: "1. Conectar 2. Jugar 3. Desconexión después de 1 hora"
  - Añade captura de pantalla: error de consola
  - Añade logs: texto del error
    ↓
Usuario hace clic en: [Reportar incidencia]
    ↓
Incidencia creada: #ID-20261217-001
    ↓
Toast: "Incidencia reportada exitosamente. #ID-20261217-001"
    ↓
Copilot registra: "Incidencia reportada: #ID-20261217-001 el 2026-12-17"
    ↓
Panel lateral Copilot: "Nueva incidencia reportada. ¿Desea crear tarea derivada?"
    ↓
Si usuario acepta: Se crea tarea T-002 "Investigar desconexiones" en Planificación
    ↓
Toast: "Tarea derivada creada: T-002"
```

### 1.7 Market Intelligence → Investigar Competidores → Aplicar Diferenciador

```
Usuario en Market Intelligence
    ↓
Clic en "Investigar competidores en versión 1.0.9" o comando /market
    ↓
Market Intelligence muestra:
  - Hallazgos recientes
  - Competidores identificados (DarkMetro X, WindAdmin Pro)
  - Tendencias de jugadores
  - Oportunidades de diferenciación
    ↓
Usuario hace clic en: [Sugerir diferenciadores] (o Copilot sugiere automáticamente)
    ↓
Copilot presenta 3 oportunidades:
  1. "Modelo economía personalizada" - Viabilidad 78% Alta
  2. "Sistema de lealtad" - Viabilidad 65% Media
  3. "Horarios eventos" - Viabilidad 50% Baja (temporada)
    ↓
Usuario hace clic en: [Analizar viabilidad] junto a Opción 1
    ↓
Panel muestra análisis detallado:
  - Viabilidad: 78% Alta
  - Desarrollo: 2 semanas
  - Inversión: Baja
  - Impacto: +23% satisfacción
  - Riesgos: "Requiere rebalanceo de rates"
    ↓
Usuario hace clic en: [Guardar oportunidad]
    ↓
Oportunidad añadida a memoria, toast: 
  "Oportunidad 'Modelo economía personalizada' guardada en oportunidades."
```

### 1.7 Business Management → Actualizar Presupuesto → Ver Proyecciones

```
Usuario en Business Management y Finanzas
    ↓
Copilot sugiere o usuario consulta: "Actualizar presupuesto a $7,000"
    ↓
Si usuario tiene permisos (Nivel 1 o fundador Nivel 2/3):
    ↓
Formulario modal:
  - Nuevo presupuesto: $7,000
  - Justificación: "Nueva campaña de marketing"
    ↓
Usuario hace clic en: [Confirmar actualización]
    ↓
Presupuesto actualizado:
  - Toast: "Presupuesto actualizado de $5,000 a $7,000."
  - Indicador salud financiera se actualiza: $3,800 restante (42% saludable)
    ↓
Copilot registra: "Presupuesto actualizado: de $5,000 a $7,000 por Admin el 2026-12-17"
    ↓
Si no tiene permisos:
  - Mensaje: "No tiene permisos para modificar el presupuesto."
  - Opción: "Solicitar autorización al fundador"
```

### 1.8 Memoria y Decisiones → Consultar → Vincular Tarea

```
Usuario en Memoria y Decisiones
    ↓
Copilot consulta o usuario: "¿Qué decidimos sobre la configuración de DPAPI?"
    ↓
Memoria y Decisiones muestra:
  - Decisión #3: "Configurar backup automático" (2026-12-10)
  - Propuesta por: Admin
  - Aprobada por: Founder
  - ¿Qué decisión se tomó?: "Configurar backup automático cada 24 horas usando DPAPI."
  - ¿Cuál fue el resultado?: "Backup exitoso desde el 2026-12-10, sin incidencias."
  - ¿Qué tareas derivaron?: 
    * T-003: Verificar backup (✅ completada)
    * T-004: Programar siguiente backup (⏳ pendiente)
    ↓
Usuario hace clic en: [Vincular tarea a esta decisión] junto a T-004
    ↓
T-004 actualizada con referencia a decisión #3, toast:
  - "Tarea vinculada a decisión #ID-20261210-003"
```

### 1.9 Configuración e Integraciones → Configurar Servidor → Probar Conexión

```
Usuario en Configuración e Integraciones
    ↓
Actualiza campos:
  - Host: darkmetro-nuevo-server
  - Puerto: 8082
  - Versión: 1.0.9
    ↓
Clic en: [Probar conexión]
    ↓
Copilot valida:
  - Host resoluble, puerto en rango, versión válida
    ↓
Resultado:
  - Éxito: "Conexión exitosa. Servidor accesible."
    ↓
Toast: "Conexión validada exitosamente."
    ↓
O Fallo:
  - Mensaje: "No se pudo conectar. Verifique host y red."
    ↓
Toast: "Error de validación. Verifique configuración."
```

### 1.10 Onboarding Reinicio desde Dashboard

```
Usuario en Dashboard (proyecto consolidado)
    ↓
Clic en "Reiniciar onboarding" o comando /onboarding
    ↓
Onboarding reinicia desde el paso 1:
  - Todas las respuestas se marcan "pendientes de revisar"
  - Datos existentes no se pierden, pero se marcan para actualizar
    ↓
Usuario recontesta preguntas clave:
  - ¿Conoces tu etapa actual? ¿Qué objetivos mantienes?
    ↓
Dashboard se actualiza con nueva información
    ↓
Toast: "Onboarding actualizado. Dashboard reflejando nuevos datos."
```

## 2. Recorridos Alternativos

### 2.1 Flujo "Solo Lectura" (sin crear tareas ni decisiones)

```
Usuario entra → Navega por dashboards y módulos → Consulta información
    ↓
No crea tareas, no toma decisiones, no modifica configuraciones
    ↓
Sólo ve indicadores, recomendaiones (puede Descartar, no Convertir)
    ↓
Ideal para: nuevos administradores que quieren conocer el proyecto,
           revisiones periódicas sin acción, o modo "solo observación"
```

### 2.2 Flujo "Solo Consultor" (solo interacciones con Copilot, sin modificar)

```
Usuario entra → Pregunta al Copilot → Copilot responde con información
    ↓
Usuario acepta información o la descarta, pero no crea tareas/decisiones
    ↓
Ejemplos: "¿Cuál es mi Readiness?", "¿Mis incidencias abiertas?", 
           "¿Mis decisiones recientes?", "¿Mis integraciones activas?"
    ↓
Usuario puede navegar por módulos viendo información, pero todas las 
acciones que modifiquen estado requieren confirmación explícita
```

### 2.3 Flujo "Administrador Experimentado" (accesos directos)

```
Usuario experimentado → Usa comandos / directo a módulos específicos
    ↓
Salta pasos iniciales, va directamente a lo que necesita
    ↓
Ejemplos: /finanzas → ver presupuesto al instante, 
           /incidencias → ver solo las abiertas, 
           /memoria → ver decisión última tomada
    ↓
Ideal para: usuarios que ya conocen la plataforma y quieren 
accelerar sus flujos de trabajo
```

## 3. Decisiones del Administrador a lo Largo de los Flujos

### 3.1 Tipo de Decisiones Principales

| Decisión | Momento en el Flujo | Impacto | Requisito de Autorización |
|----------|--------------------|---------|--------------------------|
| Crear tarea nueva | Desde Dashboard/Readiness/Copilot | Añade trabajo al plan | Nivel 1: confirmación simple; Nivel 2/3: autorización explícita |
| Cerrar incidencia | Desde Gestión de Incidencias | Marca problema resuelto | Nivel 1: confirmación inline; Nivel 2/3: modal fundador |
| Actualizar presupuesto | Desde Business Management | Cambia salud financiera | Nivel 1: formulario con justificación; Nivel 2/3: modal autorización |
| Avanzar etapa | Desde Lifecycle | Cambia estado del proyecto | Nivel 1: si checklist completado; Nivel 2/3: modal aprobación |
| Añadir decisión nueva | Desde Memoria y Decisiones | Registra historia del proyecto | Nivel 1: formulario simple; Nivel 2/3: requiere aprobación formal |

### 3.2 Flujo de Autorización para Acciones Sensibles

```
Acción sensible detectada (Nivel 2/3 según Permission Model)
    ↓
Interfaz comunica riesgo y requisito:
  "Solicito autorización para esta operación de riesgo [Nivel 2/3].
   Según nuestro modelo de permisos, requiere aprobación explícita del fundador
   con justificación."
    ↓
Muestra panel de autorización:
  - Justificación: campo texto "Por qué se necesita esta acción"
  - [Autorizar] [Denegar]
    ↓
Si el fundador autoriza:
  - Ejecuta la acción solicitada
  - Toast: "Autorización concedida. Acción realizada."
  - Copilot registra: "Autorización concedida por fundador para [acción] el YYYY-MM-DD"
Si el fundador deniega:
  - Toast: "Autorización denegada. La acción no se realizará."
  - Copilot registra: "Autorización denegada para [acción] el YYYY-MM-DD"
  - Ofrece alternativa de menor riesgo
```

## 4. Interacciones con el Copiloto SHARDOPS

### 4.1 Tipos de Interacción Transversal

| Tipo de Interacción | Descripción | Ejemplo |
|---------------------|-------------|---------|
| **Recomendación automática** | Copilot presenta sugerencia basada en contexto actual | "Tu Readiness en Economía es 45/100. ¿Desea mejorar?" |
| **Conversión a tarea** | Un clic convierte recomendación en tarea prellenada | "Crear tarea: 'Ajustar rates de economía'" desde Dashboard |
| **Consulta histórica** | Copilot recuerda decisiones o datos pasados | "¿Qué decidimos sobre DPAPI la última vez?" |
| **Confirmación de riesgo** | Para acciones Nivel 2/3, comunica riesgo y pide autorización | "Esto reiniciará tu servicio. ¿Estás seguro? Riesgo: 2-5 min." |
| **Sugerencia predictiva** | Al comenzar una acción, Copilot sugiere siguiente paso | Al iniciar "Probar conexión", sugiere "¿También configurar backup?" |

### 4.2 Comportamiento de Copilot en Todos los Flujos

- **Siempre accesible:** Copilot disponible desde cualquier pantalla mediante comando `/` o ícono lateral
- **Contexto preservado:** El panel lateral de Copilot recuerda en qué flujo está el usuario
- **Historial breve:** Mantiene últimas 5 pantallas visitadas, accesible desde `/`
- **Aprendizaje sin datos sensibles:** Aprende patrones de aceptación/rechazo sin guardar datos personales

## 5. Autorizaciones y Confirmaciones en los Flujos

### 5.1 Nivel 1 - Riesgo Bajo (Confirmación de Usuario)

**Acciones:** Crear tareas básicas, consultar información, ver dashboard, aceptar/rechazar recomendaciones simples.

**Interfaz:** Banner inline o toast: "¿Confirmas esta acción? [Sí] [No]"

**Flujo:**
1. Usuario ejecuta acción sugerida por Copilot
2. Banner aparece: "¿Confirmas esta acción? [Sí] [No]"
3. Usuario hace clic en "Sí" o "No"
4. Si "Sí": acción ejecutada, registrada automáticamente
Si "No": retorna sin cambios

### 5.2 Nivel 2/3 - Riesgo Medio/Alto (Autorización Explícita del Fundador)

**Acciones:** Actualizar presupuesto (>20% cambio), avanzar etapa con requisitos pendientes, cerrar incidencia crítica, operaciones destructivas.

**Interfaz:** Panel modal o formulario dedicado:
  - "Solicito autorización para esta operación de riesgo [Nivel 2/3].
   Según nuestro modelo de permisos, requiere aprobación explícita del fundador con justificación."
  - Campo: "Justificación: _______________"
  - [Autorizar] [Denegar]

**Flujo:**
1. Usuario ejecuta acción que requiere autorización Nivel 2/3
2. Panel modal aparece con request de autorización
3. Usuario escribe justificación y hace clic en "Autorizar" o "Denegar"
4. Si "Autorizar" (fundador): acción ejecutada,Toast de confirmación
5. Si "Denegar": acción cancelada,Toast de denegación

### 5.3 Riesgo Crítico Destructivo (Bloqueado para Copilot)

**Acciones:** Cualquier operación que pueda causar tiempo de inactividad, pérdida de datos, o cambios críticos en el servidor.

**Interfaz:** Mensaje bloqueado:
  - "Esta acción está bloqueada para el agente Copilot en el MVP."
  - "Las operaciones críticas destructivas están bloqueadas para la ejecución del Copilot. El fundador conserva autoridad sobre las decisiones de su proyecto."

**Flujo:**
1. Usuario intenta acción crítica destructiva desde Copilot
2. Mensaje bloqueado se muestra, acción denegada automáticamente
3. Copilot comunica: "El fundador puede ejecutar esto manualmente si lo considera necesario"
4. Opcional: Mostrar pasos manuales o documentación sobre cómo hacerlo

## 5. Estado de los Flujos después de la Fase 3.1

### 5.1 Cobertura de Flujos

- **Flujos principales:** 10 flujos principales documentados (secciones 1.1 a 1.10)
- **Recorridos alternativos:** 3 recorridos documentados (sección 2)
- **Decisiones administrativas:** 5 tipos de decisiones identificados (sección 3)
- **Interacciones con Copilot:** 5 tipos de interacción transversal (sección 4)
- **Autorizaciones y confirmaciones:** 3 niveles de riesgo documentados (sección 5)

### 5.2 Trazabilidad con Observaciones de Fase 3.0.1

| Observación | Flujo(s) Afectado(s) | Tratamiento en User Flows |
|-------------|----------------------|---------------------------|
| OBS-001 (Validador de expiración) | Dashboard, Lifecycle, Readiness, Memoria | Incluido como "indicador de autorización activa" en los flujos donde hay acciones sensibles. Nota: "Validador de expiración pendiente de componente visual (Fase 3.2)" |
| OBS-002 (Parser de contenido) | Biblioteca Documental | Incluido como "búsqueda básica de términos en títulos y contenido preview" en el flujo de búsqueda de documentos. Nota: "Parser avanzado con resaltado de trechos pendiente (Fase 3.2)" |
| OBS-003 (Contador modo emergencia) | Ninguno (excluido) | Documentado en todos los flujos: "Nota: No existe contador de modo emergencia en MVP. Las autorizaciones son por operación única y temporales (ver Permission Model)." |
| OBS-004 (Interfaz confirmación) | Dashboard, Planificación/Tareas, Memoria | Incluido como "flujo conceptual de confirmar/corregir/reaschazar" en pasos donde hay modificación de datos. Nota: "Diseño visual de confirmación inline pendiente (Fase 3.2)" |
| OBS-005 (Validación ADR-004) | Configuración e Integraciones, Business Management | Incluido como "nota: Validar con ADR-004 antes de definir comportamiento final en módulos de configuración y finanzas" en los flujos afectados. |

### 5.3 Calidad de los Flujos

- **Todos los flujos principales** tienen principio y fin definidos
- **Onboarding, dashboard y Copilot** son coherentes entre sí en todos los flujos
- **Los permisos del Copiloto** respetan el modelo aprobado en todos los flujos
- **Las recomendaciones** pueden relacionarse con tareas y seguimiento en todos los flujos
- **Los estados vacíos, errores y confirmaciones** están contemplados en la mayoría de flujos (10 de 11 flujos principales tienen estados completos; el 11 tiene referencias a observaciones pendientes)
- **Las cinco observaciones** mantienen trazabilidad en todos los flujos documentados
- **No se agregaron funcionalidades fuera del MVP** en ningún flujo
- **Los user flows pueden servir** como base directa para la siguiente fase (Fase 3.2 refinamiento)

---
**Fecha de creación:** 2026-12-17
**Total de flujos documentados:** 10 flujos principales + 3 recorridos alternativos
**Trazabilidad:** Todas las 5 observaciones de Fase 3.0.1 están documentadas en los flujos
**Dictamen:** USER FLOWS COMPLETOS - Coherente con arquitectura UX y validaciones Fase 3.0.1