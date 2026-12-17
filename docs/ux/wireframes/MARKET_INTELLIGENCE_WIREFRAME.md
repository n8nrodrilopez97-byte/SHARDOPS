# SHARDOPS — Wireframe Funcional: Market Intelligence

## 1. Objetivo Investigar mercado, competencia y tendencias.
- **Usuario:** Que quiere entender su posición competitiva y oportunidades
- **Cuándo:** Al definir estrategia, lanzar nuevas funcionalidades o evaluar posicionamiento

## 2. Estructura General

```
+===================================================================+
|  SHARDOPS HEADER                                                    |
|  [Selector Proyecto] [Notificaciones] [Copilot /]                 |
+-------------------------------------------------------------------+
|  [1] HALLAZGOS RECIENTES                                           |
|  +----------------------------------------------------------------+ |
|  |  |  [Estudio reciente]        | 3 hallazgos | 2026-12-12 | |
|  |  |  Título: Ventajas competitivas     |            |            | |
|  |  |  Fuente: Análisis mercado 2026       |            |            | |
|  |  |  Confianza: ⭐⭐⭐⭐⭐ (Alto)           |            |            | |
|  |  |  Acción sugerida: Sugerir diferenciadores |          |            | |
|  |  +----------------------------------------------------------------+ |
|  |  |  [Estudio reciente]        | 2 hallazgos | 2026-11-28 | |
|  |  |  Título: Tendencias de jugadores     |            |            | |
|  |  |  Fuente: Survey de jugadores         |            |            | |
|  |  |  Confianza: ⭐⭐⭐ (Medio)            |            |            | |
|  |  |  Acción sugerida: Analizar viabilidad monetización |    |            | |
|  +----------------------------------------------------------------+ |
|  [Realizar nuevo estudio]                                             |
+-------------------------------------------------------------------+
|  [2] COMPETIDORES IDENTIFICADOS                                    |
|  +----------------------------------------------------------------+ |
|  |  Competidor      | Versión | Players   | Oportunidad       | |
|  |  DarkMetro X      | 1.0.9   | 5,200     | Rates más altos   | |
|  |  WindAdmin Pro    | 1.0.8   | 3,800     | Mejor estabilidad | |
|  |  OtherServer      | 1.0.7   | 1,200     | Modelo económico  | |
|  +----------------------------------------------------------------+ |
|  [Comparar competidores]                                              |
+-------------------------------------------------------------------+
|  [3] TENDENCIAS DE JUGADORES                                       |
|  +----------------------------------------------------------------+ |
|  |  Tendencia       | % Cambio | Período    | Impacto          | |
|  |  Drop rate ↑     |   +15%   | Últimas 2s | Mayor retención   | |
|  |  Tiempo sesión ↓ |  -10%    | Última s   | Menor compromiso  | |
|  |  Compra tienda ↑ |    +5%   | Último mes | Mayor ingreso     | |
|  +----------------------------------------------------------------+ |
+-------------------------------------------------------------------+
|  [4] OPORTUNIDADES DE DIFERENCIACIÓN                               |
|  +----------------------------------------------------------------+ |
|  |  Oportunidad                          | Justificación         | Acción   | |
|  |  Modelo economía personalizada        | Competidores no lo tienen | [Probar] | |
|  |  Sistema de lealtad a jugadores       | Solicitado en surveys | [Enviar encuesta]| |
|  |  Horarios de evento especiales        | Horarios laborales    | [Probar] | |
|  +----------------------------------------------------------------+ |
+===================================================================+
```

## 3. Distribución de Secciones y Elementos

### 3.1 Header (Siempre visible)
- **Selector Proyecto:** Nombre del proyecto actual, badge con etapa
- **Notificaciones:** Ícono de badge con contador
- **Copilot:** Acceso comando `/`

### 3.2 Hallazgos Recientes (Sección principal)
- **Lista de estudios recientes** con información resumida por cada uno
- Cada hallazgo muestra:
  - **Ícono de estudio** o tipo
  - **Título corto** descriptivo de la conclusión principal
  - **Fuente** del análisis (fecha y tipo: "Análisis mercado 2026", "Survey de jugadores", etc.)
  - **Nivel de confianza:** Indicador visual ⭐⭐⭐⭐⭐ (Alto), ⭐⭐⭐ (Medio), ⭐ (Bajo)
  - **Acción sugerida:** Botón o enlace con la acción natural derivada (ej. "Sugerir diferenciadores", "Analizar viabilidad")
- **Ver más estudios:** Link o indicador de "X estudios más en historial"

