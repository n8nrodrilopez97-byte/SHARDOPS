# SHARDOPS — Wireframe Funcional: Readiness

## 1. Objetivo Evaluar preparación del proyecto en áreas clave.
- **Usuario:** Que quiere saber en qué puntos mejorar su proyecto
- **Cuándo:** Al querer entender fortalezas y áreas de mejora antes de tomar decisiones

## 2. Estructura General

```
+===================================================================+
|  SHARDOPS HEADER                                                    |
|  [Selector Proyecto] [Notificaciones] [Copilot /]                 |
+-------------------------------------------------------------------+
|  [1] PUNTUACIÓN GLOBAL                                            |
|  +-----------------------------------------------------------+ |
|  |  78/100                                                   | |
|  |  ███████████████████████████████████████████████████  ░░░ | |
|  |  Tendencia: ▲ Mejorando (+8 pts vs última medición)       | |
|  +-----------------------------------------------------------+ |
|  "+ Mejorar en: Economía y Marketing"                        |
+-------------------------------------------------------------------+
|  [2] DIMENSIONES (7 ÁREAS CLAVE)                                 |
|  +---------------------------------------------------------------------------+----------+----------+ |
|  |  Dimensión                                          | Puntuación| Tendencia| |
|  |  1. Gestión y planificación                        |     85/100|    ▲      | |
|  |  2. Infraestructura y estabilidad                  |     62/100|    ▼      | |
|  |  3. Configuración y desarrollo                   |     78/100|    →      | |
|  |  4. Economía y balance                           |     45/100|    ▼      | |
|  |  5. Seguridad y protección                       |     80/100|    ▲      | |
|  |  6. Experiencia del jugador                      |     70/100|    ▲      | |
|  |  7. Marketing y sostenibilidad                   |     55/100|    ▼      | |
|  +---------------------------------------------------------------------------+----------+----------+ |
+-------------------------------------------------------------------+
|  [3] FORTALEZAS Y ÁREAS DE MEJORA                                |
|  +----------------------+---------------------------+-------------------+ |
|  |  ✅ Fortaleza:       | Gestión y planificación   | Puntuación: 85/100| |
|  |                      | (mejor área)              | Tendencia: ▲      | |
|  +----------------------+---------------------------+-------------------+ |
|  |  ⚠️ Área de mejora:  | Economía y balance      | Puntuación: 45/100| |
|  |                      | (área más débil)        | Tendencia: ▼      | |
|  +----------------------+---------------------------+-------------------+ |
|  [Ver recomendaciones por área]                                    |
+-------------------------------------------------------------------+
|  [4] RECOMENDACIONES ESPECÍFICAS                                   |
|  +--------------------+----------------------------------+---------+ |
|  |  💡 Economía:        | Ajustar rates de drop x1.5        | [Ver]   | |
|  |                    | Según análisis configuración       |         | |
|  |  💡 Seguridad:       | Implementar backup automático     | [Ver]   | |
|  |                    | Cada 24 horas                      |         | |
|  +--------------------+----------------------------------+---------+ |
|  [Ver todas las recomendaciones]                                    |
+-------------------------------------------------------------------+
|  [5] ACCIONES RÁPIDAS                                             |
|  +--------------------+----------------------------+-------+ |
|  |  1. Backup ahora     | [✓]                          | 2 min   | |
|  |  2. Revisar economía | [✓]                          | 15 min  | |
|  |  3. Ver jugadores    | [✓]                          | 5 min   | |
|  +--------------------+----------------------------+-------+ |
+===================================================================+
```

## 3. Distribución de Secciones y Elementos

### 3.1 Header (Siempre visible)
- **Selector Proyecto:** Nombre del proyecto actual, badge con etapa
- **Notificaciones:** Ícono de badge con contador
- **Copilot:** Acceso comando `/`

### 3.2 Puntuación Global (Sección principal)
- **Puntuación 0-100:** Número grande y destacado (ej. "78/100")
- **Barra visual:** Barra horizontal llena parcialmente según puntuación
- **Tendencia:** Flecha ▲/▼/→ con cambio numérico vs última medición (ej. "+8 pts")

### 3.3 Dimensiones (7 Áreas Clave)
- **Tabla compacta** con 7 filas (una por dimensión)
- Cada fila tiene: nombre dimensión, puntuación numérica (XX/100), indicador de tendencia (▲/▼/→)
- **Ordenamiento:** Puede ser por puntuación (mayor a menor) o por el orden definido en el sistema
- **Resaltado visual:** La puntuación más baja podría tener fondo ámbar ligero, la más alta verde ligero

### 3.4 Fortalezas y Áreas de Mejora
- **Fortaleza:** Dimensión con puntuación más alta (resaltada visualmente)
- **Área de mejora:** Dimensión con puntuación más baja (resaltada con color ámbar)
- **Formato:** Tarjetas laterales o sección inferior con detalles

### 3.5 Recomendaciones Específicas
- **2-3 recomendaciones principales** una por línea
- Cada recomendación: título corto + descripción breve + acción "Ver"
- Vinculadas a la dimensión correspondiente
- Nivel de confianza indicador pequeño (Alto/Medio/Bajo)

