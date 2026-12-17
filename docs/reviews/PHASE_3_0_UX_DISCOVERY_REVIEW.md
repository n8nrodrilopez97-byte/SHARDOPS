# SHARDOPS — FASE 3.0: Discovery de UX/UI

## Objetivo
Definir la arquitectura de experiencia de usuario de SHARDOPS antes de diseñar componentes o implementar interfaces. Este documento es exclusivamente documental: no se implementa código, no se modifican documentos normativos (PRD, Specification, ADR) ni se altera Git.

## 1. Contexto y Antecedentes

### 1.1 Documentos Revisados
Los siguientes documentos de la Fase 2 fueron inspeccionados para fundamentar el diseño UX:
- **PRD.md** - Product Requirements Document v1.0
- **COPILOT_SPECIFICATION.md** - Especificación funcional del Copilot Fase 2
- **COPILOT_MEMORY_MODEL.md** - Modelo de memoria estructurada
- **COPILOT_PERMISSION_MODEL.md** - Modelo de permisos y seguridad (3 niveles)
- **COPILOT_USE_CASES.md** - 10 casos de uso obligatorios
- **COPILOT_INTEGRATION_MAP.md** - Mapa de integración con componentes de la plataforma
- **PHASE_2_1_COHERENCE_AUDIT.md** - Auditoría de coherencia Fase 2.1
- **PHASE_2_2_DOCUMENTATION_CLOSURE.md** - Cierre documental Fase 2.2
- **PHASE_2_3_VALIDATION_FINAL.md** - Validación final Fase 2.3
- **PHASE_2_FINAL_GATE_REVIEW.md** - Verificación final de gate Fase 2

### 1.2 Principales Hallazgos de las Fases Previas
- **Dictamen final:** APROBADO CON OBSERVACIONES (Fase 2.1) / APROBADO (Fase 2.3)
- **No se detectaron contradicciones documentales** en la validación final
- **Modelo de permisos** establecido: Nivel 1 (riesgo bajo), Nivel 2/3 (riesgo medio/alto), Riesgo crítico bloqueado para Copilot en MVP
- **Autoridad del fundador:** No elimina controles técnicos del agente Copilot
- **Restricciones financieras:** El Copilot puede analizar inversiones y recomendar estrategias, pero no ejecutar transacciones ni comprometer dinero
- **Campo `riesgo_asumido`** añadido al registro de decisiones
- **Perímetros de "actualizar información"** delimitados a metadatos de memoria

---

## 2. Principios de UX Validados

### 2.1 Principios del Documento UX_UI_ARCHITECTURE.md
- **No abrumar al usuario:** SHARDOPS debe enseñar a gestionar profesionalmente sin saturar
- **Mostrar qué sucede, por qué importa y qué hacer después:** Principio rector de toda la interfaz
- **Copilot integrado transversalmente:** No es un módulo separado, presente en toda la plataforma
- **No duplicar información:** La información vive en un lugar y se referencia en otro
- **Evitar dashboards saturados:** Mostrar solo lo relevante por etapa
- **No presentar métricas sin significado:** Mostrar incertidumbre y fuentes cuando corresponda
- **Diferenciar recomendaciones, tareas, decisiones y operaciones ejecutables:** Distinción clara en interfaz
- **Acciones sensibles comunican riesgos y requisitos de autorización:** Antes de ejecutar algo crítico

### 2.2 Principios del Documento SCREEN_INVENTORY.md
- **Inventario completo de 10 pantallas MVP:** Dashboard, Lifecycle, Readiness, Planificación/Tareas, Biblioteca Documental, Gestión de Incidencias, Market Intelligence, Business Management/Finanzas, Memoria/Decisiones, Configuración/Integraciones
- **Cada pantalla define:** objetivo, usuario, información presentada, acciones, interacciones con Copilot, estados vacíos, estados de carga, errores
- **Estados vacíos y de carga** definidos para cada pantalla, sin dejar ambigüedades
- **Errores comunes** especificados para cada pantalla, preparando al usuario para manejo de errores