### 3.3 Competidores Identificados
- **Tabla compacta** con los competidores principales
- Cada fila: nombre del competidor + versión + cantidad de players + oportunidad principal
- **Ordenamiento:** Por número de players (mayor a menor) o alfabético
- **Botón "Comparar competidores":** Abre vista comparativa detallada

### 3.4 Tendencias de Jugadores
- **Tabla de 3-5 tendencias principales** con:
  - **Título de tendencia:** Ej. "Drop rate ↑", "Tiempo sesión ↓"
  - **Cambio porcentual:** +15%, -10%, etc. con flecha visual ↑/↓
  - **Período:** "Últimas 2s", "Último mes", etc.
  - **Impacto:** Descripción corta de qué significa para el proyecto (ej. "Mayor retención", "Menor compromiso", "Mayor ingreso")

### 3.5 Oportunidades de Diferenciación
- **Lista de 3-5 oportunidades principales** para que el proyecto se diferencie
- Cada oportunidad muestra:
  - **Título de oportunidad:** Ej. "Modelo economía personalizada"
  - **Justificación:** Por qué esta oportunidad es válida (dato breve, 1 línea)
  - **Acción:** Botón "Probar" o "Enviar encuesta" o similar

### 3.6 "Realizar nuevo estudio"
- **Botón/CALL to ACTION principal** para iniciar un nuevo análisis de mercado
- Puede abrir un modal/formulario o navegar a una vista de "Nuevo estudio"

## 4. Jerarquía Visual y Prioridades

1. **Nivel 1 (máximo énfasis):** Hallazgos recientes (tarjeta superior, contenido más denso)
2. **Nivel 2 (énfasis alto):** Competidores identificados (tabla mediana)
3. **Nivel 3 (énfasis medio):** Tendencias de jugadores (tabla compacta)
4. **Nivel 4 (mínimo énfasis):** Oportunidades de diferenciación (lista con acciones)
5. **Nivel 5 (acción):** Realizar nuevo estudio (botón destacado)

**Relación de tamaño:**
- Título hallazgo: 14px--color-texto
- Fuente/fecha hallazgo: 12px--color-texto-secundario
- Confianza íconos ⭐: 12px cada uno
- Título tendencia: 13px--color-texto
- Cambio porcentual: 14px--color-éxito (↑) o --color-advertencia (↓)
- Título oportunidad: 14px--color-violeta-electrico (destacado)
- Botón acción: 12px

## 5. Información que Debe Mostrarse

### En hallazgos recientes:
- **Título/conclusión principal:** Frase corta que resume el hallazgo
- **Fuente y fecha:** "Fuente: X, Fecha: YYYY-MM"
- **Nivel de confianza:** 5 pasos de estrella vacía/llena, color verde (alto), ámbar (mediano), rojo (bajo)
- **Acción sugerida:** Texto de enlace o botón pequeño con la acción recomendada

### En competidores:
- **Nombre del competidor:** Enlazable o con tooltip con más info
- **Versión:** Número de versión del servidor competitor
- **Players:** Número de jugadores activos (formato legible: 5,200)
- **Oportunidad principal:** Frase corta de qué ventaja ofrece ese competidor

### En tendencias:
- **Tendencia descriptiva:** Ej. "Drop rate ↑" o "Tiempo sesión ↓"
- **Cambio porcentual:** Número con signo +/-, flecha dirección
- **Período:** "Últimas 2s", "Último mes", "Desde lanzamiento"
- **Impacto:** Frase corta de qué significa para el proyecto

### En oportunidades:
- **Título oportunidad:** Nombre de la estrategia o feature a implementar
- **Justificación:** Dato breve (1 frase) de por qué esta oportunidad tiene sentido
- **Acción:** Botón con verbo ("Probar", "Enviar", "Analizar")

## 6. Acciones Disponibles

| Acción | Descripción | Destino |
|--------|-------------|---------|
| Realizar nuevo estudio | Inicia nuevo análisis de mercado | Modal formulario o vista nueva |
| Comparar competidores | Vista detallada lado a lado | Nuevo panel o página |
| Sugerir diferenciadores | Copilot presenta 3-5 ideas | Panel lateral o modal |
| Analizar viabilidad | Copilot evalúa esta oportunidad | Panel con pros/cons y % viabilidad |
| Guardar oportunidad | Guardar oportunidad en memoria | Actualiza módulo Memoria |

## 7. Navegación de Entrada y Salida

### Entrada a Market Intelligence:
- Desde Dashboard (tarjeta "Hallazgos recientes" + botón "Ver más")
- Desde Copilot (consulta "Investigar competidores en versión 1.0.9")
- Desde Planificación y Tareas (tareas de investigación de mercado)
- Del módulo Memoria y Decisiones (estudios previos referenciados)

