# SHARDOPS — Phase 3.4: Specification of Advanced Search (OBS-002)

## Objetivo
Determinar el alcance funcional definitivo de la búsqueda en SHARDOPS, específicamente para la Observación OBS-002 (Parser de contenido documental). Esta fase no autoriza todavía la implementación del producto, pero sí define el alcance para la documentación y futuras iteraciones. Se distingue entre capacidades del MVP, evoluciones posteriores y fuera de alcance.

## 1. Audiencia y Contexto

### 1.1 Documentos Revisados
- `PHASE_3_0_1_UX_VALIDATION.md` - Clasificación original de OBS-002
- `PHASE_3_1_WIREFRAMES_REVIEW.md` - Cobertura de wireframes
- `HIGH_FIDELITY_SCREENS.md` - Diseños visuales de Biblioteca Documental
- `OBSERVATIONS_TRACEABILITY.md` - Trazabilidad de observaciones
- `SCREEN_INVENTORY.md` - Módulo Biblioteca Documental
- `COPILOT_EXPERIENCE.md` - Comportamiento del Copilot en Biblioteca
- `PRD.md` - Restricciones y funcionalidades del MVP

### 1.2 Recuperación del Texto Exacto de OBS-002

**OBS-002: Parser de contenido documental**

**Descripción exacta:**
Componente o filtro que permite al usuario buscar, filtrar y parser contenido dentro de la Biblioteca Documental. Actualmente el diseño no especifica cómo el Copilot extrae y presenta información de documentos cargados (.md, .txt, .json, .yaml, .csv). Falta definir el flujo de "parser de contenido" que muestra hallazgos relevantes al usuario.

**Problema que representa:**
El usuario necesita una forma de encontrar información específica dentro de documentos cargados sin tener que leer cada archivo completo. Sin un parser/filtrador definido, la búsqueda de información específica se vuelve tediosa y el usuario pierde confianza en que el Copilot puede ayudar a encontrar datos.

**Impacto sobre la experiencia del usuario:**
- **Negativo:** Dificultad para localizar información específica en documentos largos o múltiples
- **Positivo:** Un parser/filtrador bien diseñado hace que la biblioteca documental sea verdaderamente buscable

**Severidad:** Baja. Es un componente de comodidad y productividad, no un bloqueo funcional. El usuario aún puede navegar por listas de documentos y abrirlos, pero la búsqueda específica sería más lenta.

**¿Bloquea el avance a wireframes?** No. Los wireframes pueden mostrar la lista de documentos y el campo de búsqueda básico sin un parser avanzado. La lógica de parsing y resaltado de resultados puede añadirse después.

**Fase en la que debería resolverse:** Fase 3.3 o posterior (Fase 3.4 asignada en este documento).

**Recomendación concreta del Fase 3.0.1:**
Diseñar un componente de búsqueda y filtrado para la Biblioteca Documental que incluya:
- Campo de búsqueda que filtre por título, contenido, etiquetas, fecha
- Filtros rápidos: por tipo (.md, .json, .csv, etc.), por fecha, por autor/etiqueta
- Resultados con resaltado de trechos coincidentes
- Vista previa de contenido debajo de cada resultado
- Estado "sin resultados" con sugerencia de términos alternativos o "sin documentos cargados"

## 2. Análisis Funcional

### 2.1 Módulos Afectados

| Módulo | Pantalla | Rolle del Copilot | Estado Actual |
|--------|----------|-------------------|---------------|
| **Biblioteca Documental** | Lista de archivos, búsqueda, filtros | Extraer información, mostrar hallazgos, sugerir acciones | Búsqueda básica implementada; búsqueda avanzada pendiente |
| **Market Intelligence** | Hallazgos, competidores, tendencias | Analizar datos, sugerir diferenciadores | Búsqueda por filtros de fecha/tema implementada |
| **Business Management** | Presupuesto, proyecciones | Analizar inversiones, evaluar viabilidad | Búsqueda por escenarios implementada |
| **Memoria y Decisiones** | Cronología, decisión seleccionada | Consultar decisiones vinculadas a tareas | Búsqueda por fecha y tipo implementada |

