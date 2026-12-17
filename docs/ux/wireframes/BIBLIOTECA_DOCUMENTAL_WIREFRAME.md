# SHARDOPS — Wireframe Funcional: Biblioteca Documental

## 1. Objetivo Cargar, organizar y consultar documentos del proyecto.
- **Usuario:** Que necesita referencia de configuraciones, decisiones, logs y documentación técnica
- **Cuándo:** Al buscar configuraciones específicas, logs de error, decisiones pasadas, o cualquier documento técnico del proyecto

## 2. Estructura General

```
+===================================================================+
|  SHARDOPS HEADER                                                    |
|  [Selector Proyecto] [Notificaciones] [Copilot /]                 |
+-------------------------------------------------------------------+
|  [1] LISTA DE ARCHIVOS CARGADOS                                    |
|  +----------------------------------------------------------------+ |
|  |  Nombre               | Tipo       | Subida     | Tamaño | |
|  |  config-darkmetro.yml | .yml       |  2026-12-10|  12KB  | |
|  |  logs-error-2semana.log| .log      |  2026-12-15|  512KB | |
|  |  decision-monetizacion.md| .md     |  2026-12-12|  24KB  | |
|  |  players-survey-2026.json| .json  |  2026-12-14|  512KB | |
|  +----------------------------------------------------------------+ |
|  |  Sin documentos cargados. 'Arrastra un archivo aquí o haz clic para subir.'| |
|  +----------------------------------------------------------------+ |
|  [Subir nuevo documento]                                              |
+-------------------------------------------------------------------+
|  [2] FILTRAR Y BUSCAR                                                |
|  +--------------------------------------+--------------------+ |
|  |  Buscar en documentos: [_________________] [🔍]               | |
|  |  Filtrar por tipo: [Todos] [.md] [.json] [.yaml] [.csv] [.log]| |
|  |  Filtrar por fecha: [Todo] [Este mes] [Este sem] [Personalizado]| |
|  |  Filtrar por etiqueta: [Todos] [Config] [Decisión] [Logs] [Datos]| |
|  +--------------------------------------+--------------------+ |
+-------------------------------------------------------------------+
|  [3] VISTA PREVIO DE CONtenido                                       |
|  +---------------------------------------------------------------+ |
|  |  [Haz clic en un archivo para ver detalles o contenido]         | |
|  |  Nombre: config-darkmetro.yml                                 | |
|  |  Tipo: YAML de configuración                                   | |
|  |  Subida: 2026-12-10 por: Admin                                | |
|  |  Tamaño: 12KB                                                   | |
|  |  [Contenido resaltado]  [Etiquetas]  [Historial]              | |
|  +---------------------------------------------------------------+ |
+-------------------------------------------------------------------+
|  [4] ACCIONES RÁPIDAS                                                |
|  +----------------------+---------------------------+--------+ |
|  |  Cargar documento      | Arrastra un archivo aquí  |  O explorar    | |
|  |  Nueva carpeta         |  [Crear carpeta]          |  -------------   | |
|  |  Eliminar selección    |  [Los archivos seleccionados serán borrados] | |
|  +----------------------+---------------------------+--------+ |
+===================================================================+
```

## 3. Distribución de Secciones y Elementos

### 3.1 Header (Siempre visible)
- **Selector Proyecto:** Nombre del proyecto actual, badge con etapa
- **Notificaciones:** Ícono de badge con contador
- **Copilot:** Acceso comando `/`

### 3.2 Lista de Archivos Cargados (Sección principal)
- **Tabla de archivos** con columnas: Nombre, Tipo, Fecha de subida, Tamaño
- **Máximo 4-5 archivos visibles** simultáneamente en desktop, resto accesibles por scroll
- **Cada fila de archivo** muestra:
  - **Nombre del archivo** (clickeable)
  - **Icono de tipo** ( .md, .json, .yaml, .csv, .log, .txt)
  - **Fecha de subida** (formato "hace X días" o fecha completa)
  - **Tamaño** (ej. 12KB, 512KB, 2MB)
- **Estado "sin documentos":** Mensaje cuando no hay archivos cargados