### 3.6 Acciones Rápidas
- **3-5 acciones** principales que el usuario puede ejecutar rápido
- Cada una: título + descripción de tiempo estimado + checkbox [✓]
- Acciones sugeridas basadas en las dimensiones con menor puntuación

## 4. Jerarquía Visual y Prioridades

1. **Nivel 1 (máximo énfasis):** Puntuación global + tendencia (tarjeta superior)
2. **Nivel 2 (énfasis alto):** Dimensiones (tabla completa, resaltar mínima/maxima)
3. **Nivel 3 (énfasis medio):** Fortalezas/áreas de mejora (section destacada)
4. **Nivel 4 (énfasis medio-bajo):** Recomendaciones específicas (lista)
5. **Nivel 5 (mínimo énfasis):** Acciones rápidas (fila inferior)

**Relación de tamaño:**
- Puntuación global: 32px--font-weight-bold--color-violeta
- Título dimensión: 14px--color-texto-secundario
- Puntuación dimensión: 18px--color-violeta (alta)/--color-error (baja)
- Tendencia: 12px--color-éxito (▲)/--color-error (▼)

## 5. Información que Debe Mostrarse

### Siempre visible:
- Puntuación global 0-100 con barra visual
- Tendencia vs última medición (+8 pts, -3 pts, = mismo)
- Número de dimensiones (siempre 7)

### Cada dimensión (7 total):
- **Nombre:** Gestión y planificación, Infraestructura y estabilidad, etc.
- **Puntuación numérica:** XX/100 con barra visual pequeña
- **Tendencia:** Flecha ▲/▼/→ + cambio numérico opcional

### Fortalezas/Áreas débiles:
- Nombre de la mejor dimensión + puntuación
- Nombre de la dimensión más débil + puntuación

### Recomendaciones:
- Vinculadas a dimensiones específicas
- Acción "Ver" que expande detalle
- Prioridad basada en puntuación (menor puntuación = mayor prioridad)

### Acciones rápidas:
- Basadas en las dimensiones con menor puntuación
- Tiempo estimado completado
- Checkbox para marcar completadas

## 6. Acciones Disponibles

| Acción | Descripción | Destino |
|--------|-------------|---------|
| Ver recomendaciones por área | Expande recomendaciones detalladas para esa dimensión | Modal o panel lateral |
| Registrar progreso | Abre formulario para registrar nueva decisión/configuración | Formulario modal |
| Comparar con etapas anteriores | Muestra evolución de puntuaciones | Visor comparativo |
| Compartir reporte | Genera reporte PDF o enlace para compartir | Exportar/share |
| Copilot: "¿Por qué bajo puntuación en X?" | Copilot analiza y explica | Panel lateral Copilot |

## 7. Navegación de Entrada y Salida

### Entrada a Readiness:
- Desde Dashboard (tarjeta "Readiness" + recomendación del Copilot)
- Desde Copilot (consulta "¿Por qué tengo baja puntuación en economía?")
- Del módulo Planificación (ver impacto de decisiones en readiness)

### Salida de Readiness:
- A Dashboard (botón "Volver" o flecha atrás)
- A Planificación y Tareas (ver recomendaciones derivadas)
- A Memoria y Decisiones (ver decisiones pasadas que afectan readiness)
- A Configuración e Integraciones (ajustes para mejorar puntuación)

## 7. Comportamientos e Interacciones

### 7.1 Interacción con "Ver recomendaciones por área"
```
Usuario hace clic en: [Ver] junto a "Economía: 45/100"
                        ↓
Modal/lateral se abre con:
  Título: "Mejorar puntuación en Economía (45/100)"
  Lista de recomendaciones:
    1. "Ajustar rates de drop" - Según análisis configuración actual
    2. "Revisar configuración de monetización" - Ver config actual
    3. "Ejecutar backup seguridad" - Programar tareas pendientes
  [Cerrar] botón
                        ↓
Si usuario selecciona recomendación 1:
  - Se crea tarea prellenada en Planificación: "Ajustar rates de drop"
  - Puntuación economía actualiza: 46/100 ( +1 punto )
  - Tendencia actualiza: ▼ → ▲ (mejorando)
```

### 7.2 Interacción con "Registrar progreso"
```
Usuario hace clic en: "Registrar progreso" (abajo de sección fortalezas)
                        ↓
Formulario modal:
  Título: "Registrar mejora en [Dimensión]"
  Campos:
    - Qué acción realizada (select: 3-4 opciones)
    - Fecha de la mejora
    - Breve descripción (opcional, 200 chars máximo)
    - ¿Afecta a otras dimensiones? (checkbox + selector de 2-3 dims)
  [Guardar] [Cancelar]
                        ↓
Si guarda:
  - Puntuación dimensión actualizada (+1 o según acción)
  - Tendencia actualizada si corresponde
  - Toast: "Puntuación actualizada. Gracias por registrar el progreso."
  - Copilot recuerda: "Hace 2 semanas registró mejora en economía"
```