### 2.2 Qué Información Debe Poderse Buscar

#### 2.1.1 Capacidad del MVP (Obligatorio)
El usuario puede buscar en la Biblioteca Documental por:
- **Títulos de documentos** (coincidencia exacta o parcial)
- **Metadatos:** fecha de subida, tipo de archivo, tamaño, uploader
- **Etiquetas/tags** asociadas a los documentos
- **Fragmentos de texto** en documentos `.md` y `.json` (búsqueda de substring simple)

**Limitaciones del MVP:**
- Búsqueda por substring (no búsqueda semántica/lingüística completa)
- No búsqueda en documentos `.yaml` o `.csv` (solo `.md` y `.json`)
- Resultados limitados a los primeros 50 caracteres coincidentes por documento
- No búsqueda en contenido eliminado o en la papelera

#### 2.1.2 Capacidad Evolución Posterior (Fase 3.4+)
- **Búsqueda semántica:** Entender el significado/consulta en lugar de simple substring
- **Búsqueda en todos los formatos:** `.yaml`, `.csv` (además de `.md` y `.json`)
- **Búsqueda en contenido eliminado:** Recuperar de la papelera o historial de versiones
- **Búsqueda fuzzy:** Tolerancia a errores tipográficos
- **Búsqueda booleana:** Operadores AND, OR, NOT

### 2.2 Filtros Necesarios

#### 2.2.1 Filtros del MVP (Obligatorio)
Los siguientes filtros son esenciales para la experiencia básica:

| Filtro | Tipo | Descripción |
|--------|------|-------------|
| **Buscar en** | Toggle | Alternar entre "Buscar en títulos" y "Buscar en contenido" |
| **Título/Contenido** | Campo de texto | Consultas de substring simples |
| **Tipo de archivo** | Selector múltiple | .md, .json, .yaml, .csv (marcados por defecto .md y .json) |
| **Fecha** | Date picker | Rango de fechas de subida (hoy, esta semana, este mes, personalizado) |
| **Etiquetas** | Tags chip | Etiquetas predefinidas: Config, Decisión, Logs, Datos, Monetización; más "Crear nueva etiqueta" |
| **Vacío/Resultado** | Estado vacío | "Ningún documento coincide con ". Mostrar sugerencias de términos alternativos |

#### 2.2.2 Filtros Evolución Posterior
- **Contenido avanzado:** Búsquedas booleanas, fuzzy search, proximidad
- **Filtros semánticos:** Similaridad conceptual, análisis de tono, detección de entidades
- **Filtros de versión:** Filtrar por versión del documento (v1, v2, etc.) o historial

### 2.3 Criterios de Búsqueda

#### 2.3.1 Básico (MVP)
- **Coincidencia simple:** El término aparezca en cualquier parte del título o contenido
- **Sensibilidad a mayúsculas/minúsculas:** Insensible por defecto (mostrar opción "Mayúsculas/minúsculas distinguir")
- **Ordenamiento:** Por relevancia (coincidencias en título primero, luego contenido, luego metadatos) o por fecha (más recientes primero)

#### 2.3.2 Evolución Posterior
- **Puntuación de relevancia:** Algoritmo que pondera título > contenido > metadatos
- **Resaltado semántico:** Resaltar las partes más significativas de la coincidencia, no solo el substring exacto
- **Expansión de consulta:** Sugerir términos relacionados basándose en el documento y el corpus general

### 2.4 Qué Resultados Mostrar

#### 2.4.1 Resultado del MVP
Cada resultado de búsqueda muestra:
- **Nombre del archivo** (clickeable, con icono de tipo)
- **Fragmento coincidente** (máximo 3 líneas, con el término en negrita o color `--color-violeta-electricio (#a259ff)`)
- **Ubicación:** "En título" o "En contenido" con indicador pequeño
- **Metadatos secundario:** Fecha, tamaño, etiquetas (iconos `--icon-size-xs (8px)` `--color-texto-secundario (#a5b1cd)`)
- **Acción:** "--button-mini --font-size-xsm (8px) --color-violeta-electricio Ver documento"