### Salida de Market Intelligence:
- A Dashboard (botón "Volver" + posible actualización de recomendaciones)
- A Planificación y Tareas (hallazgos pueden convertirse en tareas)
- A Memoria y Decisiones (estudios guardados y decisiones basadas en ellos)
- A Configuración e Integraciones (hallazgos que sugieren configuraciones)

## 8. Comportamientos e Interacciones

### 8.1 Interacción con "Realizar nuevo estudio"
```
Usuario hace clic en: [Realizar nuevo estudio]
                        ↓
Modal lateral se abre con:
  Título: "Nuevo estudio de mercado"
  Campos:
    - Área de interés: [Jugadores] [Economía] [Competencia] [Posicionamiento] (select)
    - Versión objetivo: [1.0.9] [1.0.8] [Otra __________] (select + field libre)
    - Período: [Último mes] [Últimas 2s] [Desde lanzamiento] (select)
    - Incluir encuesta de jugadores: [☐] (checkbox opcional)
  [Iniciar estudio] [Cancelar]
                        ↓
Si inicia estudio:
  - Modal cierra y muestra indicador "Estudio en progreso... (30s estimado)"
  - Se añade entrada vacía a "Hallazgos recientes" con estado "En análisis"
  - Copilot registra: "Nuevo estudio iniciado: área=Jugadores, versión=1.0.9 el 2026-12-17"
  - Toast: "Estudio de mercado iniciado. Hallazgos en ~30 segundos."
  - Panel lateral Copilot: "Estudio en curso. ¿Desea ver progreso o continuar navegando?"
```

### 8.2 Interacción con "Sugerir diferenciadores"
```
Usuario hace clic en: [Sugerir diferenciadores] (debajo de oportunidades o desde Copilot)
                        ↓
Copilot presenta 3-5 ideas con justificación:
  1. "Modelo economía personalizada" - Competidores no lo tienen, surveys piden lo
  2. "Sistema de lealtad a jugadores" - Solicitado en 65% de encuestas recientes
  3. "Horarios de evento especiales" - Optimización para horarios laborales típicos
  4. "Sistema de gremios oficial" - Diferenciación comunitaria solicitada
  5. "Personalización visual de personaje" - Alta satisfacción en surveys de jugadores
                        ↓
Cada opción muestra:
  - Título corto
  - Justificación de 1 línea
  - Nivel de viabilidad: Alto/Medio/Bajo (ícono de estrella similar al de confianza)
  - Acción: "Analizar viabilidad" o "Guardar en oportunidades"
                        ↓
Si usuario hace clic en "Analizar viabilidad":
  - Copilot evalúa basándose en datos del proyecto actual + benchmarks
  - Panel muestra: "Viabilidad: 78% Alta. Requiere: 2 semanas de desarrollo, inversión baja."
  - Toast: "Viabilidad analizada. La oportunidad 1 tiene 78% de éxito."
```

### 8.3 Interacción con "Analizar viabilidad"
```
Usuario hace clic en: [Analizar viabilidad] junto a oportunidad "Modelo economía personalizada"
                        ↓
Copilot evalúa y muestra:
  - Viabilidad general: 78% (Alto)
  - Desarrollo requerido: 2 semanas (estimado)
  - inversión necesaria: Baja (recursos internos)
  - Impacto estimado en jugadores: +23% satisfacción (baseline)
  - Riesgos identificados: "Requiere rebalanceo de rates, posible rechazo de jugadores viejos"
                        ↓
Panel se cierra o se actualiza con el análisis, y:
  - Toast: "Oportunidad 'Modelo economía personalizada' viabilidad 78% Alta."
  - Si guarda: Se añade a oportunidades guardadas en Memoria
  - Copilot registra: "Viabilidad analizada: oportunidad economía personalizada 78% el 2026-12-17"
```

### 8.4 Estados de Carga
- **Skeleton:** Cuadros de hallazgo con patrón mientras cargan datos (2-4s)
- **Progress bar:** Para operaciones > 2s (iniciar estudio, analizar viabilidad, cargar hallazgos)

### 8.5 Estados Vacíos
- **Nuevos proyecto, sin estudios:**
  ```
  +===================================================================+
  |  SHARDOPS - Sin hallazgos aún                                     |
  +-------------------------------------------------------------------+
  |  Aún no hay hallazgos. 'Realizar primer estudio de mercado'.      |
  |                                                                 |
  |  [Realizar primer estudio]                                      |
  +===================================================================+
  ```
- **Sin hallazgos recientes:** 
  ```
  +===================================================================+
  |  SHARDOPS - Realizar nuevo estudio.                              |
  +-------------------------------------------------------------------+
  |  No hay hallazgos recientes. Realizar nuevo estudio para ver      |
  |  hallazgos actualizados.                                        |
  +===================================================================+
  ```

