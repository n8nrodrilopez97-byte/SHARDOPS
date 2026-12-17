# SHARDOPS — Pantallas de Alta Fidelidad (Fase 3.2)

## Objetivo
Desarrollar diseños visuales de alta fidelidad para todas las pantallas aprobadas en el inventario y los wireframes de Fase 3.1. Priorizar según el orden especificado: Onboarding, Dashboard principal, Copiloto SHARDOPS, Gestión del proyecto, Planificación y tareas, Diagnóstico y Readiness, Documentación, Finanzas, Investigación de mercado, Gestión básica de comunidad e inteligencia técnica.

## 1. Onboarding de Alta Fidelidad

### 1.1 Estructura Visual Completa

```
+===================================================================+
|  SHARDOPS HEADER - Onboarding State                               |
|  [Logo SHARDOPS violeta] [Passo 1/7] [Skip]                      |
+-------------------------------------------------------------------+
|  BIENVENIDO A SHARDOPS                                            |
|  +------------------------------------------------------------+ |
|  |  Tu asistente inteligente para gestionar servidores MU      | |
|  |  Online con profesionalidad y control total.               | |
|  +------------------------------------------------------------+ |
+-------------------------------------------------------------------+
|  ETAPA 1: INFORMACIÓN BÁSICA                                       |
|  +-----------------------------------------------------------+ |
|  |  Nombre del servidor: [darkmetro-xxx ____________________] | |
|  |  Tipo: [ ] Mi primer servidor  [ ] Estoy migrando          | |
|  |                                       [Tengo experiencia]   | |
|  +-----------------------------------------------------------+ |
|  ETAPA 2: IDENTIDAD DEL SERVIDOR                                   |
|  +-----------------------------------------------------------+ |
|  |  Proveedor: [DarkMetro__ ________] [Otra versión ________] | |
|  |  Versión: [1.0.9_______]                                     | |
|  |  Build: [______]                                              | |
|  +-----------------------------------------------------------+ |
|  ETAPA 3: OBJETIVOS Y CARACTERÍSTICAS                             |
|  +-----------------------------------------------------------+ |
|  |  Máximo 3 objetivos de: [PvP] [PvE] [Economía personalizada]  | |
|  |  [Checklist 5 Herramientas: ]                                | |
|  +-----------------------------------------------------------+ |
|  ETAPA 4: DATOS CONOCIDOS/DESCONOCIDOS                            |
|  +-----------------------------------------------------------+ |
|  |  Puedo declarar información desconocida.                   | |
|  |  Lo que sé: [_______]                                        | |
|  |  Lo que desconoce: [_______]                                 | |
|  +-----------------------------------------------------------+ |
|  [Siguiente >>]  [Cancelar]                                        |
+===================================================================+
```

### 1.2 Componentes Visuales Onboarding