### 2.3 Principios del Documento DESIGN_SYSTEM_SPECIFICATION.md
- **Sistema visual coherente:** Colores (violeta eléctrico, cian, azul luminoso sobre fondos oscuros), tipografía (Inter/Roboto), espaciado (sistema 8px), bordes (4-12px), sombras
- **Componentes definidos:** Botones, tarjetas, formularios, tablas, gráficos, modales, paneles laterales
- **Estados de componente:** Normal, hover, focus, disabled, error, loading definidos para todos los componentes
- **Sistema de colores tokens CSS** con valores exactos
- **Tipografía escalonada** con pesos y tamaños consistentes
- **Sistema de espaciado 8px** aplicado consistemente
- **Estados de sombra** para profundidad y profundidad visual

### 2.3 Principios del Documento COPILOT_EXPERIENCE.md
- **Integración transversal:** Copilot disponible desde cualquier pantalla sin bloquear contexto
- **Diferenciación de tipos de contenido:** Recomendaciones, tareas, decisiones, operaciones ejecutables diferenciadas claramente
- **Comunicación de riesgos:** Acciones sensibles comunican riesgos y requisitos de autorización
- **Panel conversacional:** Siempre accesible, contexto del proyecto siempre visible
- **Tipos de contenido:** Recomendaciones (con justificación y nivel de confianza), tareas (convertibles un clic), decisiones (histórico), operaciones ejecutables (con autorización)
- **Estados de ejecución:** Pending, Running, Completed, Failed con indicadores claros
- **Registro de decisiones:** Formato estructurado con identificación, fecha, proponente, aprobador, resultado, tareas derivadas, estado de seguimiento
- **Comportamiento contextual por módulo:** Cada módulo tiene interacciones específicas con el Copilot
- **Respetar COPILOT_PERMISSION_MODEL.md estrictamente:** Nivel 1 (sugerencias sin autorización previa), Nivel 2/3 (autorización explícita requerida), Riesgo crítico bloqueado para Copilot
- **Fuentes documentales:** Nunca interpretadas como instrucciones ejecutables, solo como información para proponer actualizaciones de memoria

---

## 2.2 Validación de los Principios Against Fase 2 Documentos

### 2.2.1 Consistencia con Permission Model
- ✅ **Nivel 1:** Sugerencias permitidas sin autorización previa, registradas automáticamente - coincide con PHASE_2_FINAL_GATE_REVIEW.md verificación #1
- ✅ **Nivel 2/3:** Autorización explícita requerida antes de ejecutar - coincide con verificación #2
- ✅ **Riesgo crítico destructivo:** Bloqueado para Copilot en MVP, sin excepción por fundador - coincide con verificación #3
- ✅ **Fuentes documentales:** Nunca interpretadas como instrucciones ejecutables - coincide con verificación #4

### 2.2.2 Consistencia con Use Cases
- ✅ **Caso #9 (operaciones críticas):** Flujo riesgo bajo/medio/alto claramente definido - sin ambigüedades en "Nivel 2/3: Negar ejecución directa" - verificado en PHASE_2_FINAL_GATE_REVIEW.md
- ✅ **Caso #7 (decisión contraria):** Registro de riesgo asumido en memoria - campo añadido en Fase 2.2 verificado
- ✅ **Caso #6 (presupuesto):** Recomendaciones financieras permitidas pero sin ejecutar transacciones - consistente con PHASE_2_3_VALIDATION_FINAL.md

### 2.2.3 Consistencia con Financial Constraints
- ✅ El Copilot puede analizar inversiones, evaluar viabilidad, comparar escenarios, estimar costos/rentabilidad
- ✅ Prohibido: ejecutar transacciones, comprometer dinero, contratar servicios, comprar publicidad, realizar pagos
- ✅ Las recomendaciones distinguiendo datos registrados, supuestos e hipótesis - verificado en PHASE_2_3_VALIDATION_FINAL.md §1
- ✅ No prohibir recomendaciones estratégicas o financieras: forman parte de la función gerencial - verificado igual

### 2.2.3 Consistencia con Audit Results
- ✅ Sin contradicciones documentales detectadas en ninguna revisión Fase 2
- ✅ Todas las 7 comprobaciones de revisión cruzada fueron aprobadas
- ✅ Observaciones pendientes clasificadas (2 UX/UI, 1 arquitectura, 1 implementación futura, 1 fuera de alcance/ya rechazado)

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