#### 2.4.2 Resultado Evolución Posterior
- **Puntuación de relevancia:** Indicador visual (3 niveles: Alto/Medio/Bajo con `--icon-size-xxs (6px) --color-texto` ⭐⭐⭐/⭐⭐/⭐)
- **Resaltado semántico:** Fragmento destacado con fondo `--color-violeta-claro (#c9a0dc)` opacity 0.3
- **Vista previa expandida:** Panel lateral o modal con el fragmento completo y contexto
- **Acciones sugeridas:** "Convertir en tarea", "Añadir etiqueta", "Ver historial de versiones"

## 3. Decisión de Alcance

### 3.1 Capacidad MVP Obligatorio

| Capacidad | Justificación | Pantallas Afectadas |
|-----------|---------------|-------------------|
| **Buscar por título** | Funcionalidad básica, esperada en cualquier gestor de documentos | Biblioteca Documental |
| **Filtrar por tipo de archivo** | Limitación técnica necesaria, define qué documentos se muestran | Biblioteca Documental |
| **Filtrar por fecha** | Ayuda a reducir resultados a documentos recientes | Biblioteca Documental |
| **Filtrar por etiquetas** | Organización existente de documentos | Biblioteca Documental |
| **Mostrar fragmento con coincidencia** | Dar al usuario contexto sobre por qué un documento apareció en los resultados | Biblioteca Documental |
| **Estado "sin resultados"** | Manejo adecuado cuando no hay coincidencias | Biblioteca Documental |

**Justificación:** Estas capacidades son esperadas por cualquier usuario de un sistema de gestión de documentos. No introducen funcionalidades nuevas fuera del MVP, sino que refinan la experiencia existente.

### 3.2 Capacidades Evolución Posterior

| Capacidad | Justificación | Fase Estimada |
|-----------|---------------|---------------|
| **Búsqueda semántica** | Mejora significativa en usabilidad, pero requiere modelos de lenguaje y mayor complejidad de implementación | Fase 3.5+ |
| **Búsqueda en todos los formatos** | Amplía el alcance, pero requiere parser para formatos adicionales | Fase 3.5+ |
| **Búsqueda booleana/fuzzy** | Funcionalidad avanzada para usuarios poder users | Fase 3.5+ |
| **Búsqueda en contenido eliminado** | Caso de uso nicho, requiere arquitectura de historial de versiones | Fase 4.0 |

**Justificación:** Estas capacidades mejoran considerablemente la experiencia pero no son críticas para el funcionamiento básico del MVP. Se pueden posponer a iteraciones futuras sin afectar la usabilidad básica.

### 3.3 Qué No Debe Incluirse (Fuera de Alcance)

- **Búsqueda global en todo el sistema:** No buscar en Market Intelligence, Business Management, etc. desde la Biblioteca Documental. Cada módulo tiene su propia búsqueda.
- **Indexación avanzada:** Crear un índice inverso completo para búsquedas instantáneas no está dentro del alcance del MVP.
- **Integración con búsqueda externa:** Conectar con Google Search o Bing no está aprobado.
- **Perfil de usuario de búsqueda:** Guardar historial de búsquedas por usuario para análisis de rendimiento no está aprobado.

## 4. Interacción con el Copiloto

### 4.1 Comportamiento del Copilot en la Búsqueda