### 7.3 Estados de Carga
- **Skeleton:** Cuadros con patrón de malla y indicador de carga para cada dimensión (2-5s)
- **Progress bar:** Para operaciones > 2s (actualizar puntuaciones, cargar comparación)

### 7.4 Estados Vacíos
- **Primer acceso:** Pantalla explicando qué es Readiness y cómo mejora con datos
  ```
  +===================================================================+
  |  SHARDOPS - Readiness                                           |
  +-------------------------------------------------------------------+
  |  ¿Qué es Readiness?                                             |
  |  puntuación que muestra qué tan preparado está su proyecto  |
  |  para crecer de forma sostenible.                               |
  |                                                                 |
  |  Cuanto más datos registre, más precisa será la medición.     |
  |                                                                 |
  |  [Comenzar a mejorar] → inicia onboarding de qué registrar   |
  +===================================================================+
  ```
- **Sin datos suficientes:** Lista de verificación de qué registrar para mejorar la puntuación

### 7.5 Estados de Error
- "No hay suficientes datos para calcular Readiness. Registre más decisiones y configuraciones."
- "No se pudo calcular la tendencia. Verifique que hay datos suficientes para comparar."

## 8. Comportamento Responsive

### 8.1 Desktop - Layout
- Header completo
- Puntuación global: tarjeta ancho completa
- Dimensiones: tabla de 7 filas, todas visibles simultáneamente
- Fortalezas/áreas: sección lateral o debajo de tabla
- Recomendaciones: 2 por fila, 3 filas visibles
- Acciones rápidas: fila completa ancho

### 8.2 Tablet - Adaptación
- Header compacto
- Puntuación global: tarjeta ancho completo (columna única)
- Dimensiones: 3-4 por columna, scroll si hay más
- Fortalezas/áreas: debajo de dimensión correspondiente
- Recomendaciones: 1 por "pantalla", scroll vertical
- Acciones rápidas: 2 por fila, 2 filas visibles

### 8.3 Mobile - Experiencia funcional
- Header: menú hamburguesa + nombre proyecto + badge etapa
- Puntuación global: tarjeta completa columna única, número grande
- Dimensiones: 1 dimensión por "pantalla", scroll vertical
  - Cada dimensión muestra: nombre, puntuación barra grande, tendencia flecha grande
- Fortalezas/áreas: una tarjeta destacada arriba o abajo
- Recomendaciones: 1 recomendación por pantalla, relacionadas con la dimensión actual
- Acciones rápidas: 1 acción por pantalla, resto accesibles por scroll

### 8.4 Reorganización por Dispositivo
| Elemento | Desktop | Tablet | Mobile |
|----------|---------|--------|--------|
| Header | Completo | Compacto | Hamburguesa |
| Puntuación global | Tarjeta completa | Tarjeta completa | Tarjeta completa (columna única) |
| Dimensiones | Todas 7 visibles | 3-4 por columna | 1 por pantalla, scroll |
| Fortalezas/Áreas | Section destacada | Debajo de dimensión | 1 tarjeta destacada |
| Recomendaciones | 2 por fila, 3 filas | 1 por pantalla | 1 por pantalla |
| Acciones rápidas | Fila completa ancho | 2 por fila, 2 filas | 1 por pantalla |

## 9. Relación con el Copiloto SHARDOPS

### 9.1 Presencia Transversal
- **Acceso comando `/`:** Enfoca panel lateral Copilot manteniendo contexto readiness
- **Indicador "Nuevo":** Badge cuando hay nuevas recomendaciones desde último acceso

### 9.2 Comportamiento en Readiness
- **Pregunta sugerida del Copilot:** "¿Por qué tengo baja puntuación en economía?" → Readiness resalta dimensión economía y muestra detalle
- **Recomendación automática:** Copilot presenta recomendación principal para la dimensión con menor puntuación
- **Historial de medición:** Copilot recuerda puntuaciones pasadas y tendencia a largo plazo
- **Confirmaciones sensibles:** Si el usuario acepta una recomendación que requiere autorización (Nivel 2/3), interfaz comunica requisito

### 9.3 Preguntas Copilot-Inspiradas desde Readiness
- "¿Qué puedo hacer para mejorar mi Readiness?" → Copilot presenta recomendaciones para todas las dimensiones, priorizando las más débiles
- "Comparar con proyectos similares anónimos" → Readiness muestra percentil (ej. "Estás en el percentil 70 de proyectos similares")
- "Llevamos 2 semanas desde última medición. ¿Desea re-evaluar?" → Readiness propone nueva medición
- "¿Por qué mi puntuación ha degradado?" → Copilot analiza cambios recientes y explica tendencia negativa

---
**Wireframe Version:** 3.1-READINESS v1.0
**Fecha:** 2026-12-17
**Base:** UX_UI_ARCHITECTURE.md §5, SCREEN_INVENTORY.md #3, COPILOT_EXPERIENCE.md §6.3
**Observaciones relacionadas:** OBS-001 (placeholder autorización en recomendaciones), OBS-002 (parser básico en búsqueda recomendaciones), OBS-004 (flujo confirmación registro progreso), OBS-005 (nota ADR-004 validación comportamiento puntuación)