# SHARDOPS — Wireframe Funcional: Lifecycle

## 1. Objetivo Visualizar y gestionar la etapa actual del proyecto.
- **Usuario:** Administrador que quiere entender dónde está su proyecto y qué viene después
- **Cuándo:** Al querer planificar próximas fases o entender el progreso

## 2. Estructura General

```
+===================================================================+
|  SHARDOPS HEADER                                                    |
|  [Selector Proyecto] [Notificaciones] [Copilot /]                 |
+-------------------------------------------------------------------+
|  [1] ETAPA ACTUAL                                                 |
|  +------------------------------------------------------------+ |
|  |  Etapa: Validación                                         | |
|  |  Duración: 4-6 semanas estimadas                           | |
|  |  Progreso: ████████████████████████░░ 70%                   | |
|  +------------------------------------------------------------+ |
|  Duración transcurrida: 3 semanas                              |
|  Duración estimada total: 6 semanas                            |
|  Restante: 3 semanas                                           |
+-------------------------------------------------------------------+
|  [2] HITOS Y PRÓXIMAS FECHAS LIMITE                              |
|  +----------------------+--------------------------+---------+ |
|  |  Hito                |  Estado                  | Próximo   | |
|  |  "Configurar servidor"|  ✅ Completado           | --        | |
|  |  "Validar economía"   |  🟡 En progreso          | 1 semana  | |
|  |  "Definir monetización"|  ⏳ Pendiente            | 3 semanas | |
|  +----------------------+--------------------------+---------+ |
+-------------------------------------------------------------------+
|  [3] TRANSICIONES POSIBLES                                       |
|  +----------------------+----------------------------+-------+ |
|  |  De Etapa            |  A Etapa                 | Requisitos| |
|  |  Validación          |  Planificación           | 3/3 tareas| |
|  |  Validación          |  Operación               | 5/5 configs| |
|  +----------------------+----------------------------+-------+ |
|  [Analizar si avanzar]                                            |
+-------------------------------------------------------------------+
|  [4] HISTORIAL DE ETAPAS PASADAS                                 |
|  +---------------------+------------------+-------------------+ |
|  |  Etapa              |  Fechas          |  Logro principal  | |
|  |  Creación           |  2026-11-01 →    | Servidor inicial  | |
|  |                     |  2026-11-07      | configurado       | |
|  +---------------------+------------------+-------------------+ |
|  (Deslizar para ver más etapas)                                   |
+-------------------------------------------------------------------+
|  [5] CHECKLIST REQUERITOS PARA AVANZAR                           |
|  +----------------------+----------+----------+----------+ |
|  |  Requisito            |  ✅ Hecho  | ⏳ Pendiente| ❌ Bloqueado| |
|  |  Configurar servidor   |    ✅      |    --      |    --      | |
|  |  Definir economía     |    --      |    ✅      |    --      | |
|  |  Definir monetización |    --      |    --      |    --      | |
|  +----------------------+----------+----------+----------+ |
+===================================================================+
```

## 3. Distribución de Secciones y Elementos

### 3.1 Header (Siempre visible)
- **Selector Proyecto:** Nombre del proyecto actual, badge con etapa actual
- **Notificaciones:** Ícono de badge con contador
- **Copilot:** Acceso comando `/`

### 3.2 Etapa Actual (Sección principal)
- **Nombre de etapa:** Etiqueta grande y destacada (ej. "Validación")
- **Barra de progreso:** Visual, con porcentaje completado (0-100%)
- **Duración:** "Duración transcurrida: X semanas" + "Duración estimada total: Y semanas" + "Restante: Z semanas"
- **Indicador de tendencia:** Flecha ▲/▼/→ mostrando si el progreso está mejorando, estancándose o degradándose

### 3.3 Hitos y Próximas Fechas Límite
- **Tabla compacta** con 3 hitos principales
- Cada hito tiene: nombre, estado (✅ completado, 🟡 en progreso, ⏳ pendiente), tiempo hasta próximo hito
- Hito con fecha próxima destaca visualmente

### 3.4 Transiciones Posibles
- **Opciones de avanzar** a siguiente etapa
- **Requisitos listados** para cada transición
- **Botón "Analizar si avanzar"** que consulta al Copilot

### 3.5 Historial de Etapas Pasadas
- **Lista condensada** de etapas anteriores
- Cada entrada: nombre de etapa + fechas + logro principal
- **"Deslizar para ver más"** o paginación si hay muchas etapas