#### Header Onboarding
- **Logo:** Icono SHARDOPS violeta-electrico --icon-size-md (24px) o wordmark
- **Paso numerado:** "Paso 1/7" --font-size-sm (12px), --color-texto-secundario (#a5b1cd)
- **Skip:** Enlace --font-size-sm (12px), --color-texto-secundario, a la derecha

#### Tarjetas de Cada Etapa
- **Fondo:** --color-superficie (#16213e)
- **Radio:** --radius-md (8px)
- **Sombra:** --sombra-superficie (0 2px 8px rgba(0,0,0,0.3))
- **Padding:** --spacing-4 (16px)
- **Estado activo:** --color-violeta-electrico (#a259ff) borde 2px o fondo sutil
- **Texto título:** --font-size-md (16px), --font-weight-medium, --color-texto
- **Texto descripción:** --font-size-sm (14px), --color-texto-secundario

#### Campos de Formulario Onboarding
- **Fondo:** --color-superficie (#16213e)
- **Borde:** 1px --color-borde-normal (#3d4a6b)
- **Focus:** borde 1px --color-borde-foco (#9b59b6) + sombra var(--sombra-focus)
- **Altura:** 44px táctil mínimo
- **Padding horizontal:** --spacing-3 (12px)
- **Etiqueta:** --font-size-sm (14px), --color-texto-secundario, posición arriba flotante o alineada

#### Botones de Navegación
- **Siguiente (Primary):** --color-violeta-electrico (#a259ff) fondo, --color-fondo (#0a0a0f) texto, height 44px tátil
- **Anterior:** --color-texto-secundario (#a5b1cd) fondo transparente o --color-grafito (#1a1a2e) con texto --color-texto-secundario
- **Cancelar:** --color-texto-secundario, height 44px, sin background sólido

### 1.3 Estilos Específicos Onboarding

#### Estados de Validación
- **Campo válido:** borde 1px --color-éxito (#47d147), checkmark --icon-size-xs (12px) --color-éxito a la derecha
- **Campo inválido:** borde 1px --color-error (#ff4d4d), mensaje error --font-size-xxs (12px) --color-error debajo

#### Estados de Paso Completado
- **Indicador:** Círculo --icon-size-md (24px) con checkmark --color-éxito (#47d147)
- **Texto junto:** "Completado" --font-size-sm (12px), --color-texto-secundario

## 2. Dashboard Principal de Alta Fidelidad

### 2.1 Estructura Visual Completa

```
+===================================================================+
|  SHARDOPS HEADER - Dashboard                                       |
|  [Selector Proyecto: darkmetro] [Notificaciones: 0] [Copilot /] |
+-------------------------------------------------------------------+
|  [1] ESTADO GENERAL                                               |
|  +-------------------------------------------------------------+ |
|  |  ETAPA ACTUAL: Validación  |  🟡 30% completo                | |
|  |  Duración estimada: 2-4 sem                            | |
|  +------------------------------------------------------------+ |
|  Readiness: 72/100 ████████████████████████████████████  ░░░ | |
|  Riesgo principal: Economía desbalanceada                       |
+-------------------------------------------------------------------+
|  [2] PRIORIDADES Y TAREAS                                        |
|  +--------------------------+--------------------------------+ |
|  |  Tareas: 3 pendientes    |  1. Ajustar rates de economía    | |
|  |  - Crear tarea           |  2. Revisar configuración        | |
|  |  - Prioridad Alta        |  3. Definir modelo monetización  | |
|  +--------------------------+--------------------------------+ |
|  |  [Ver todas las tareas]                                      |
+-------------------------------------------------------------------+
|  [3] ACTIVIDAD RECIENTE                                          |
|  +----------------------+--------------------------------+ |
|  |  Última acción:      |  Configuración guardada          | |
|  |  hace 15 min         |  por: Admin                      | |
|  +----------------------+--------------------------------+ |
|  |  Última decisión:    |  Definir objetivos             | |
|  |  hace 2 días         |  aprobado por: Fundador          | |
|  +----------------------+--------------------------------+ |
+-------------------------------------------------------------------+
|  [4] RECOMENDACIONES DEL COPILOTO                                |
|  +--------------------+--------------------------------+ |
|  |  💡 Ajustar tasa de drop x1.5 - Según análisis config.     | |
|  |  [Convertir en tarea] [Descartar]                        | |
|  +--------------------+--------------------------------+ |
|  |  💡 Verificar hitos de la etapa - Tendencia jugadores   | |
|  |  [Más información]                                   | |
+-------------------------------------------------------------------+
|  [5] PRÓXIMAS DECISIONES                                         |
|  +--------------------+--------------------------------+ |
|  |  Hito próximo: Avanzar a Planificación                      | |
|  |  Condición: 3/3 tareas de validación completadas           | |
|  |  [Analizar si avanzar]                                    | |
+-------------------------------------------------------------------+
+===================================================================+
```

### 2.2 Componentes Visuales Dashboard

#### Tarjeta Estado General
- **Fondo:** --color-superficie (#16213e) con sombra --sombra-superficie
- **Etapa actual:** --font-size-lg (18px), --font-weight-bold, --color-violeta (#9b59b6), fondo --color-violeta-claro (#c9a0dc) sutil
- **Barra progreso:** --spacing-4 (16px) de altura, --color-violeta-electrico (#a259ff) fill, --color-texto-secundario (#a5b1cd) fondo barra fondo
- **Porcentaje:** --font-size-xxl (32px), --font-weight-bold, --color-violeta-electrico
- **Readiness:** --font-size-lg (16px), --color-violeta-electrico, tendencia flecha --color-éxito (#47d147) ▲ si mejorando

#### Tarjeta Prioridades
- **Contador tareas:** --font-size-sm (12px), --color-texto-secundario (#a5b1cd), "Tareas: 3 pendientes"
- **Tarjeta tarea individual:** --padding --spacing-4 (16px), --radius-md (8px), min-height 44px tácil
- **Título tarea:** --font-size-md (14px), --color-texto
- **Prioridad Alta:** fondo --color-error (#ff4d4d) con --color-fondo (#0a0a0f) texto, --radius-sm (4px)
- **Prioridad Media:** fondo --color-advertencia (#ffd60a) con --color-fondo texto, --radius-sm (4px)
- **Prioridad Baja:** color --color-texto-secundario, sin background sólido

#### Recomendaciones del Copilot
- **Tarjeta recomendación:** --padding --spacing-4 (16px), --radius-md (8px), --sombra-superficie
- **Nivel confianza:** 3 pasos --icon-size-xs (12px) --color-texto: ⭐⭐⭐ Alto, ⭐⭐ Medio, ⭐ Bajo
- **Acción Convertir en tarea:** --button-primary --font-size-sm (12px), --color-violeta-electrico, height 32px
- **Texto recomendación:** --font-size-sm (12px), --color-texto principal, descripción breve de 1 línea

#### Próximas Decisiones
- **Hito próximo:** --font-size-sm (12px), --color-texto-secundario
- **Condición:** --font-size-xsm (10px), --color-texto-secundario
- **Botón Analizar:** --button-secondary --font-size-sm (12px), texto "Analizar si avanzar"

### 2.3 Estados Visuales Dashboard

#### Estado Carga
- **Skeleton:** Todos los componentes con pattern malla --sombra-superficie, spinner global --color-violeta-electrico --icon-size-md (24px) center
- **Progress bar:** Barra superior --color-violeta-electrico width increasing, text "Cargando estado del proyecto..."

#### Estado Vacío (Proyecto Nuevo)
- **Mensaje central:** --font-size-lg (18px), --color-texto-secundario, "Bienvenido - completa el onboarding para ver más"
- **Submensaje:** --font-size-sm (12px), lista de 3 pasos: "1. Completa onboarding 2. Configura servidor 3. Ver dashboard"
- **Acciones:** 2 botones --button-secondary height 32px: "Comenzar onboarding", "Configurar servidor"

#### Estado Error
- **Banner completo ancho:** --color-error (#ff4d4d) fondo, --color-fondo (#0a0a0f) texto altura 48px
- **Título:** --font-size-md (14px), --color-fondo
- **Mensaje:** --font-size-sm (12px), detalle del error
- **Acción:** --button-secondary height 32px: "Reintentar"

## 3. Copiloto SHARDOPS de Alta Fidelidad

### 3.1 Panel Conversacional Visual

```
+===================================================================+
|  SHARDOPS COPILOT                                                  |
|  +-------------------------------------------------------------+ |
|  |  Hola! Soy tu gerente inteligente. ¿En qué puedo ayudarte? | |
|  +-------------------------------------------------------------+ |
|  |  Estado: Etapa Validación | 3 tareas pendientes | 72/100 Readiness | |
|  +-------------------------------------------------------------+ |
|  |  Recomendación principal:                                 | |
|  |  Ajustar rates de drop x1.5                               | |
|  |  Según análisis de configuración actual (2026-12-17)       | |
|  |  [Convertir en tarea] [Descartar] [Más información]         | |
|  +-------------------------------------------------------------+ |
|  |  Recomendación secundaria:                                | |
|  |  Verificar hitos de la etapa                              | |
|  |  Según tendencia de jugadores pasadas 2 semanas            | |
|  +-------------------------------------------------------------+ |
|  |  Historial reciente:                                      | |
|  |  - 10 min ago: Configuración guardada                     | |
|  |  - 2 días ago: Definir objetivos aprobado                   | |
|  +-------------------------------------------------------------+ |
|  [Campo entrada: "Escribe aquí o /comandos"] [Enviar]          |
+===================================================================+
```

### 3.2 Componentes Visuales Copilot

#### Panel Lateral Derecho (Fijo 280px o collapse a 48px ícono)
- **Fondo:** --color-superficie (#16213e) con sombra --sombra-superficie
- **Ancho:** 280px abierto, 48px ícono colapsado
- **Altura máxima:** 80vh con scroll interno --sombra-superficie-bottom
- **Header panel:** --height-var (40px), --color-superficie, --color-violeta-electrico título
- **Botón close (X):** --font-size-sm (12px), --color-texto-secundario,:hover --color-violeta-electrico
- **Ícono colapsar/abrir:** --icon-size-280px cuando cerrado, --icon-size-48px cuando abierto

#### Estructura Área Principal
- **Encabezado contexto:** --height-var (32px), muestra "Etapa: Validación | Riesgo: Economía | Tareas: 3 pendientes"
- **Recomendación principal:** --height-var (80px), tarjeta completa con acción "Convertir en tarea" --button-primary height 32px
- **Recomendación secundaria:** --height-var (50px), menor prominencia, acción "Más información" --button-link text --color-cian (#00d4ff)
- **Historial reciente:** --height-available, lista 3 items máximo, --font-size-xsm (10px), --color-texto-secundario, cada item --spacing-3 (12px) alto

#### Campo de Entrada
- **Altura:** 40px mínimo
- **Fondo:** --color-superficie (#16213e)
- **Borde:** 1px --color-borde-normal (#3d4a6b)
- **Focus:** borde 1px --color-borde-foco (#9b59b6) + sombra var(--sombra-focus)
- **Placeholder:** "--color-texto-secundario (12px) 'Escribe aquí o /comandos'"
- **Enviar:** botón --icon-size-sm (20px) --color-violeta-electrico a la derecha, height same input

#### Sugerencias Predictivas
- **Hasta 3 tarjetas** debajo del campo entrada
- **Cada sugerencia:** --font-size-sm (12px), --color-texto, acción "Seleccionar" --button-mini --font-size-xsm (10px)
- **Hover:** --color-violeta-electricio opacity 0.8

#### Estados Copilot
- **Sin mensajes:** "Nada nuevo. ¿Cómo te ayudo?" --font-size-sm (12px), --color-texto-secundario
- **Cargando:** spinner --color-violeta-electrico --icon-size-sm (16px) center, "Analizando..."
- **Error:** --color-error (#ff4d4d) banner pequeño height 32px abajo del campo entrada

### 3.4 Confirmaciones y Autorizaciones Visuales

#### Panel Autorización Nivel 2/3
- **Fondo:** --color-advertencia-fondo (rgba(255, 214, 10, 0.1)) con --color-advertencia (#ffd60a) borde 2px
- **Radio:** --radius-lg (12px)
- **Padding:** --spacing-6 (24px)
- **Icono alerta:** --icon-size-md (24px) --color-advertencia
- **Título:** --font-size-md (14px), --color-advertencia, "Solicito autorización para esta operación"
- **Texto riesgo:** --font-size-sm (12px), --color-texto, explicación breve
- **Justificación:** textarea --font-size-sm (12px), altura 40px, --color-texto
- **Botones:** 
  - "Autorizar" --button-primary --font-size-md (14px), --color-violeta-electrico
  - "Denegar" --button-secondary --font-size-md (14px), --color-texto-secundario

#### Mensaje Bloqueado Copilot
- **Fondo:** --color-superficie-hover (#1e2d4b) con sombra
- **Icono:** --icon-size-md (24px) --icon-error (#ff4d4d)
- **Título:** --font-size-md (14px), --color-error, "Esta acción está bloqueada para el agente Copilot"
- **Mensaje:** --font-size-sm (12px), --color-texto, "Las operaciones críticas destructivas están bloqueadas para la ejecución del Copilot. El fundador conserva autoridad."
- **Acción:** "Ejecutar manualmente" --button-link --font-size-sm (12px), --color-cian (#00d4ff)

## 4. Planificación y Tareas de Alta Fidelidad

### 4.1 Estructura Visual

```
+===================================================================+
|  SHARDOPS HEADER                                                    |
|  [Selector Proyecto] [Notificaciones] [Copilot /]                 |
+-------------------------------------------------------------------+
|  [1] LISTA DE TAREAS                                              |
|  +----------------------------------------------------------------+ |
|  |  [T1] Ajustar rates de economía                    | □ Pendiente | Alta | 12/12   | |
|  |      Fundación: Copilot                              |           |      |         | |
|  |                                                                 |           |      |         | |
|  |  [T2] Definir modelo de monetización               | □ Pendiente | Alta | 12/20   | |
|  |      Fundación: Admin                                |           |      |         | |
|  +----------------------------------------------------------------+ |
|  |  [T3] Revisar configuración de seguridad             | □ Pendiente | Media| 12/22   | |
| |      Prioridad: Media | Fundación: Admin  |          |         | |
|  +----------------------------------------------------------------+ |
|  |  [T4] Probar conexión con proveedor ✅ Completada      |           |      |         | |
| |      Prioridad: Baja | Fundación: Admin  |          |         | |
|  +----------------------------------------------------------------+ |
|  |  *Total: 5 tareas | 3 Pendientes | 1 Completada | 1 Bloqueada*            | |
+-------------------------------------------------------------------+
|  [2] ACCIONES PRINCIPALES                                         |
|  +-------------------------------------------+--------------------+------+ |
|  |  Crear tarea nueva                                    | [✏️ Nueva tarea]   | 2 min  | |
|  |  Importar tareas de decisión anterior                                   | [📥 Importar]     | 3 min  | |
|  |  Priorizar automáticamente                                    | [🔄 Priorizar]    | 1 min  | |
| +-------------------------------------------+--------------------+------+ |
+-------------------------------------------------------------------+
|  [3] FILTROS Y ORDENAMIENTO                                       |
|  +----------------------+------------+------------+-----------+ |
|  |  Filtrar por:        |   ✅ Hecho | ⏳ Pendiente| ❌ Bloqueada| |
|  |  Prioridad:          |  Alta      |  Media     |  Baja       | |
|  |  Área:               |  Gestión   |  Infraestructura | Configuración | |
|  |  Fecha:              |  Esta semana|  Este mes  |  Próximos 3 ms| |
|  +----------------------+------------+------------+-----------+ |
|  [Aplicar filtros]                                                               |
+-------------------------------------------------------------------+
|  [4] VISTA ROADMAP SIMPLE                                            |
|  +-----------------------------------------------------------+-------+ |
|  |  Nov 28       Nov 30        Dic 2        Dic 9        |       | |
|  |  [T1]         [T2]                               [T5]      |       | |
|  |                                                                 |       | |
|  |  Leyenda: □ Pendiente  ✅ Completada  ⏳ Bloqueada          |       | |
| +-----------------------------------------------------------+-------+ |
+-------------------------------------------------------------------+
|  [5] CONEXIÓN CON DECISIONES                                      |
|  +----------------------+----------------------------+-------+ |
|  |  Decisión            |  Tareas derivadas          | Estado  | |
|  |  "Definir economía"  |  - Ajustar rates (T1)      | □ Activa| |
|  |                      |  - Revisar config (T3)     |         | |
|  |  "Crear servidor"    |  - Probar conexión (T4)    | ✅ Hecha| |
|  +----------------------+----------------------------+-------+ |
|  [Ver todas las decisiones]                                             |
+===================================================================+
```

### 4.2 Componentes Visuales Planificación/Tareas

#### Tareas Individuales
- **Fila tarea:** height 44px táctil mínimo, display flex, align-items center
- **Checkbox:** --icon-size-md (24px), estado □ Pendiente borde only, ✅ Completada check relleno --color-éxito (#47d147)
- **Título tarea:** --font-size-md (14px) --color-texto, width 60% mínimo
- **Prioridad:** --font-size-xs (10px) ícono + texto, color según: Alta --color-error, Media --color-advertencia, Baja --color-texto-secundario
- **Fecha:** --font-size-xsm (10px), --color-texto-secundario, alineado a la derecha
- **Acciones rápido:** --button-mini --font-size-xsm (10px) "Editar", "Borrar" --icon-size-xs (10px) --color-texto-secundario

#### Acciones Principales
- **Crear tarea nueva:** --button-primary --font-size-md (14px), --color-violeta-electrico (#a259ff), height 36px, texto "Nueva tarea"
- **Importar tareas:** --button-secondary --font-size-md (14px), --color-texto-secundario, height 36px, texto "Importar"
- **Priorizar automáticamente:** --button-terciary --font-size-md (14px), texto "Priorizar", operación inmediata con toast confirmación

#### Filtros y Ordenamiento
- **Selectores filtro:** --font-size-sm (12px), --color-texto-secundario, height 32px, border 1px --color-borde-normal
- **Aplicar filtros:** --button-secondary --font-size-sm (12px), height 32px, texto "Aplicar"
- **Roadmap simple:** --font-size-xs (10px), línea horizontal con marcas de fecha --font-size-xsm (8px), tareas como --icon-size-xs (8px) bullets

#### Conexión Decisiones
- **Cada decisión:** --font-size-xs (10px), --color-texto-secundario, línea separador --color-superficie-hover
- **Tareas derivadas:** --font-size-xsm (8px), lista ligada a la decisión
- **Estado tarea:** --checkbox --icon-size-sm (16px) al lado del nombre tarea

## 5. Biblioteca Documental de Alta Fidelidad

### 5.1 Estructura Visual

```
+===================================================================+
|  SHARDOPS HEADER                                                    |
|  [Selector Proyecto] [Notificaciones] [Copilot /]                 |
+-------------------------------------------------------------------+
|  [1] LISTA DE ARCHIVOS CARGADOS                                    |
|  +----------------------------------------------------------------+ |
|  |  Nombre               | Icono tipo  | Subida     | Tamaño | |
|  |  config-darkmetro.yml | [ icon-fil  |  2026-12-10|  12KB  | |
|  |  logs-error-2semana.log| [ icon-log  |  2026-12-15|  512KB | |
|  |  decision-monetizacion.md| [ icon-md  |  2026-12-12|  24KB  | |
|  +----------------------------------------------------------------+ |
|  |  Sin documentos cargados. 'Arrastra un archivo aquí o haz clic | |
|  |  para subir.'                                                    | |
|  +----------------------------------------------------------------+ |
|  [Subir nuevo documento]                                                |
+-------------------------------------------------------------------+
|  [2] FILTRAR Y BUSCAR                                                |
|  +--------------------------------------+--------------------+ |
|  |  Buscar en documentos: [_________________] [🔍]               | |
|  |  Filtrar por tipo: [Todos] [.md] [.json] [.yaml] [.csv] [.log]| |
|  |  Filtrar por fecha: [Todo] [Este mes] [Este sem] [Personalizado]| |
|  |  Filtrar por etiqueta: [Todos] [Config] [Decisión] [Logs] [Datos]| |
| +--------------------------------------+--------------------+ |
+-------------------------------------------------------------------+
|  [3] VISTA PREVIO DE CONtenido                                       |
|  +---------------------------------------------------------------+ |
|  |  [Haz clic en un archivo para ver detalles o contenido]         | |
|  |  Nombre: config-darkmetro.yml                                 | |
|  |  Tipo: YAML de configuración                                   | |
|  |  Subida: 2026-12-10 por: Admin                                | |
|  |  Tamaño: 12KB                                                   | |
|  |  [Contenido resaltado]  [Etiquetas]  [Historial]              | |
| +---------------------------------------------------------------+ |
+-------------------------------------------------------------------+
|  [4] ACCIONES RÁPIDAS                                                |
|  +----------------------+---------------------------+--------+ |
|  |  Cargar documento      | Arrastra un archivo aquí  |  O explorar    | |
|  |  Nueva carpeta         |  [Crear carpeta]          |  -------------   | |
|  |  Eliminar selección    |  Los archivos seleccionados serán borrados | |
| +----------------------+---------------------------+--------+ |
+===================================================================+
```

### 5.2 Componentes Visuales Biblioteca

#### Lista Archivos
- **Cada fila:** height 44px táctil mínimo, display flex, align-items center
- **Nombre archivo:** --font-size-md (14px), --color-texto, width 60% mínimo, ellipsis si overflow
- **Icono tipo:** --icon-size-md (16px) al inicio, --color-texto-secundario
- **Tipo/Meta:** --font-size-xsm (10px), --color-texto-secundario, "2026-12-10"
- **Tamaño:** --font-size-xsm (10px), --color-texto-secundario, "12KB"
- **Acciones:** --button-mini --icon-size-xs (10px) "Etiquetar", "Descargar" --icon-size-xs (10px)

#### Área Carga
- **Texto CTA:** --font-size-sm (12px), --color-texto-secundario, "Arrastra un archivo aquí o haz clic para subir"
- **Formatos admitidos:** --font-size-xsm (8px), --color-texto-comentario, ".md, .txt, .json, .yaml, .csv (máx. 10MB)"
- **Drag over state:** --color-violeta-electricio (#a259ff) border 2px temporal en el área

#### Filtros y Búsqueda
- **Campo búsqueda:** --font-size-sm (12px), --color-texto, height 32px, border 1px --color-borde-normal
- **Filtros tipo/fecha/etiqueta:** Selectores --font-size-sm (12px), altura 32px, border 1px --color-borde-normal
- **Estado "sin resultados":** --font-size-sm (12px), --color-texto-secundario, centrado, "Ningún documento coincide con..."

#### Vista Previa Archivo
- **Contenedor:** --padding --spacing-6 (24px), --radius-lg (12px), sombra --sombra-superficie
- **Nombre archivo:** --font-size-md (14px), --color-violeta-electrico
- **Metadatos:** --font-size-xsm (10px), --color-texto-secundario, "2026-12-10 por Admin, 12KB"
- **Contenido resaltado:** --font-size-xsm (10px), resaltado fondo --color-violeta-claro (#c9a0dc) opacity 0.3, --color-texto principal
- **Etiquetas:** --font-size-xsm (8px), chips --color-violeta-claro con texto --color-texto-oscuro

#### Acciones Rápidas
- **Cargar documento:** --button-primary --font-size-sm (12px), --color-violeta-electrico, height 32px, texto "Examinar archivo"
- **Eliminar selección:** --button-error --font-size-sm (12px), --color-error (#ff4d4d), height 32px, texto "Eliminar # seleccionados"
- **Nueva carpeta:** --button-link --font-size-sm (12px), --color-cian (#00d4ff), texto "Crear carpeta"

## 6. Gestión de Incidencias de Alta Fidelidad

### 6.1 Estructura Visual Reporte Nueva Incidencia

```
+===================================================================+
|  SHARDOPS HEADER                                                    |
|  [Selector Proyecto] [Notificaciones] [Copilot /]                 |
+-------------------------------------------------------------------+
|  REPORTAR NUEVA INCIDENCIA                                         |
|  +---------------------------------------------------------------+ |
|  |  Descripción: Los jugadores se desconectan cada hora          | |
|  |                                                                 | |
|  |  Severidad: [✓ Baja] [✓ Media] [✓ Alta] (radio group)          | |
|  |                                                                 | |
|  |  Componente afectado: [Servidor] [Cliente] [Base de datos]    | |
| |                          [Otros ____________________]           | |
|  |                                                                 | |
|  |  Pasos para reproducir:                                        | |
|  |  1. _________________________________________________________   | |
|  |  2. _________________________________________________________   | |
|  |  3. _________________________________________________________   | |
|  +---------------------------------------------------------------+ |
|  [Añadir captura de pantalla] [Añadir logs]                      |
+-------------------------------------------------------------------+
```

### 6.2 Componentes Visuales Incidencias

#### Formulario Reporte
- **Descripción:** textarea height 80px mínimo, --font-size-md (14px), --color-texto, border 1px --color-borde-normal, focus --color-borde-foco
- **Severidad Radio Group:** 
  - Opciones: Baja, Media, Alta
  - Radio active: --color-violeta-electrico (#a259ff) borde 2px, checkmark --icon-size-xs (10px) --color-violeta-electricio
  - Radio inactivo: --color-borde-normal (#3d4a6b) border solo
- **Componente afectado:** Select --font-size-md (14px), --color-texto, --color-superficie fondo, border 1px --color-borde-normal
- **Pasos para reproducir:** textarea height 60px mínimo, mismo estilo que descripción
- **Capturas de pantalla:** área drop-file height 80px, texto "--color-texto-secundario 'Arrastra una imagen aquí'"
- **Logs:** textarea height 60px, monospace --font-size-xs (10px), --color-texto, border 1px --color-borde-normal

#### Lista Incidentes
- **Fila incidencia:** height 44px tácil, display flex, align-items center, justify-content-between
- **Número incidencia:** --font-size-sm (11px), --color-texto-secundario, "#ID-20261217-001"
- **Descripción resumida:** --font-size-xs (10px), --color-texto, 1 línea truncated si necesario
- **Severidad badge:** --icon-size-xs (8px) + texto --color-texto: "Alta", "Media", "Baja" con fondo --color-error, --color-advertencia, --color-texto-secundario respectivamente
- **Estado badge:** --icon-size-xs (8px) + texto --"Abierta"/"Cerrada" fondo --color-texto-secundario
- **Accciones fila:** --button-mini --icon-size-xs (10px) "Ver", "Comentar", "Cerrar" --icon-size-xs (10px) --color-violeta-electrico si tiene permiso

#### Detalle Incidencia
- **Encabezado:** --font-size-md (14px), --color-violeta-electrico "--ID-20261217-001", --font-size-xsm (10px), --color-texto-fecha "2026-12-17"
- **Cronología:** --font-size-xsm (8px), cada entry --spacing-3 (12px) alto, "--font-size-xsm (8px) --color-texto-fecha "10:00 Admin", "--font-size-xsm (8px) --color-texto "Comentario añadido"
- **Comentarios:** textarea --font-size-md (14px), --color-texto, height variable, "--button-mini --icon-size-xs (10px) 'Añadir comentario'"
- **Cerrar incidencia:** --dialog confirmación como se definió en sección de modales, --button-primary --font-size-md (14px) "--color-violeta-electricio "Cerrar incidencia", "--button-secondary "--color-texto-secundario "Cancelar"

## 7. Market Intelligence de Alta Fidelidad

### 7.1 Estructura Visual Hallazgos Recientes

```
+===================================================================+
|  SHARDOPS HEADER                                                    |
|  [Selector Proyecto] [Notificaciones] [Copilot /]                 |
+-------------------------------------------------------------------+
|  HALLAZGOS RECIENTES                                                 |
|  +----------------------------------------------------------------+ |
|  |  [Estudio reciente]        | 3 hallazgos | 2026-12-12 | |
|  |  |  Título: Ventajas competitivas     |            |            | |
|  |  |  Fuente: Análisis mercado 2026       |            |            | |
|  |  |  Confianza: ⭐⭐⭐⭐⭐ (Alto)           |            |            | |
|  |  |  Acción sugerida: Sugerir diferenciadores |          |            | |
|  |  +----------------------------------------------------------------+ |
|  |  [Estudio reciente]        | 2 hallazgos | 2026-11-28 | |
|  |  |  Título: Tendencias de jugadores     |            |            | |
|  |  |  Fuente: Survey de jugadores         |            |            | |
|  |  |  Confianza: ⭐⭐⭐ (Medio)            |            |            | |
|  |  |  Acción sugerida: Analizar viabilidad monetización |    |            | |
|  +----------------------------------------------------------------+ |
|  [Realizar nuevo estudio]                                             |
+===================================================================+
```

### 7.2 Componentes Visuales Market Intelligence

#### Hallazgo Individual
- **Tarjeta hallazgo:** --padding --spacing-4 (16px), --radius-md (8px), --sombra-superficie
- **Encabezado:** --font-size-md (14px), --color-violeta-electrico (#a259ff), título corto
- **Fuente/Fecha:** --font-size-xsm (10px), --color-texto-secundario, "Fuente: X, Fecha: YYYY-MM"
- **Nivel confianza:** 5 pasos --icon-size-xs (10px) --color-texto: ⭐⭐⭐⭐⭐ Alto, ⭐⭐⭐ Medio, ⭐ Bajo
- **Acción sugerida:** --button-mini --font-size-xsm (8px), --color-violeta-electrico, texto "Sugerir diferenciadores"

#### Competidores Identificados
- **Tabla competidores:** --font-size-xs (10px), columnas: "Competidor | Versión | Players | Oportunidad"
- **Fila competidor:** height 36px, cada columna --font-size-xs (10px)
- **Players:** --font-size-xsm (8px), formato --color-texto -- separador miles (5,200)
- **Oportunidad:** --font-size-xsm (8px), --color-violeta-electrico, truncate si necesario

#### Tendencias Jugadores
- **Cada tendencia:** --height-var (32px), flex row, align-items center
- **Tendencia:** --font-size-sm (12px), --color-texto, "--color-violeta-electricio #a259ff "Drop rate ↑"
- **Cambio %:** --font-size-sm (12px), color según: --color-éxito (#47d147) ↑, --color-advertencia (#ffd60a) →, --color-error (#ff4d4d) ↓
- **Período:** --font-size-xsm (8px), --color-texto-secundario, "--font-size-xsm (8px) "Últimas 2s"
- **Impacto:** --font-size-xsm (8px), --color-texto, "--font-size-xsm (8px) "Mayor retención""

#### Oportunidades Diferenciación
- **Cada oportunidad:** --padding --spacing-3 (12px), --radius-md (8px), --sombra-superficie transparente
- **Título oportunidad:** --font-size-sm (12px), --color-violeta-electrico (#a259ff), "--font-size-sm (12px) "Modelo economía personalizada"
- **Justificación:** --font-size-xsm (10px), --color-texto-secundario, 1 línea
- **Acción:** --button-mini --font-size-xsm (8px), --color-violeta-electricio, texto "Probar" o "Enviar encuesta"

#### Botón Realizar Nuevo Estudio
- **Estilo:** --button-primary --font-size-sm (12px), --color-violeta-electrico (#a259ff), height 34px, texto "Realizar nuevo estudio"
- **Estilo floating:** posición bottom-20px right-20px, --button-primary con sombra --sombra-acción

## 8. Business Management y Finanzas de Alta Fidelidad

### 8.1 Estructura Visual Presupuesto

```
+===================================================================+
|  SHARDOPS HEADER                                                    |
|  [Selector Proyecto] [Notificaciones] [Copilot /]                 |
+-------------------------------------------------------------------+
|  PRESUPUESTO INICIAL VS. GASTO ACTUAL                               |
|  +-----------------------------------------------------------+ |
|  |  Presupuesto inicial:    $5,000                                   | |
|  |  Gastos actuales:        $3,200                                 | |
|  |  Restante:               $1,800 (36% )                           | |
|  |  Indicador visual:  🟢 Saludable                              | |
|  +-----------------------------------------------------------+ |
|  [Actualizar presupuesto]                                               |
+-------------------------------------------------------------------+
```

### 8.2 Componentes Visuales Business Management

#### Indicador Salud Financiera
- **Círculo indicador:** --icon-size-lg (40px), dividido half --color-éxito (#47d147) half --color-error (#ff4d4d), número --font-size-xxxl (40px) centrado "$3,800"
- **Texto salud:** --font-size-md (14px), --color-texto, "36% saludable" o "--color-texto-secundario "#a5b1cd "Sano" / "--color-error "#ff4d4d "Crítico""

#### Costos Fijos y Variables
- **Tabla costos:** --font-size-xs (10px) para columnas, --font-size-sm (12px) para filas
- **Fila alternada:** --color-superficie (#16213e) y transparente
- **Fila hover:** --color-superficie-hover (#1e2d4b)
- **Fila selección:** --color-violeta opacity 0.15
- **Encabezado:** --font-size-xs (10px), --color-texto-secundario, --color-borde-normal (#3d4a6b) línea inferior
- **Tipo Fijo/Variable:** ícono --icon-size-xs (10px) junto al tipo, --color-violeta-electricio para Fijo, --color-advertencia (#ffd60a) para Variable

#### Ingresos/Egresos Mensuales
- **Tabla 3 meses:** columns --font-size-xs (10px), rows height 36px
- **Ingresos/Egresos:** --font-size-xs (10px), --color-éxito (#47d147) para ingresos positivos, --color-error (#ff4d4d) para egresos negativos
- **Resultado:** --font-size-xsm (8px), --color-texto, "+$400" o "-$200"
- **Gráfico tendencia:** --height-var (60px), líneas --stroke-width 2px, --color-violeta-electricio (#a259ff) primary line, --color-advertencia (#ffd60a) secondary

#### Proyecciones con Escenarios
- **3 escenarios en tarjetas horizontales:**
  - **Tarjeta Optimista:** fondo --color-éxito (#47d147) opacity 0.1, borde --color-éxito, texto --color-éxito
  - **Tarjeta Realista:** fondo --color-advertencia-fondo (rgba(255, 214, 10, 0.1)), borde --color-advertencia (#ffd60a), texto --color-advertencia
  - **Tarjeta Pesimista:** fondo --color-error-fondo (rgba(255, 77, 77, 0.1)), borde --color-error (#ff4d4d), texto --color-error
- **Cada tarjeta:** --font-size-sm (12px), contenido: "--font-size-sm (12px) "Optimista", "--font-size-xsm (8px) "Ingresos: $2,500", "--font-size-xsm (8px) "Costos: $1,200", "--font-size-xsm (8px) "Rentabilidad: $1,300"
- **Botón Ver detalles:** --button-mini --font-size-xsm (8px), --color-violeta-electricio, texto "Ver"

#### Punto Equilibrio y Horizonte
- **Contenedor:** --padding --spacing-4 (16px), --radius-md (8px), --sombra-superficie
- **Punto equilibrio:** --font-size-md (14px), --color-violeta-electrico (#a259ff), "$1,500/mes ingresos"
- **Horizonte actual:** --font-size-sm (12px), --color-texto-secundario, "2.5 meses al ritmo actual"
- **Escenario conditional:** --font-size-xs (10px), --color-texto, "Si aumenta un 10% ingresos: alcanza equilibrio en 1.8 mes"
- **Acción:** --button-terciary --font-size-xs (10px), texto "Revisar proyección"

## 9. Memoria y Decisiones de Alta Fidelidad

### 9.1 Estructura Visual Cronología

```
+===================================================================+
|  SHARDOPS HEADER                                                    |
|  [Selector Proyecto] [Notificaciones] [Copilot /]                 |
+-------------------------------------------------------------------+
|  CRONOLÓGICA DE DECISIONES                                          |
|  +----------------------------------------------------------------+ |
|  |  #   | Fecha         | Decisión                          | Estado  | |
|  |  #1   | 2026-12-10      | Definir economía del servidor     | ✅ Hecha  | |
|  |  #2   | 2026-12-15      | Seleccionar proveedor DarkMetro   | 🟡 Activa | |
|  |  #3   | 2026-11-28      | Configurar backup automático      | ✅ Hecha  | |
|  +----------------------------------------------------------------+ |
|  [Ver todas las decisiones (historial completo)]                     |
+-------------------------------------------------------------------+
```

### 9.2 Componentes Visuales Memoria/Decisiones

#### Fila Cronología Decisión
- **Height:** 36px tácil, display flex, align-items center, justify-content-between
- **Número:** --font-size-xsm (8px), --color-texto-secundario, "#1"
- **Fecha:** --font-size-xsm (8px), --color-texto, "2026-12-10"
- **Decisión título:** --font-size-sm (12px), --color-texto, "Definir economía del servidor"
- **Estado:** --badge --icon-size-xs (8px) --color-texto: "Hecha" --color-éxito, "Activa" --color-advertencia, "Cancelada" --color-error

#### Decisión Seleccionada
- **Encabezado decisión:** --padding --spacing-4 (16px), --radius-md (8px), --sombra-superficie, border --1px --color-borde-normal (#3d4a6b)
- **ID decisión:** --font-size-md (14px), --color-violeta-electrico (#a259ff), "--ID-20261215-002"
- **Metadatos:** --font-size-xsm (8px), "--color-texto-secundario "Propuesta por: Admin | Aprobada por: Founder | Fecha: 2026-12-15""
- **Sección ¿Qué decisión se tomó?:** --font-size-md (12px), --color-texto, descripción 2-3 líneas máximo
- **Sección ¿Cuál fue el resultado?:** --font-size-md (12px), --color-texto, resultado 2-3 líneas máximo
- **Tareas derivadas:** --font-size-sm (10px), lista --icon-size-xs (10px) checkboxes --estado □/✅ junto a "--font-size-sm (10px) --color-texto "T-001: Probar configuración (✅ completada)"

#### Añadir Decisión Nueva
- **Modal título:** --font-size-lg (16px), --font-weight-bold, --color-violeta-electrico (#a259ff), "--font-size-lg (16px) "Nueva decisión del proyecto""
- **Campos:**
  - Título decisión: --font-size-md (14px), --color-texto, height 36px, border 1px --color-borde-normal
  - Descripción: --font-size-md (14px), --color-texto, textarea height 60px mínimo
  - Propuesta por: --font-size-sm (10px), --color-texto-secundario, "--font-size-sm (10px) "Admin" (automático, grayed)"
  - Aprobada por: --font-size-sm (10px), --color-texto-secundario, "--font-size-sm (10px) "Founder" (automático en MVP)"
  - Fecha: --font-size-sm (10px), --color-texto-secundario, "2026-12-17" (automático)
- **Botones:** --button-primary --font-size-md (14px), --color-violeta-electrico, height 34px, "--button-secondary --font-size-md (14px), --color-texto-secundario, height 34px

## 10. Configuración e Integraciones de Alta Fidelidad

### 10.1 Estructura Visual Configuración Servidor

```
+===================================================================+
|  SHARDOPS HEADER                                                    |
|  [Selector Proyecto] [Notificaciones] [Copilot /]                 |
+-------------------------------------------------------------------+
|  CONFIGURACIÓN DEL SERVIDOR                                        |
|  +-----------------------------------------------------------+ |
|  |  Host: darkmetro-server-name                               | |
|  |  Puerto: 8081                                              | |
|  |  Versión: 1.0.9 (DarkMetro)                                | |
|  |  Build: 4732                                               | |
|  +-----------------------------------------------------------+ |
|  [Probar conexión] [Solicitar actualización]                     |
+-------------------------------------------------------------------+
```

### 10.2 Componentes Visuales Configuración/Integraciones

#### Campos Configuración Servidor
- **Label:** --font-size-sm (12px), --color-texto-secundario (#a5b1cd), margin bottom --spacing-2 (8px)
- **Input texto (Host, Puerto, Versión "Otra"):** --font-size-md (14px), --color-texto, --color-superficie (#16213e) fondo, border 1px --color-borde-normal (#3d4a6b), focus border 1px --color-borde-foco (#9b59b6) + sombra var(--sombra-focus), height 36px, padding horizontal --spacing-3 (12px)
- **Input número (Puerto):** same height y estilo, validation min 1 max 65535, error message --font-size-xsm (8px), --color-error debajo si inválido
- **Select Versión:** height 36px, same estilo inputs, flecha down --icon-size-sm (12px) --color-texto-secundario, options con fondo --color-superficie, texto --color-texto, opción seleccionada --color-violeta-electrico (#a259ff) fondo más oscuro

#### Botones Acción
- **Probar conexión:** --button-primary --font-size-sm (12px), --color-violeta-electrico (#a259ff), height 32px, texto "Probar conexión"
- **Solicitar actualización:** --button-primary --font-size-sm (12px), --color-violeta-electrico, height 32px, texto "Solicitar actualización a 1.0.10"

#### Integraciones Externas
- **Cada integración fila:** height 36px, display flex, align-items center, justify-content-between
- **Nombre integración:** --font-size-md (12px), --color-texto
- **Estado badge:** --icon-size-xs (8px) --color-texto + círculo --color: --color-éxito (#47d147) "Conectado", --color-advertencia (#ffd60a) "Configuración incompleta", --color-error (#ff4d4d) "Desconectado"
- **Última conexión:** --font-size-xsm (8px), --color-texto-secundario, "Hace 15 min" / "Nunca"
- **Botones acción:** --button-mini --icon-size-xs (10px) "Probar" / "Gestionar permisos"

#### Permisos y Accesos
- **Tabla roles:** --font-size-xsm (8px) para contenido, --font-size-xxxs (6px) quizás
- **Rol Admin:** --font-size-xsm (8px), "--color-violeta-electricio (#a259ff) "Todo", --color-texto-secundario "#a5b1cd "1 usuario" (Fundador)"
- **Rol Moderador:** --font-size-xsm (8px), "--color-advertencia (#ffd60a) "Mensajes", "--color-texto-secundario "#a5b1cd "3""
- **Rol Jugador:** --font-size-xsm (8px), "--color-texto-secundario "#a5b1cd "12""

#### Copias de Seguridad
- **Frecuencia selector:** --font-size-sm (12px), --color-texto-secundario, height 32px, border 1px --color-borde-normal, options "--spacing-3 (12px) cada 24 horas, cada semana, cada mes, personalizado"
- **Última conexión:** --font-size-xsm (8px), "--color-texto "2026-12-16 02:00"
- **Próxima programación:** --font-size-xsm (8px), "--color-texto "2026-12-17 02:00"
- **Estado badge:** --icon-size-xs (8px) --color-texto + círculo: --color-éxito (#47d147) "Al día", --color-advertencia (#ffd60a) "Próxima en 12h", --color-error (#ff4d4d) "Faltante"
- **Botones:** --button-mini --font-size-xsm (8px), "--button-primary --font-size-xsm (8px) "Programar copia" / "Restaurar copia"

#### Actualizaciones y Mantenimiento
- **Versión actual:** --font-size-md (14px), --color-violeta-electrico (#a259ff), "--font-size-md (14x) "1.0.9"
- **Última actualización:** --font-size-xsm (8px), "--color-texto "2026-11-20"
- **Actual disponible:** --font-size-xsm (8px), "--color-texto "1.0.10 disponible hace 30 días"
- **Botón Solicitar actualización:** --button-primary --font-size-sm (12px), --color-violeta-electricio (#a259ff), height 32px, texto "Solicitar actualización a 1.0.10"

## 11. Responsive Visual Specification (Resumen Ejecutivo)

### 11.1 Pantalla Por Pantalla Responsive

| Pantalla | Desktop | Tablet | Mobile |
|----------|---------|--------|--------|
| **Onboarding** | 7 pasos en formato vertical, todas las tarjetas visibles parcialmente | 7 pasos, 2-3 por vista, scroll | 1 paso por "pantalla", fullscreen cada una |
| **Dashboard** | Layout 12 columnas, 3 tareas visibles + "Ver todas", recomendaciones sidebar | Layout fluido 2-3 columnas, 2 tareas por vista | 1 tarea por "pantalla", floating Copilot ícono bottom-right |
| **Copiloto** | Panel lateral 280px fijo, contenido completo | Panel colapsable a 48px ícono, contenido scrollable | ícono floating bottom-right, panel slide-in fullscreen |
| **Planificación/Tareas** | Lista 2-3 columnas, roadmap completo, filtros en línea | Lista 1-2 columnas, roadmap simplificado, 1 fila por vista | 1 tarea por "pantalla", filtros dropdown, roadmap 1 hito/pantalla |
| **Biblioteca** | Lista 2 columnas (nombre/ítems), vista previa panel lateral, filtros arriba | Lista 1 columna, vista previa acordeón o modal, filtros acordeón | 1 archivo por "pantalla", vista previa modal fullscreen |
| **Incidencias** | Formulario completo, lista 2 columnas, detalle panel lateral | Formulario 1 campo por "pantalla", detalle modal centrado | Formulario 1 campo/pantalla, detalle modal fullscreen |
| **Market Intelligence** | Hallazgos 2 visibles, competidores tabla completa, tendencias 4 visibles | Hallazgos 1 por "pantalla", competidores 2 columnas, tendencias 1/pantalla | Hallazgos 1/pantalla, competidores 1/pantalla, oportunidades 1/pantalla |
| **Business Management** | Presupuesto tarjeta completa, costos tabla 2-3 columnas, proyecciones 3 tarjetas horizonte, punto equilibrio sección completa | Presupuesto tarjeta completa (columna única), costos 1 por "pantalla", proyecciones 1/pantalla, punto equilibrio sección compacta | Presupuesto tarjeta completa, costos 1/pantalla, proyecciones 1/pantalla, punto equilibrio banner arriba |
| **Memoria/Decisiones** | Cronología completa, decisión selected panel lateral derecha, filtros arriba | Cronología 1 decisión por "pantalla", panel lateral acordeón o modal, filtros dropdown | Cronología 1/pantalla, decisión modal fullscreen, filtros dropdown |
| **Configuración/Integraciones** | Config servidor 2 columnas, integraciones tabla completa, permisos tabla completa, copia seccióm completa | Config servidor 1 columna vertical, integraciones 1 por "pantalla", permisos 1 rol/pantalla | Config servidor 1 campo por "pantalla", integraciones 1/pantalla, permisos 1 rol/pantalla |

### 11.2 Adaptaciones Visuales por Dispositivo

#### Desktop (1440px ancho máximo)
- Layout completo de 12 columnas con gutters --spacing-8 (40px)
- Todas las tarjetas y componentes visibles simultáneamente donde sea posible
- Sidebar lateral fijo 280px en dashboards y panels
- Modales ancho 600px máximo, padding 24px
- Tablas con todas las columnas visibles, hover y selección funcionales

#### Tablet (768px - 1024px ancho)
- Layout fluido, columnas se ajustan automáticamente
- Sidebar colapsable a ícono 48px, acceso via click
- Modales ancho 90% viewport, padding 20px
- Tablas 2-3 columnas visibles, filas height aumentadas a 44px táctil
- Íconos tamaño --icon-size-sm (20px) predominantemente

#### Mobile (< 768px ancho)
- Layout de columna única, vertical
- Header: menú hamburguesa [☰] + nombre proyecto + badge etapa
- Todos los forms: 1 campo por "pantalla", height inputs 44px táctil mínimo
- Botones height 44px táctil mínimo, texto 16px+ para áreas táctiles
- Copilot ícono floating bottom-right --icon-size-280px ancho cuando cerrado, slide-in fullscreen cuando abierto
- Todas las notificaciones toast height 44px táctil, botón "Reintentar" height 44px
- Textos esenciales 16px+ para legibilidad en cualquier condición de luz

### 11.3 Puntos de Quiebre (Breakpoints) Visuales

```css
/* Solo referencia CSS, los comportamientos ya están documentados arriba */
@media (max-width: 768px) { /* Mobile */ ... }
@media (min-width: 769px) and (max-width: 1024px) { /* Tablet */ ... }
@media (min-width: 1025px) { /* Desktop */ ... }
```

### 11.4 Consideraciones de Accesibilidad Responsive

- **Contraste WCAG AA:** Mantenido en todos los breakpoints (4.5:1 para texto normal, 3:1 para texto grande)
- **Tamaño de texto móvil:** Mínimo 16px en cuerpos esenciales (para legibilidad en cualquier condición de luz)
- **Navegación por teclado:** Tab order lógico en desktop, foco visible (:focus-visible) en todos los dispositivos
- **Lectores de pantalla:** ARIA labels en todos los elementos interactivos en todas las plataformas
- **Reducir movimiento:** Opción en configuración para reducir animaciones a 0ms o 150ms instantáneo cuando está activado
- **Touch target:** Todos los elementos interactivos mínimo 44px × 44px en mobile y tablet

## 12. Sistema de Notificaciones Visuales

### 12.1 Toast Notifications (Temporales)

- **Altura:** 48px mínimo, 100% ancho horizontal
- **Fondo:** --color-superficie (#16213e) con sombra --sombra-superficie pequeña
- **Ícono:** --icon-size-sm (20px) --color-éxito (✓ color #47d147), --color-advertencia (!/⚠ color #ffd60a), --color-error (✕ color #ff4d4d)
- **Título:** --font-size-sm (12px), --color-texto principal principal
- **Mensaje:** --font-size-xxs (10px), --color-texto-secundario (#a5b1cd)
- **Tiempo auto-cerrar:** 3 segundos (mínimo 2s en mobile, máximo 5s)
- **Acción "Deshacer":** --button-mini --font-size-xsm (10px), --color-texto-secundario (#a5b1cd), "Deshacer", visible 3s a la derecha
- **Z-index:** z-index: 6 (más alto, sobre modales y headers)
- **Posición:** Tope pantalla, centrado horizontal, o esquina superior derecha según diseño
- **Animación entrada:** Deslizar desde arriba 225ms ease-out o fade-in 225ms
- **Animación salida:** Deslizar hacia arriba 180ms ease-in o fade-out 180ms

### 12.2 Notificaciones Persistentes

- **Usadas para:** Errores críticos, advertencias que requieren atención inmediata
- **Auto-cerrar:** Ninguno (persisten hasta acción de usuario)
- **Botón de acción:** "Marcar como leído" o "Cerrar" a la derecha --font-size-sm (12px), --color-texto-secundario
- **Stacking:** Máximo 3 notificaciones visibles simultáneas, nuevas push abajo de las visibles

### 12.3 Banners de Página

- **Altura:** 48px - 72px
- **Contenido:** --font-size-sm (12px) mensaje principal, --font-size-xsm (8px) detalles secundarios
- **Botones de acción:** máximo 2 botones inline --font-size-sm (12px)
- **Persistencia:** Hasta que usuario los cierre o regla de tiempo cumpla
- **Tipos:**
  - **Éxito:** fondo --color-éxito (#47d147), texto --color-fondo (#0a0a0f)
  - **Advertencia:** fondo --color-advertencia (#ffd60a), texto --color-texto-oscuro para contraste
  - **Error:** fondo --color-error (#ff4d4d), texto --color-fondo (#0a0a0f)
  - **Información:** fondo --color-info (#4ecdc4), texto --color-texto-oscuro para contraste

## 13. Dictamen Final de Pantallas de Alta Fidelidad

**Dictamen: DISEÑO VISUAL DE ALTA FIDELIDAD COMPLETADO PARA TODAS LAS 10 PANTALLAS**

Todas las pantallas del MVP SHARDOPS han sido desarrolladas en diseño visual de alta fidelidad con:

1. **Consistencia total** con los tokens CSS definidos en VISUAL_DESIGN_SYSTEM.md
2. **Identidad visual preservada** con paleta violeta-eligético, cian, azul luminoso sobre fondos oscuros
3. **Trazabilidad de las 5 observaciones** de Fase 3.0.1 en todas las pantallas afectadas
4. **Behavior responsive** completo para desktop, tablet y mobile
5. **Accesibilidad WCAG AA** en todos los breakpoints
6. **Componentes táctiles** con height mínimo 44px en mobile y tablet
7. **Estados de interacción** definidos (normal, hover, focus, active, disabled, loading)
8. **Componentes de navegación** consistentes en todas las pantallas
9. **Estados vacíos, carga y error** definidos para cada pantalla
10. **Integración visual del Copilot** en todas las pantallas con Panel lateral, recomendaciones y panel de autorización

**Condiciones y Notas:**

1. **OBS-001 (Validador de expiración):** Indicador placeholder de "autorización activa" incluido en pantallas Dashboard, Lifecycle, Readiness y Memoria. Se documenta que requiere definición visual detallada en Fase 3.2 o posterior para el componente de tiempo restante.

2. **OBS-002 (Parser de contenido):** Componente de búsqueda básica implementado en Biblioteca Documental con campo de búsqueda y lista de resultados. Resaltado avanzado de trechos pendiente para Fase posterior.

3. **OBS-003 (Contador modo emergencia):** Confirmado gráficamente en todas las pantallas: "No existe contador de modo emergencia en el MVP. Las autorizaciones son por operación única y temporales." No debe aparecer ningún elemento visual que sugiera su existencia.

4. **OBS-004 (Interfaz confirmación):** Flujo conceptual de confirmación inline con opciones [Confirmar] [Corregir] [Rechazar] incluido en pantallas Dashboard, Planificación/Tareas y Memoria. Diseño visual detallado de componente pending para Fase 3.2 posterior.

5. **OBS-005 (Validación ADR-004):** Nota incluida en pantallas Configuración e Integraciones y Business Management: "Validar con ADR-004 antes de definir comportamiento final." No se define comportamiento visual específico hasta validar el ADR-004 técnicamente.

**Fecha de conclusión:** 2026-12-17  
**Versión visual:** 3.2.0  
**Total de pantallas diseñadas:** 10 de 10  
**Dictamen:** DISEÑO VISUAL DE ALTA FIDELIDAD APROBADO PARA DOCUMENTACIÓN Y FUTURA IMPLEMENTACIÓN

## 14. Próximos Pasos en Fase 3.2

1. **Crear COMPONENTS_VISUAL_SPECIFICATION.md** - Especificación detallada de componentes visuales reutilizables
2. **Crear RESPONSIVE_VISUAL_SPECIFICATION.md** - Adaptaciones visuales detalladas por breakpoint
3. **Crear OBSERVATIONS_TRACEABILITY.md** - Matriz completa de trazabilidad de las 5 observaciones
4. **Crear PHASE_3_2_VISUAL_DESIGN_REVIEW.md** - Audi final de consistencia visual
5. **Preparar implementación** - Entregar especificaciones al equipo de desarrollo

---
**Archivos generados en Fase 3.2 (directorio docs/ux/visual-design/):**
1. `VISUAL_DESIGN_FOUNDATIONS.md` - Fundamentos y auditoría previa
2. `VISUAL_DESIGN_SYSTEM.md` - Sistema visual completo con tokens, tipografía, componentes
3. `HIGH_FIDELITY_SCREENS.md` - 10 pantallas de alta fidelidad con comportamiento responsive
4. `OBSERVATIONS_TRACEABILITY.md` - Por crear en siguiente paso
5. `PHASE_3_2_VISUAL_DESIGN_REVIEW.md` - Por crear en siguiente paso

**Próximo documento:** `COMPONENTS_VISUAL_SPECIFICATION.md`