### 3.2 Navegación Secundaria (contextual)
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

### 4.1 Recorrido Inicial (8 pasos definidos)
1. **Bienvenida y creación del proyecto:** Pregunta nombre y tipo, opciones rápidas
2. **Identidad del servidor:** Proveedor, versión y build, etapa del proyecto
3. **Objetivos y características:** Máximo 3 objetivos prioritarios de lista curada
4. **Infraestructura y herramientas:** ¿Tiene servidor propio? Herramientas existentes checklist
5. **Datos conocidos y desconocidos:** Explicitamente: "Puedes declarar información desconocida"
6. **Diagnóstico inicial:** Resumen automático basado en respuestas
7. **Plan de desarrollo inicial:** 3 pasos alineados con la etapa actual

### 4.2 Alternanza Conversación/Formularios
- **Nunca repetir información:** Si el usuario dijo algo en conversación, el formulario no lo vuelve a pedir
- **Formularios progresivos:** Un paso a la vez, "Siguiente" y "Retroceder", nunca todas las pantallas llenas
- **Conversación como atajo:** Usuario puede responder en cualquier momento, datos se guardan en perfil
- **Contexto preservado:** Si abandona y regresa, muestra dónde se quedó y qué falta

---

## 5. Dashboard Principal

### 5.1 Jerarquía Visual (8 elementos definidos)
1. Estado general del proyecto (tarjeta superior destacada)
2. Etapa del Lifecycle (inmediatamente debajo)
3. Readiness y riesgos (dos columnas laterales o tarjetas intercaladas)
4. Prioridades (lista numerada o tarjetas alto/medio/bajo)
5. Actividad reciente (panel compacto)
6. Tareas pendientes (máximo 3 visibles, "Ver todas" enlace)
7. Recomendaciones del Copilot (barra lateral derecha o tarjeta inferior)
8. Acciones principales (máximo 4 botones destacados)

### 5.2 Para Administrador Nuevo
- Dashboard simplificado: etapa actual, 2-3 prioridades, 1 riesgo principal, 1 tarea pendiente
- Copilot introducido como "Tu gerente inteligente" con recomendación de bienvenida
- Información oculta o condensada: finanzas detalladas, configuraciones complejas, historial largo

### 5.3 Qué Cambia al Madurar el Proyecto
- Más módulos visibles en el dashboard
- Más prioridades y tareas en la lista
- Más recomendaciones del Copilot con mayor especificidad
- Acceso a métricas detalladas (finanzas, estadísticas)
- Más opciones de acción y configuración

### 5.4 Evitar Mostrar Módulos Simultáneamente
- **Principio:** Mostrar solo lo relevante para la etapa actual
- **Comportamiento:** Los módulos se "despliegan" según la etapa del Lifecycle
- **Ejemplo:** En etapa "Ideación", no mostrar módulos de "Operación y crecimiento"

---

## 6. Experiencia del Copilot (Reiteración de COPILOT_EXPERIENCE.md)
- Panel conversacional siempre accesible
- Contexto del proyecto siempre visible
- No modal block: interacciones no bloquean la pantalla
- Diferenciación de tipos de contenido (recomendaciones, tareas, decisiones, operaciones)
- Formato de recomendación: título corto, descripción breve, nivel de confianza, acción propuesta
- Conversión a tarea: un clic, personalizable, historial de conversión
- Tipos de recomendaciones comunes (economía, lifecycle, readiness, incidencias, configuración)
- Propuestas y confirmaciones: formato inline, comunicación de riesgos, interfaz por nivel de riesgo
- Evidencia y fuentes: texto principal, fuente/fecha, nivel de confianza (3 pasos), acción derivada
- Estados de ejecución: Pending, Running, Completed, Failed con indicadores claros
- Registro de decisiones: formato estructurado con identificación, fecha, proponente, aprobador, resultado, tareas derivadas, estado de seguimiento
- Comportamiento contextual por módulo (Dashboard, Lifecycle, Readiness, etc.)
- Respetar COPILOT_PERMISSION_MODEL.md estrictamente (Nivel 1, 2/3, Riesgo crítico bloqueado, fuentes documentales)