| Acción del Usuario | Comportamiento del Copilot |
|-------------------|---------------------------|
| **Iniciar búsqueda** | Copilot muestra sugerencias predictivas basadas en el contexto actual (étapa del proyecto, decisiones recientes) |
| **Resultado vacío** | Copilot sugiere: "No se encontraron resultados. ¿Probar con términos diferentes? ¿Buscar en títulos solo?" |
| **Resultado encontrado** | Copilot ofrece: "Convierte este documento en una tarea" o "Añade esta etiqueta" |
| **Sugerencias predictivas** | Hasta 3 sugerencias aparecen debajo del campo de búsqueda, basadas en el contexto del proyecto |
| **Error en la búsqueda** | Copilot explica brevemente por qué falló y sugiere verificaciones ("¿Revisa la ortografía? ¿Usa tipos de archivo correctos?") |

### 4.2 Integración con el Flujo de Trabajo

- **Desde el resultado:** Un clic en un resultado de búsqueda abre el documento en vista previa o lo añade al editor.
- **Convertir en tarea:** Un clic en "Crear tarea desde este resultado" llena el formulario de tarea con información del documento (título, hallazgos clave, metadatos).
- **Añadir etiqueta:** Un clic en "Añadir etiqueta" aplica una etiqueta predefinida o abre el diálogo para crear una nueva.

## 5. Comportamiento Responsive

### 5.1 Desktop (12 columnas)

- **Campo de búsqueda:** `--width-50%` con botón `--button-primary` a la derecha
- **Filtros:** Dos columnas de filtros (tipo/fecha a la izquierda, etiquetas/resultado a la derecha)
- **Lista de resultados:** Hasta 6 resultados visibles en una grid de 2 columnas con 3 filas
- **Vista previa:** Panel lateral derecho `--width-300px` al hacer clic en un resultado
- **Estado vacío:** Mensaje centrado con `--font-size-lg (16px)` `--color-texto-secundario` y CTA "--button-primary"

### 5.2 Tablet (768px - 1024px)

- **Campo de búsqueda:** `--width-100%`, altura `--height-44px` táctil
- **Filtros:** Uno por "pantalla", scroll vertical
- **Lista de resultados:** 1 resultado por "pantalla", scroll vertical
- **Vista previa:** Modal centrado `--width-90%` `--height-70%` con el contenido del documento
- **Estado vacío:** Mensaje centrado, CTA "--button-primary" para intentarlo de nuevo

### 5.3 Mobile (< 768px)

- **Campo de búsqueda:** `--height-44px` obligatorio, `--width-100%`, botón `--button-primary` a la derecha dentro del mismo renglón
- **Filtros:** Uno por pantalla, selector dropdown `--font-size-sm (12px)`
- **Lista de resultados:** 1 resultado por "pantalla", scroll vertical
- **Vista previa:** Modal centrado `--width-95%`, el contenido hace scroll dentro del modal
- **Estado vacío:** Modal centrado con mensaje y CTA "--button-primary" "Realizar nueva búsqueda"

## 6. Actualización de Trazabilidad

### 6.1 OBS-002: Estado Actualizado

| Campo | Valor Anterior | Nuevo Valor (Fase 3.4) |
|-------|----------------|------------------------|
| **Identificador** | OBS-002 | OBS-002 |
| **Descripción** | Componente o filtro que permite al usuario buscar, filtrar y parser contenido dentro de la Biblioteca Documental. Actualmente el diseño no especifica cómo el Copilot extrae y presenta información de documentos cargados (.md, .txt, .json, .yaml, .csv). Falta definir el flujo de "parser de contenido" que muestra hallazgos relevantes al usuario. | Mismo texto, pero ahora documentado que la búsqueda básica está implementada y la búsqueda avanzada se define en Fase 3.4 |
| **Pantallas afectadas** | Biblioteca Documental | Biblioteca Documental (confirmado en todas las pantallas) |
| **Clasificación** | A. UX/UI - Pendiente de definición de filtro/parser en componente de documentos | A. UX/UI - Definido: búsqueda básica implementada, búsqueda avanzada definida en Fase 3.4 |
| **Severidad** | Baja | Baja (sin cambios) |
| **¿Bloquea el avance a wireframes?** | No | No (búsqueda básica ya implementada) |
| **Fase de resolución** | Fase 3.1 o Fase 3.2 | Fase 3.4 - Alcance definido y documentado |
| **Evidencia** | Documentado en PHASE_3_0_1_UX_VALIDATION.md | Actualizado en PHASE_3_4_SEARCH_SPECIFICATION.md, PHASE_3_4_REVIEW.md, OBSERVATIONS_TRACEABILITY.md |