### 3.6 Checklist Requisitos para Avanzar
- **Tabla de requisitos** específicos para la transición actual
- Checkboxes: ✅ Hecho, ⏳ Pendiente, ❌ Bloqueado
- **Contador de pendientes:** Número de requisitos aún no completados
- **Conexión con tareas:** Cada requisito pendiente puede vincularse a una tarea

## 4. Jerarquía Visual y Prioridades

1. **Nivel 1 (máximo énfasis):** Etapa actual + progreso (tarjeta superior destacada)
2. **Nivel 2 (énfasis alto):** Hitos y próximas fechas (segunda área)
3. **Nivel 3 (énfasis medio):** Transiciones posibles (tercer área)
4. **Nivel 4 (énfasis medio):** Historial de etapas (cuarta área)
5. **Nivel 5 (mínimo énfasis):** Checklist requisitos (quinta área)

**Relación de tamaño:**
- Nombre etapa: 24px--font-weight-bold
- Porcentaje progreso: 18px--color-violeta
- Título de hitos: 14px--color-texto-secundario
- Estado hito: ícono + 12px

## 5. Información que Debe Mostrarse

### Siempre visible:
- Nombre de etapa actual
- Barra de progreso % con cantidad de semanas
- Indicador de tendencia (mejorando/estancándose)

### Hitos principales (3):
- Nombre descriptivo
- Estado visual (completado/en progreso/pendiente)
- Tiempo hasta el hito (días/semanas)

### Transiciones:
- Nombre de etapa destino
- Requisitos principales (3-5 items clave)
- Acción "Analizar si avanzar"

### Historial:
- Nombre de etapa pasada
- Rango de fechas
- Logro o hito principal

## 6. Acciones Disponibles

| Acción | Descripción | Destino |
|--------|-------------|---------|
| Analizar si avanzar | Consulta condiciones y estado actual | Modal con resultado Copilot |
| Ver todas las etapas | Historial completo navegable | Visor de historial |
| Marcar requisito como hecho | Actualiza checklist desde tarea | Actualiza checklist + Copilot |
| Solicitar transición | Inicia proceso de cambio de etapa | Modal confirmación + requisitos |
| Ver detalles hito | Expande información del hito | Panel lateral o modal |

## 7. Navegación de Entrada y Salida

### Entrada a Lifecycle:
- Desde Dashboard (tarjeta "Etapa del Lifecycle")
- Desde Onboarding (después de definir etapa)
- Del Copilot (consulta "¿Cuál es mi siguiente hito?")

### Salida de Lifecycle:
- A Dashboard (botón "Volver" o flecha atrás)
- A Planificación y Tareas (ver requisitos como tareas)
- A Configuración e Integraciones (ajustes para cumplir requisitos)
- Volver al Onboarding (reinicio de etapa)

## 8. Comportamientos e Interacciones

### 8.1 Interacción con "Analizar si avanzar"
```
Usuario hace clic en: [Analizar si avanzar]
                        ↓
Copilot verifica checklist de requisitos actual:
  - Configurar servidor: ✅ Hecho
  - Definir economía: ⏳ 1/1 completado
  - Definir monetización: ⏳ 0/1 completado
                        ↓
Resultado mostrado:
  "Puedes avanzar a Planificación" / 
  "Te faltan 2 requisitos: Definir economía, Definir monetización" /
  "No puedes aún: Faltan requisitos críticos"
                        ↓
Si puede avanzar: Botón "Avanzar a Planificación" habilitado
Si no puede: Explicación de qué falta + enlaces a requisitos pendientes
```

### 8.2 Interacción con Checklist
```
Usuario hace clic en: [✅ Hecho] junto a "Definir economía"
                        ↓
Checklist actualiza automáticamente:
  "Definir economía: ✅ Hecho" (cambio de color/estado)
  Contador de pendientes: decrementado en 1
                        ↓
Copilot registra en memoria: "Requisito cumplido: Definir economía"
                        ↓
Si todos los requisitos completados:
  Habilitar botón "Avanzar a Planificación" 
  Mostrar toast: "Todos los requisitos cumplidos. ¿Avanzar ahora?"
```

### 8.3 Estados de Carga
- **Skeleton:** Esqueleto con indicador "cargando ciclo de vida del proyecto" (2-5s)
- **Progress bar:** Para operaciones > 2s (verificar estado, cargar historial)