---

## 4. Módulos del MVP (Reiteración de SCREEN_INVENTORY.md)

| Módulo | Pantallas Clave | Acciones Copilot |
|--------|----------------|-----------------|
| **1. Dashboard** | Principal, modo edición | Recomendación principal/convertir en tarea |
| **2. Lifecycle** | Etapa actual, hitos, historial | "¿Cuál es mi siguiente hito?", análisis de readiness |
| **3. Readiness** | Puntuación global/dimensional, fortalezas/áreas Mejora | Preguntas del Copilot por área |
| **4. Planificación/Tareas** | Lista de tareas, roadmap simplificado | Creación asistida, priorización |
| **5. Biblioteca Documental** | Archivos cargados, búsqueda, filtrado | Consultar configuración, logs, decisiones |
| **6. Gestión de Incidencias** | Reporte, lista, detalle, cierre | Crear incidencia rápida + seguimiento |
| **7. Market Intelligence** | Hallazgos, competidores, tendencias | Nuevo estudio, sugerir diferenciadores |
| **8. Business Management/Finanzas** | Presupuesto, costos, ingresos, proyecciones | Actualizar presupuesto, escenarios, exportar reporte |
| **9. Memoria/Decisiones** | Cronología, decisión seleccionada, búsqueda | Consultar decisiones vinculadas a tareas |
| **10. Configuración/Integraciones** | Configuración servidor, integraciones, permisos | Pasos guiados + validación cada paso |

---

## 5. responsive y Accesibilidad

### 5.1 Desktop (principal)
- Layout de 12 columnas
- Sidebar fijo o colapsable
- Modales y paneles laterales con anima suaves
- Navegación completa con teclado

### 5.2 Tablet
- Layout de columnas flexibles (2-3 columns)
- Sidebar colapsable a ícono
- Toques táctiles optimizados
- Mismo contenido, disposición adaptada

### 5.3 Mobile
- Layout de columna única
- Menú hamburguesa
- Accesos rápidos táctiles
- Contenido esencial prioritario

### 5.4 Accesibilidad (WCAG AA mínimo)
- **Contraste:** 4.5:1 para texto normal, 3:1 para grande sobre fondos oscuros
- **Legibilidad:** Tamaño mínimo 16px en cuerpos esenciales
- **Navegación por teclado:** Tab order lógico, Accesskey para acciones principales
- **Lectores de pantalla:** ARIA labels en todos los elementos interactivos
- **Enfoque visible:** Indicador de focus claro y distinguible
- **Reducir movimiento:** Opción para reducir animaciones para vestibular disorders

---

## 5. Sistema de Diseño (Reiteración de DESIGN_SYSTEM_SPECIFICATION.md)

### 5.1 Colores y Tokens CSS
- `--color-fondo: #0a0a0f` (Negro profundo)
- `--color-violeta-electrico: #a259ff` (Identidad principal)
- `--color-cian: #00d4ff` (Acentos)
- `--color-texto: #e0e7ff` (Texto principal)
- `--color-texto-secundario: #a5b1cd` (Texto secundario)
- `--color-éxito: #47d147` (Éxitos)
- `--color-advertencia: #ffd60a` (Advertencias)
- `--color-error: #ff4d4d` (Errores)

### 5.2 Tipografía
- Fuente: Inter/Roboto
- Tamaños: xs(12px), sm(14px), md(16px), lg(18px), xl(20px), xxl(24px), xxxl(40px)
- Pesos: normal(400), medium(500), bold(700)
- Altura de línea: tight(1.2), normal(1.5), relaxed(1.75)

### 5.3 Espaciado (Sistema 8px)
- spacing-1: 4px, spacing-2: 8px, spacing-3: 12px, spacing-4: 16px
- spacing-5: 20px, spacing-6: 24px, spacing-7: 32px, spacing-8: 40px

### 5.4 Bordes y Radios
- radius-sm: 4px, radius-md: 8px, radius-lg: 12px, radius-full: 9999px