### 3.3 Filtrar y Buscar
- **Campo de búsqueda:** "Buscar en documentos" que filtre por contenido de archivos (títulos y preview)
- **Filtro por tipo:** Dropdown con tipos admitidos: Todos, .md, .json, .yaml, .csv, .log
- **Filtro por fecha:** Dropdown: Todo, Este mes, Este semestre, Personalizado
- **Filtro por etiqueta:** Dropdown con etiquetas sugeridas: Config, Decisión, Logs, Datos, Monetización, etc.

### 3.4 Vista Previa de Contenido
- **Al hacer clic en un archivo:** Panel lateral o vista expandida muestra:
  - **Nombre del archivo** y tipo
  - **Fecha de subida** y uploader
  - **Tamaño** del archivo
  - **Contenido resaltado:** Primeros párrafos o líneas relevantes, con resaltado de términos coincidentes si hay búsqueda
  - **Etiquetas/tags** asociadas al archivo (si las hay)
  - **Historial de versiones** (si hay múltiples subidas del mismo nombre)
  - **Acciones:** Descargar, eliminar, etiquetar, compartir vínculo

### 3.5 Acciones Rápidas
- **Cargar documento:** Área de drop-file o botón "Explorar" para seleccionar archivos
- **Nueva carpeta:** Para organizar documentos en subdirectorios (opción avanzada)
- **Eliminar selección:** Borrar los archivos marcados para eliminar

## 4. Jerarquía Visual y Prioridades

1. **Nivel 1 (máximo énfasis):** Lista de archivos + área de carga (tarjeta superior)
2. **Nivel 2 (énfasis alto):** Búsqueda y filtros (segunda fila)
3. **Nivel 3 (énfasis medio):** Vista previa (cuándo hay un archivo seleccionado)
4. **Nivel 4 (mínimo énfasis):** Acciones rápidas (fila inferior)

**Relación de tamaño:**
- Nombre archivo: 14px--color-texto
- Tipo/fecha/tamaño: 12px--color-texto-secundario
- Texto "sin documentos": 16px--color-texto-secundario (centrado)
- Botones acción: 12px

## 5. Información que Debe Mostrarse

### Siempre visible en lista:
- Nombre del archivo (clickeable)
- Icono de tipo archivo
- Fecha de subida
- Tamaño del archivo

### Al seleccionar un archivo (vista previa):
- Contenido principal (primeras líneas/ párrafos)
- Metadatos: fecha, uploader, tamaño
- Etiquetas/tags asociadas
- Acciones: descargar, eliminar, etiquetar, compartir

### Área de carga:
- Texto CTA: "Arrastra un archivo aquí o haz clic para subir"
- Formatos admitidos: .md, .txt, .json, .yaml, .csv (mostrado como ayuda)
- Límite de tamaño: 10MB por archivo (puede configurarse)

### Búsqueda y filtros:
- Resultados en tiempo real mientras se escribe
- Contador "X resultados de Y documentos" cuando hay búsqueda activa

### Etiquetas/tipos:
- Sugerencias automáticas basadas en contenido del archivo
- Ejemplo: Un archivo .yml con configuraciones etiquetado automáticamente como "Config"

## 6. Acciones Disponibles

| Acción | Descripción | Destino |
|--------|-------------|---------|
| Cargar documento | Drop area o explorador de archivos | Agregar a lista de archivos |
| Eliminar archivo | Confirmar eliminación definitaviva | Remover de lista + borrado físico (opcional) |
| Descargar archivo | Descargar copia original del archivo | Descarga al cliente |
| Etiquetar archivo | Asignar etiqueta existente o crear nueva | Organizar y filtrar mejor |
| Compartir vínculo | Generar link seguro para compartir vista | Compartir con terceros o equipo |
| Buscar contenido | Filtrar resultados en tiempo real | Enfocar en resultados coincidentes |
| Filtrar por tipo | Aplicar filtro de extensión | Mostrar solo archivos .md, .json, etc. |

## 7. Navegación de Entrada y Salida