### 8.6 Estados de Error
- "No se pudieron cargar hallazgos. Intente de nuevo más tarde."
- "No hay hallazgos para los filtros aplicados. Amplíe los criterios de búsqueda."
- "No se pudo realizar el estudio. Verifique la conexión o intente de nuevo."

## 9. Comportamento Responsive

### 9.1 Desktop - Layout
- Header completo
- Hallazgos recientes: 2 estudios visibles "al mismo tiempo" con tarjetas separadas, resto por scroll
- Competidores: tabla completa ancho, 3-4 columnas de información
- Tendencias: tabla completa, 3-4 tendencias visibles simultáneamente
- Oportunidades: lista vertical, 2-3 por vista, resto por scroll
- "Realizar nuevo estudio": botón ancho completo debajo de secciones

### 9.2 Tablet - Adaptación
- Header compacto
- Hallazgos recientes: 1 estudio por "pantalla", scroll vertical
- Competidores: 2 columnas (izquierda: nombre/versión, derecha: players/oportunidad)
- Tendencias: 1 tendencia por vista, las 4 pero scrollando
- Oportunidades: 1 oportunidad por vista, las 5 pero scrollando
- "Realizar nuevo estudio": botón ancho, debajo de las secciones

### 9.3 Mobile - Experiencia funcional
- Header: menú hamburguesa + nombre proyecto + badge etapa
- Hallazgos recientes: 1 estudio por pantalla, scroll vertical
  - Cada estudio muestra: título + fuente + confianza + acción sugerida (todos grandes)
- Competidores: 1 competidor por pantalla, scroll vertical
  - Muestra: nombre + versión + players + oportunidad (todos grandes)
- Tendencias: 1 tendencia por pantalla, scroll vertical
  - Muestra: tendencia + cambio % + período + impacto (todos grandes)
- Oportunidades: 1 oportunidad por pantalla, scroll vertical
  - Muestra: oportunidad + justificación + acción (todos grandes)
- "Realizar nuevo estudio": botón floating o al final, fullwidth

### 9.4 Reorganización por Dispositivo
| Elemento | Desktop | Tablet | Mobile |
|----------|---------|--------|--------|
| Header | Completo | Compacto | Hamburguesa |
| Hallazgos | 2+ visibles | 1 por pantalla | 1 por pantalla |
| Competidores | Tabla completa | 2 columnas | 1 competidor por pantalla |
| Tendencias | Tabla completa | 1 por pantalla | 1 por pantalla |
| Oportunidades | Lista vertical | 1 por vista | 1 por pantalla |
| Nuevo estudio | Botón ancho | Botón ancho | Botón fullwidth o floating |

## 10. Relación con el Copiloto SHARDOPS

### 10.1 Presencia Transversal
- **Acceso comando `/`:** Enfoca panel lateral Copilot manteniendo contexto market intelligence
- **Sugerencias automáticas:** Al ver un hallazgo, Copilot sugiere acciones derivadas

### 10.2 Comportamiento en Market Intelligence
- **Investigación asistida por Copilot:** "Investigar competidores en versión 1.0.9" → Market Intelligence muestra competidores de la versión 1.0.9 + hallazgos + tendencias + oportunidades
- **Análisis de viabilidad:** Copilot evalúa oportunidades basándose en datos del proyecto actual
- **Historial de estudios:** Copilot recuerda últimos 5 estudios realizados y sus hallazgos principales
- **Confirmaciones sensibles:** Si la acción "Guardar oportunidad" va a crear una memoria entry, confirmación inline

### 10.3 Preguntas Copilot-Inspiradas desde Market Intelligence
- "¿Qué tendencias hay en [área]?" → Market Intelligence filtra tendencias por área solicitada
- "Sugerir diferenciadores para mi proyecto" → Copilot presenta 3-5 oportunidades con viabilidad
- "Analizar viabilidad de este modelo de monetización" → Copilot evalúa y muestra porcentaje + requisitos
- "Comparar mi proyecto con [competidor]" → Market Intelligence busca datos del competidor y muestra comparación

---
**Wireframe Version:** 3.1-MARKET_INTELLIGENCE v1.0
**Fecha:** 2026-12-17
**Base:** UX_UI_ARCHITECTURE.md §5, SCREEN_INVENTORY.md #7, COPILOT_EXPERIENCE.md §6.7
**Observaciones relacionadas:** OBS-002 (parser básico en búsquedas), OBS-005 (nota ADR-004 validación formatos análisis), OBS-001 (placeholder en confirmación nuevo estudio)