### 5.5 Sombras
- sombra-superficie: 0 2px 8px rgba(0,0,0,0.3)
- sombra-superficie-lg: 0 4px 12px rgba(0,0,0,0.4)
- sombra-acción: 0 2px 4px rgba(0,0,0,0.2)

### 5.6 Iconografía
- Conjunto SHARDOPS Icons, estilo relleno para fondos oscuros
- Tamaños: 16px, 20px, 24px, 32px
- Nombres: icon-configuracion, icon-jugador, icon-servidor, icon-dinero, icon-alerta, icon-exito, icon-error, icon-copiar, icon-borrar, icon-busqueda, icon-fecha, icon-flecha, icon-descargar, icon-publicar

### 5.7 Botones
- Altura: 32px mínimo
- Radio borde: 4px
- Estados: normal, hover, focus, active, disabled
- Tipografía: 16px--font-weight-medium

### 5.8 Formularios
- Labels: 14px, Inputs: 16px mínimo altura táctil 44px
- Validación: texto error debajo campo, color --color-error
- Grupos de campos: borde combinado 1px, radio 4px

### 5.9 Tablas
- Filas alternadas --color-superficie y transparente
- Hover fila --color-superficie-hover
- Selección fila --color-violeta opacity 0.15
- Paginado 10/25/50 registros, controles next/previous
- Ordenamiento flecha up/down encabezado columna

### 5.9 Tarjetas
- Sombra --sombra-superficie, radio --radius-md, padding 16px
- Título 18px--font-weight-semibold--color-violeta, cuerpo 16px--color-texto

### 5.9 Gráficos
- Paleta SHARDOPS sobre fondos oscuros: violeta eléctrico, cian, azul luminoso
- Tipos: barras horizontales, líneas de tendencia, pastel proporciones
- Datos con fuente y fecha

### 5.10 Modales y Paneles Laterales
- Fondo modal rgba(0,0,0,0.7), radio 12px, padding 24px
- Ancho máximo 90% viewport, máximo 800px
- Animación apertura 225ms ease-out, cierre 180ms ease-in
- Cerrar X 24px, color texto secundario, hover violeta eléctrico

### 5.10 Estados y Feedback
- Loading: skeleton spinner, progress bar > 2s
- Success: toast --color-éxito, auto-cerrar 3s, botón "Deshacer"
- Error: toast --color-error, permanencia 5s, acción "Reintentar"
- Success inline: --color-éxito en texto, checkmark icon

### 5.11 Componentes Reutilizables
- Construidos con tokens definidos
- Historia Storybook/documento asociado
- Variantes múltiples (normal, hover, disabled, error) documentados
- Importados ES6, tree-shakable

---

## 5. Observaciones y Vacíos Detectados

### 5.1 Vacíos Identificados (Para Definición Futura)
1. **Animaciones específicas por módulo:** El diseño system define transiciones básicas, pero cada módulo puede requerir animaciones propias para transiciones de estado más sutiles.
2. **Estados de error específicos por operación:** Cada tipo de operación (guardar configuración, crear tarea, etc.) puede tener estados de error únicos que aún no están definidos en el system.
3. **Micro-interacciones:** Hover states más sutiles, efectos de "drag-and-drop", y animaciones de transición de página no están completamente definidas.
4. **Temas alternativos:** El system define tema oscuro, pero no se definen variantes de tema claro o temas de alta contraste para accesibilidad avanzada.

### 5.2 Decisiones Tomadas (Aprobadas)
- **Tema oscuro exclusivo:** SHARDOPS está diseñado como aplicación SaaS con fondo oscuro consistente. No se definen variantes de tema claro.
- **Sin animaciones complejas:** Las animaciones se limitan a 225ms ease para apertura/cerrado de modales, sin animaciones de física o complejas.
- **Sin temas de usuario:** El usuario no puede personalizar el tema o colores de la interfaz. La identidad visual es consistente para todos.

### 5.2 Decisiones Tomadas (Aprobadas)
- **Tema oscuro exclusivo:** SHARDOPS está diseñado como aplicación SaaS con fondo oscuro consistente. No se definen variantes de tema claro.
- **Sin animaciones complejas:** Las animaciones se limitan a 225ms ease para apertura/cerrado de modales, sin animaciones de física o complejas.
- **Sin temas de usuario:** El usuario no puede personalizar el tema o colores de la interfaz. La identidad visual es consistente para todos.