### Entrada a Biblioteca Documental:
- Desde Dashboard (tarjeta "Biblioteca documental" + recomendación del Copilot)
- Desde Copilot (consulta "¿Puedo consultar mi configuración actual?")
- Desde Planificación y Tareas (tareas que requieren documentación)
- Del módulo Memoria y Decisiones (consultar documentos relacionados)

### Salida de Biblioteca Documental:
- A Dashboard (botón "Volver" + posible actualización de indicadores)
- A Readiness (documentos consultados pueden afectar puntuación)
- A Planificación y Tareas (tareas que requieren docs como insumo)
- A Memoria y Decisiones (documentos que respaldan decisiones)

## 8. Comportamientos e Interacciones

### 8.1 Interacción con "Cargar documento"
```
Usuario arrastra un archivo .yml o hace clic en "Explorar"
                        ↓
Selector de archivos se abre:
  - Permitido: .md, .txt, .json, .yaml, .csv (máx. 10MB cada uno)
  - Advertido si excede: "El archivo excede el límite de 10MB. Se recomienda comprimir."
                        ↓
Una vez seleccionado:
  - Archivo se carga y aparece en lista inmediatamente
  - Nombre procesado automáticamente (quitar prefijos, normalizar)
  - Metadatos extraídos: fecha, posible uploader si está en metadata interna
  - Toast: "Archivo cargado: config-darkmetro.yml (12KB)"
  - Se selecciona automáticamente para vista previa

### 8.2 Interacción con "Etiquetar archivo"
```
Usuario hace clic en: [Etiquetar] junto a un archivo
                        ↓
Panel lateral de etiquetas se abre:
  Etiquetas sugeridas: [Config] [Decisión] [Logs] [Datos] [Monetización] [Seguridad]
  [Crear nueva etiqueta] campo texto
  [Aplicar] [Cancelar]
                        ↓
Si aplica etiqueta:
  - El icono de etiqueta aparece junto al nombre del archivo
  - Toast: "Etiqueta 'Config' aplicada a config-darkmetro.yml"
  - Se actualiza el filtro por etiquetas disponible
```

### 8.3 Interacción con "Buscar contenido"
```
Usuario escribe en: "Buscar en documentos: configur"
                        ↓
Resultados aparecen en tiempo real:
  - coincidencias en títulos: "config-darkmetro.yml", "config-servidor.yml"
  - coincidencias en contenido: líneas que contienen "configur" o valores similares
  - Contador: "3 resultados de 12 documentos"
  - Cada resultado muestra: nombre archivo + fragmento con término resaltado (negrita o color)
  - Si no hay resultados: "Ningún documento coincide con 'configur'. Intentar con otros términos?"
```

### 8.4 Interacción con "Filtrar por tipo"
```
Usuario selecciona: [.md]
                        ↓
Lista se actualiza inmediatamente:
  - Solo se muestran archivos .md (3 de 12 documentos totales)
  - Contador actualizado: "3 de 12 documentos (solo .md)"
  - Filtro activado resaltado en UI
  - [X] para quitar filtro y ver todos