### 8.4 Estados Vacíos
- **Nunca ha definido etapa:**
  Pantalla completa con onboarding rápido de etapa:
  ```
  +===================================================================+
  |  SHARDOPS - Definir Etapa Actual                               |
  +-------------------------------------------------------------------+
  |  ¿En qué etapa se encuentra su proyecto?                      |
  |                                                                 |
  |  [Ideación]   [Validación]   [Planificación]   [Operación]   |
  |  [Desarrollo]   [Preparación]    [Operación]               |
  +-------------------------------------------------------------------+
  |  Seleccionar una etapa para comenzar                           |
  +===================================================================+
  ```
- **Proyecto en etapa desconocida:** Opción "Establecer etapa actual" en lugar de lista habitual

### 8.5 Estados de Error
- "No se pudo determinar la etapa actual. Verifique la configuración del proyecto."
- "No hay hitos definidos para esta etapa. Complete el checklist de requisitos."

## 9. Comportamento Responsive

### 9.1 Desktop - Layout
- Header completo
- Etapa actual: tarjeta ancho completo
- Hitos: tabla de 3 columnas
- Transiciones: lista compacta
- Historial: 2 columnas
- Checklist: tabla completa ancho

### 9.2 Tablet - Adaptación
- Header compacto
- Etapa actual: tarjeta ancho completo (columna única)
- Hitos: 2 columnas, título más grande
- Transiciones: lista simple columna única
- Historial: columna única, tarjetas más grandes
- Checklist: 2 columnas, casillas más grandes

### 9.3 Mobile - Experiencia funcional
- Header: menú hamburguesa + nombre proyecto + badge etapa
- Etapa actual: tarjeta completa columna única, progreso grande
- Hitos: 1 hito por "pantalla", scroll vertical
- Transiciones: lista simple, acción "Analizar si avanzar" en cada una
- Historial: scroll vertical, tarjetas compactas
- Checklist: 1 requisito por pantalla, casillas táctiles grandes (≥44px)

### 9.4 Reorganización por Dispositivo
| Elemento | Desktop | Tablet | Mobile |
|----------|---------|--------|--------|
| Header | Completo | Compacto | Hamburguesa |
| Etapa actual | Tarjeta completa | Tarjeta completa | Tarjeta completa (columna única) |
| Hitos | Tabla 3 cols | Tabla 2 cols | 1 hito por pantalla |
| Transiciones | Lista compacta | Lista simple | Lista simple (acción por ítem) |
| Historial | 2 columnas | 1-2 columnas | Scroll vertical tarjetas |
| Checklist | Tabla completa | 2 columnas | 1 ítem por pantalla |

## 10. Relación con el Copiloto SHARDOPS

### 10.1 Presencia Transversal
- **Acceso comando `/`:** Enfoca panel lateral Copilot
- **Contexto siempre visible:** Copilot recuerda etapa actual

### 10.2 Comportamiento en Lifecycle
- **Pregunta sugerida del Copilot:** "¿Cuál es mi siguiente hito?" → Lifecycle muestra el próximo hito con estado y tiempo
- **Conversión a tarea:** Cualquier hito o requisito puede convertirse en tarea con un clic desde el wireframe
- **Estados de ejecución:** Si hay operación pending/running related to lifecycle, indicador en header
- **Confirmaciones sensibles:** Transición de etapa requiere confirmación (ver Permission Model Nivel 2/3)

### 10.3 Preguntas Copilot-Inspiradas desde Lifecycle
- "¿Qué necesito para avanzar a la siguiente etapa?" → Lifecycle muestra checklist con estado de cada requisito
- "Analizar si debo avanzar a Planificación" → Copilot verifica checklist + muestra resultado
- "¿Cuánto tiempo me falta en esta etapa?" → Lifecycle muestra progreso % + semanas restantes
- "Historial de etapas" → Lifecycle muestra historial condensado + logros

---
**Wireframe Version:** 3.1-LIFECYCLE v1.0
**Fecha:** 2026-12-17
**Base:** UX_UI_ARCHITECTURE.md §5, SCREEN_INVENTORY.md #2, COPILOT_EXPERIENCE.md §6.2
**Observaciones relacionadas:** OBS-001 (placeholder autorización en transición), OBS-004 (confirmación transición etapa), OBS-005 (nota ADR-004 comportamiento etapa)