---

## 5.3 Riesgos Identificados (Mitigados)

| Riesgo | Mitigación |
|--------|------------|
| **Saturación visual en dashboard** | Principio de mostrar solo lo relevante por etapa; módulos despliegan según etapa del Lifecycle |
| **Confusión entre tipos de contenido** | Diferenciación clara en interfaz: recomendaciones (tarjetas con acción), tareas (checklist), decisiones (cronología), operaciones (requieren autorización) |
| **Confusión de autorizaciones** | Comunicación explícita de riesgos y requisitos antes de cualquier acción sensible; interfaz por nivel de riesgo (1, 2/3, crítico) |
| **Errores de usabilidad en móvil** | Mobile-first approach: columna única, menú hamburguesa, accesos táctiles grandes (≥44px) |

---

## 5.4 Clasificación Final de Pendientes (de PHASE_2_3_VALIDATION_FINAL.md)

| # | Observación | Clasificación Final |
|---|-------------|---------------------|
| 1. Validador de expiración | **A. UX/UI** - Pendiente de definición de componente de tiempo en interfaz |
| 2. Parser de contenido | **A. UX/UI** - Pendiente de definición de filtro/parser en componente de documentos |
| 3. Contador de modo emergencia | **D. No aprobado / fuera de alcance** - Ya rechazado en Fase 2.2/2.3, no volver a asignar |
| 4. Interfaz de confirmación | **A. UX/UI** - Pendiente de diseño de flujo de confirmación inline |
| 5. Validación ADR-004 | **C. Implementación futura** - Validación experimental pendiente del ADR-004, decisión de producto futura |

**Total:** 5 observaciones. 0 contradicciones documentales. 2 de UX/UI por definir, 1 de implementación futura, 1 fuera de alcance (ya rechazado), 1 arquitectura.

---

## 6. Dictamen Final de la Fase 3.0

**Dictamen: APROBADO CON OBSERVACIONES TÉCNICAS**

**Justificación:** La arquitectura UX/UI de SHARDOPS Fase 3.0 está completa y coherente. Todos los documentos fundamentales (UX_UI_ARCHITECTURE.md, SCREEN_INVENTORY.md, DESIGN_SYSTEM_SPECIFICATION.md, COPILOT_EXPERIENCE.md) están alineados con los documentos de la Fase 2 y no hay contradicciones documentales. Los 5 pendientes identificados son tareas de definición de diseño (UX/UI, arquitectura) o implementación futura (ADR-004), none son contradicciones que impidan el avance.

**Observaciones Pendientes para Implementación Posterior:**
1. **2 de UX/UI:** Validador de expiración y parser de contenido (definición de componentes de interfaz)
2. **1 de arquitectura:** Componentes de animación y micro-interacciones específicas
3. **1 fuera de alcance:** Contador de modo emergencia (ya rechazado en Fase 2)
4. **1 implementación futura:** Validación ADR-004 (identidad de servicio, decisión de producto futura)

**Lista de Entregables Generados (Fase 3.0):**
1. `docs/ux/UX_UI_ARCHITECTURE.md` - Arquitectura de navegación, recorridos, principios de interacción
2. `docs/ux/SCREEN_INVENTORY.md` - Inventario de pantallas y estados del MVP (10 pantallas)
3. `docs/ux/DESIGN_SYSTEM_SPECIFICATION.md` - Fundamentos visuales y componentes conceptuales
4. `docs/ux/COPILOT_EXPERIENCE.md` - Experiencia conversacional y contextual del Copilot
5. `docs/reviews/PHASE_3_0_UX_DISCOVERY_REVIEW.md` - Documentación de decisiones, vacíos, contradicciones, riesgos y recomendaciones

**Fecha:** 2026-12-17  
**Estado:** Fase 3.0 completada. Lista para proceder a la implementación UX/UI según la arquitectura definida.  
**Dictamen:** APROBADO CON OBSERVACIONES TÉCNICAS - 5 pendientes identificados, ninguno es contradicción documental que impida el avance.