```

### 8.5 Estados de Carga
- **Skeleton:** Filas de tabla con patrón mientras cargan metadatos (2-4s)
- **Progress bar:** Para operaciones > 3s (cargar contenido de archivo grande)

### 8.7 Estados Vacíos
- **Ningún archivo cargado:**
  ```
  +===================================================================+
  |  SHARDOPS - Biblioteca Documental                               |
  +-------------------------------------------------------------------+
  |  Aún no hay documentos cargados.                                |
  |                                                                 |
  |  'Arrastra un archivo aquí o haz clic para subir.'              |
  |  Formatos admitidos: .md, .txt, .json, .yaml, .csv              |
  +===================================================================+
  ```
- **Archivo seleccionado para vista previa:** Vista previa vacía si el archivo está vacío o no tiene contenido de texto extractable
  ```
  +===================================================================+
  |  SHARDOPS - Vista previa                                        |
  +-------------------------------------------------------------------+
  |  Este archivo no contiene texto detectable o está vacío.        |
  |                                                                 |
  |  [Descargar]   [Etiquetar]   [Compartir vínculo]              |
  +===================================================================+
  ```

### 8.8 Estados de Error
- "El archivo no puede ser procesado. Formato no compatible. Tipos admitidos: .md, .txt, .json, .yaml, .csv."
- "El archivo es demasiado grande. El límite es 10MB."
- "No se pudo guardar las etiquetas. Verifique los permisos o intente de nuevo."
- "No se pudieron cargar los metadatos. Intente de nuevo más tarde."

## 9. Comportamento Responsive

### 9.1 Desktop - Layout
- Header completo
- Lista de archivos: 2 columnas (nombre a la izquierda, tipo/tamaño a la derecha) cuando hay espacio, sino 1 columna vertical
- Área de búsqueda y filtros: ancho completo, una línea
- Vista previa: panel lateral derecho fijo (300px) o modal centrado
- Área de acciones: ancho completo, debajo de preview o lateral

### 9.2 Tablet - Adaptación
- Header compacto
- Lista de archivos: 1 columna vertical
- Búsqueda/filtros: ancho completo, debajo de lista o en acordeón
- Vista previa: acordeón abajo de la selección, o modal centrado
- Área de acciones: debajo de preview, botones apilados

### 9.3 Mobile - Experiencia funcional
- Header: menú hamburguesa + nombre proyecto + badge etapa
- Lista de archivos: 1 archivo por "pantalla", scroll vertical
  - Cada entrada muestra: icono + nombre + tipo + fecha + tamaño (todas las líneas)
- Búsqueda: campo arriba, expandible
- No hay vista previa lateral por espacio; usar modal centrado al hacer clic
- Área de carga: width completa, botón "Subir" debajo

### 9.4 Reorganización por Dispositivo
| Elemento | Desktop | Tablet | Mobile |
|----------|---------|--------|--------|
| Header | Completo | Compacto | Hamburguesa |
| Lista archivos | 2 cols o 1 columna | 1 columna | 1 archivo por pantalla |
| Búsqueda/filtros | Una línea ancho completo | Ancho completo, acordeón | Campo arriba, expandible |
| Vista previa | Panel lateral 300px | Acordeón o modal | Modal centrado |
| Área acciones | Abajo de preview o lateral | Abajo de preview, botones apilados | Abajo, fullwidth |

## 10. Relación con el Copiloto SHARDOPS

### 10.1 Presencia Transversal
- **Acceso comando `/`:** Enfoca panel lateral Copilot manteniendo contexto biblioteca
- **Sugerencias automáticas:** Al cargar un archivo, Copilot sugiere etiquetas basándose en el contenido

### 10.2 Comportamiento en Biblioteca Documental
- **Búsqueda Copilot-inspirada:** "¿Dónde están los logs de error de la semana pasada?" → Biblioteca muestra archivos .log de los últimos 7 días + fechas
- **Etiquetado automático:** Copilot analiza archivo subido y sugiere etiquetas: "Este archivo parece configuración. ¿Aplicar etiqueta 'Config'?"
- **Historial de consultas:** Copilot recuerda últimos 5 archivos consultados o por los que se consultó
- **Confirmaciones sensibles:** Si la eliminación de un documento es irreversible, confirmación inline antes de borrar

### 10.3 Preguntas Copilot-Inspiradas desde Biblioteca
- "¿Puedo consultar mi configuración actual?" → Biblioteca filtra y muestra archivos .yml y .config recientes
- "¿Dónde están los logs de error de la semana pasada?" → Biblioteca filtra por tipo .log + rango fecha últimos 7 días
- "¿Qué decisiones se documentaron en marzo?" → Biblioteca busca por etiqueta "Decisión" + rango marzo 2026
- "Sugerir diferenciadores para mi proyecto" → Biblioteca analiza documentos cargados y propone ideas basándose en su contenido

---
**Wireframe Version:** 3.1-BIBLIOTECA v1.0
**Fecha:** 2026-12-17
**Base:** UX_UI_ARCHITECTURE.md §5, SCREEN_INVENTORY.md #5, COPILOT_EXPERIENCE.md §6.5
**Observaciones relacionadas:** OBS-002 (parser básico de búsqueda en wireframe), OBS-001 (placeholder en confirmación eliminación), OBS-005 (nota ADR-004 validación formatos compatibles)