### 6.2 Evidencia de Resolución

1. **Búsqueda básica implementada** en `HIGH_FIDELITY_SCREENS.md` §5 (Biblioteca Documental):
   - Campo de búsqueda funcional
   - Filtros por tipo, fecha, etiquetas
   - Resultados con fragmento coincidente
   - Estado "sin resultados"

2. **Definición de alcance en Fase 3.4** documentada en `PHASE_3_4_SEARCH_SPECIFICATION.md`

3. **Trazabilidad mantenida** en `OBSERVATIONS_TRACEABILITY.md`

4. **No se introdujeron funcionalidades fuera del MVP** - todas las capacidades definidas están dentro del alcance del producto

### 6.2 AGENT_ROADMAP.md

**NOTA:** El archivo `AGENT_ROADMAP.md` no existe en el repositorio. No se ha modificado ya que no está presente. Si en el futuro se crea, la trazabilidad de OBS-002 debería añadirse como:

```
# SHARDOPS Agent Roadmap
- OBS-002: Parser de contenido documental - Búsqueda básica implementada en Fase 3.4, búsqueda avanzada planificada para Fase 3.5+
```

## 5. Restricciones (reiteradas)

- **No implementar código:** Esta fase es de documentación y especificación.
- **No instalar dependencias:** No se añaden nuevas librerías ni herramientas.
- **No modificar PRD ni decisiones aprobadas sin autorización:** El scope definido aquí respeta las decisiones previas.
- **No modificar ADRs:** Los documentos de decisiones arquitectónicas permanecen intactos.
- **No modificar arquitectura técnica:** El scope define qué se documenta, no cambios en la arquitectura.
- **No realizar commits:** Documentación únicamente.

## 6. Dictamen

### Determinación: ALCANCE DEFINIDO PARA OBS-002

El alcance de OBS-002 ha sido definido y documentado en esta Fase 3.4:

1. **Queda definido el alcance del MVP:** Búsqueda básica por título, tipo, fecha, etiquetas, con fragmentos de resultado. Esto está implementado y es funcional.

2. **Qué pertenece al MVP:** Las 6 capacidades listadas en la sección 3.1. El usuario puede buscar y filtrar documentos en la Biblioteca Documental de manera básica pero efectiva.

3. **Qué se posterga:** Búsqueda semántica, búsquedas en formatos adicionales, booleanos, fuzzy search. Estas capacidades están documentadas para futuras fases (Fase 3.5+).

4. **OBS-002 queda cerrada en cuanto a su definición de alcance:** La observación original definía un problema ("falta definir el flujo de parser"), y este problema ha sido resuelto definiendo el alcance: la búsqueda básica está implementada y la búsqueda avanzada se define para fases posteriores.

5. **No se introducen funcionalidades nuevas arbitrarias:** Todas las capacidades definidas responden a necesidades reales del usuario dentro del alcance del MVP, no se han inventado funcionalidades solo para llenar espacio.

### 6.2 Dictamen Final de Fase 3.4

**Fase 3.4 completada: Alcance de OBS-002 definido y documentado.**

- **Búsqueda básica** implementada y verificada en Biblioteca Documental
- **Alcance documentado** para evolución futura (Fase 3.5+)
- **No se introducen funcionalidades fuera del MVP**
- **Trazabilidad completa** mantenida en todos los documentos
- **El usuario puede buscar y filtrar documentos** en la Biblioteca Documental de manera básica y efectiva

**Firma:** Sistema de validación SHARDOPS Fase 3.4

**Fecha:** 2026-12-17

---
**Fin de la Specification de Búsqueda Fase 3.4**