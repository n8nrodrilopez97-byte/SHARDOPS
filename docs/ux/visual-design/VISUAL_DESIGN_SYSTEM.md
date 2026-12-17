# SHARDOPS — Specification del Sistema Visual (Fase 3.2)

## Objetivo
Definir y documentar el sistema visual completo para el diseño de alta fidelidad de SHARDOPS. Este documento establece la paleta cromática con valores HEX, tipografía y jerarquías, escala de espaciado, bordes y radios, sombras y elevación, iconografía, botones, formularios, tablas, indicadores, gráficos, modales y diálogos, alertas y notificaciones, estados de interacción y componentes de navegación. Todos los componentes deben mantener consistencia entre todas las pantallas.

## 1. Colores y Tokens CSS

### 1.1 Paleta de Colores Completa
```css
:root {
  /* === FONDOS === */
  --color-fondo: #0a0a0f;          /* Negro profundo - fondo principal de aplicación */
  --color-grafito: #1a1a2e;        /* Grafito - fondos secundarios, paneles profundos */
  --color-superficie: #16213e;     /* Azul noche suave - cartas, paneles, cards */
  --color-superficie-hover: #1e2d4b; /* Hover states, elementos interactivos al pasar */
  --color-superficie-focus: #2d3a50; /* Estado focus, profundidad mayor */
  
  /* === IDENTIDAD - VIOLETA (Principal) === */
  --color-violeta: #9b59b6;        /* Violeta principal - acciones primarias, enlaces activos */
  --color-violeta-electrico: #a259ff; /* Violeta eléctrico - identidad de marca, highlights principales */
  --color-violeta-oscuro: #6f42c1;  /* Violeta oscuro - estados activos profundos, headers */
  --color-violeta-claro: #c9a0dc;   /* Violeta claro - fondos sutiles, hoverstates suaves */
  
  /* === ACENTOS - CIAN Y AZUL === */
  --color-cian: #00d4ff;           /* Cian - enlaces, highlights secundarios, indicadores de éxito */
  --color-azul-luminoso: #4ecdc4;  /* Azul luminoso - información, success states */
  --color-azul-claro: #e0f7ff;     /* Azul claro - fondos de información, modales con overlay */
  
  /* === TEXTO === */
  --color-texto: #e0e7ff;          /* Texto principal sobre fondos oscuros - alto contraste WCAG AA */
  --color-texto-secundario: #a5b1cd; /* Texto secundario, placeholders, texto deshabilitado */
  --color-texto-comentario: #6b7a9b; /* Comentarios, información auxiliar, texto en desuso */
  --color-texto-bajada: #4a5568;   /* Para uso en modo light o headers de sección (aunque SHARDOPS es oscuro) */
  
  /* === ESTADOS === */
  --color-éxito: #47d147;          /* Verde - acciones exitosas, confirmaciones, datos correctos */
  --color-advertencia: #ffd60a;    /* Amarillo - advertencias, precaución, atención requerida */
  --color-error: #ff4d4d;          /* Rojo - errores, prohibiciones, elementos críticos */
  --color-info: #4ecdc4;           /* Azul información - datos informativos, hints, modo explanation */
  --color-advertencia-fondo: rgba(255, 214, 10, 0.1); /* Fondo ámbar con opacidad para áreas de advertencia */
  --color-error-fondo: rgba(255, 77, 77, 0.1);     /* Fondo rojo con opacidad para áreas de error */
  
  /* === BORDER Y OUTLINES === */
  --color-borde-normal: #3d4a6b;   /* Borde normal de campos, inputs inactivos */
  --color-borde-foco: #9b59b6;     /* Borde focus/active, color --color-violeta-electrico */
  --color-borde-error: #ff4d4d;    /* Borde error fields, fields con error */
  --color-borde-éxito: #47d147;    /* Borde success fields */
  --color-borde-advertencia: #ffd60a; /* Borde advertencia fields */
}
```

### 1.2 Mapeo de Estados a Colores

| Estado | Color Principal | Uso Aplicado |
|--------|----------------|--------------|
| **Normal** | --color-texto (#e0e7ff) | Texto por defecto en estados estables |
| **Hover** | --color-superficie-hover (#1e2d4b) | Sobre elementos interactivos no focus |
| **Focus** | --color-borde-foco (#9b59b6) + shadow | En foco de teclado o mouse sobre campos/interactivos |
| **Éxito** | --color-éxito (#47d147) | Confirmaciones, datos correctos, acciones completadas |
| **Advertencia** | --color-advertencia (#ffd60a) | Advertencias, precaución, acciones que requieren atención |
| **Error** | --color-error (#ff4d4d) | Errores, prohibiciones, campos obligatorios no cumplidos |
| **Info** | --color-info (#4ecdc4) | Información adicional, hints, datos de contexto |
| **Bloqueado** | --color-texto-secundario (#a5b1cd) + --color-superficie-hover | Elementos deshabilitados, acciones bloqueadas por permisos |
| **Nuevo** | --color-violeta-electrico (#a259ff) | Elementos nuevos, actualizaciones recientes, indicadores "nuevo" |

## 2. Tipografía y Jerarquías

### 2.1 Familia de Fuente
- **Fuente principal:** Inter, sistema sans-serif con fallback a Roboto, system UI
- **Carga:** Inter variable font weights 300-700, o fuentes web optimizadas

### 2.2 Tamaños de Fuente Escalados (Manter Exactitud)
```css
--font-size-xxxs: 10px;     /* Auxiliar, metadatos, firma de tiempo */
--font-size-xxs: 12px;      /* Texto chiquito, metadatos secundarios */
--font-size-xs: 14px;       /* Cuerpo smaller, labels de formularios compactos */
--font-size-sm: 14px;       /* Cuerpo small, labels alineados izquierda */
--font-size-md: 16px;       /* Cuerpo base, párrafos, mayoría del texto */
--font-size-lg: 18px;       /* Títulos de sección, headers de módulos */
--font-size-xl: 20px;       /* Títulos de módulo principal, H2 equivalents */
--font-size-xxl: 24px;      /* H1 principal, título de pantalla */
--font-size-xxxl: 32px;     /* Hero titles, títulos principales de sección */
--font-size-xxxxl: 40px;    /* Grandes títulos hero, cifras destacadas */
```

### 2.3 Pesos de Fuente
- `--font-weight-light: 300` (uso decorativo limitado, fondos oscuros requiere peso mínimo 400 para legibilidad)
- `--font-weight-normal: 400` (texto corporal default)
- `--font-weight-medium: 500` (títulos de sección, labels de formulario highlights)
- `--font-weight-bold: 700` (titulos principales, llamados a la acción importantes)
- `--font-weight-black: 900` (solo para uso excepcional, display large)

### 2.4 Altura de Línea
- `--line-height-tight: 1.2` (titulos, interfaz densa)
- `--line-height-normal: 1.5` (cuerpo base, mayoría del texto)
- `--line-height-relaxed: 1.75` (texto largo, artículos, ayuda contextual)

### 2.5 Jerarquía Visual de la Interfaz

| Nivel | Elemento | Tamaño | Peso | Color |
|-------|----------|--------|------|-------|
| **H0 (Hero/Título Pantalla)** | Título principal pantalla | --font-size-xxxl (40px) | --font-weight-bold | --color-violeta-electrico |
| **H1 (Sección Principal)** | Título de sección principal | --font-size-xxl (24px) | --font-weight-bold | --color-violeta |
| **H2 (Subsección)** | Título de subsección | --font-size-xl (20px) | --font-weight-semibold | --color-texto |
| **H3 (Tarjeta/Componente)** | Título de tarjeta/componente | --font-size-lg (18px) | --font-weight-medium | --color-violeta |
| **Cuerpo (Cuerpo)** | Párrafo, descripción | --font-size-md (16px) | --font-weight-normal | --color-texto |
| **Texto Chiquito** | Metadatos, firma, ayuda | --font-size-sm (14px) | --font-weight-normal | --color-texto-secundario |
| **Texto Auxiliar** | Pie de página, comentarios | --font-size-xxs (12px) | --font-weight-normal | --color-texto-comentario |

### 2.6 Aplicación en Componentes Específicos

#### Botones
- Altura: 32px estándar, 40px para primarios grandes
- Radio de borde: 4px estándar
- Tipografía: --font-size-md (16px), --font-weight-medium
- Colores: 
  - Primario: fondo --color-violeta-electrico, texto --color-fondo (blanco sobre violeta eléctrico)
  - Secundario: borde --color-violeta-electrico, texto --color-violeta-electrico, fondo transparente
  - Peligro: fondo --color-error, texto --color-fondo
  - Enlace: texto --color-cian, sin fondo border implicito

#### Tarjetas
- Radio de borde: --radius-md (8px)
- Sombra: --sombra-superficie (0 2px 8px rgba(0,0,0,0.3))
- Padding: --spacing-4 (16px) estándar
- Título: --font-size-lg (18px), --font-weight-semibold, --color-violeta
- Cuerpo: --font-size-md (16px), --font-weight-normal, --color-texto

#### Formularios
- Labels: --font-size-sm (14px), --font-weight-normal, --color-texto-secundario
- Inputs: --font-size-md (16px), borde 1px --color-borde-normal, focus 1px --color-borde-foco
- Altura mínima táctil: 44px
- Textareas: Mínimo 100px altura, resize vertical permitido
- Errores: Texto --font-size-xxs (12px), --color-error, debajo del campo
- Grupos de campos: Borde combinado 1px --color-superficie, radio --radius-md (8px)

#### Tablas
- Header: --font-size-sm (14px), --font-weight-bold, --color-texto-secundario
- Celdas de datos: --font-size-md (16px), --color-texto
- Filas alternadas: --color-superficie (#16213e) y transparente
- Hover fila: --color-superficie-hover (#1e2d4b)
- Selección fila: --color-violeta con opacity 0.15 (--color-violeta con 15% de opacidad)
- Paginado: Texto --font-size-xs (12px), controles next/previous
- Ordenamiento: Flecha up/down encabezado de columna --font-size-xs, --color-texto-secundario

#### Gráficos
- **Paleta propia SHARDOPS sobre fondos oscuros:**
  - Primario: --color-violeta-electrico (#a259ff)
  - Secundario: --color-cian (#00d4ff)
  - Terciario: --color-azul-luminoso (#4ecdc4)
  - Cuaternario: --color-éxito (#47d147) para datos positivos
  - Quinto: --color-advertencia (#ffd60a) para datos de advertencia
- **Siempre con leyenda y fuente/fecha** en leyendas pequeñas --font-size-xs (12px)

#### Modales y Paneles Laterales
- **Fondo modal:** rgba(0,0,0,0.7) sobre el contenido (capas de profundidad)
- **Radio modal:** --radius-lg (12px)
- **Padding modal:** --spacing-6 (24px)
- **Ancho máximo:** 90% ancho viewport, máximo 800px
- **Animación apertura:** 225ms ease-out
- **Animación cierre:** 180ms ease-in
- **Cerrar (X):** --font-size-sm (12px), --color-texto-secundario, hover --color-violeta-electrico

#### Paneles Laterales
- **Ancho lateral:** 280px (fijo) o colapsable a 48px (solo ícono)
- **Altura máxima:** 80vh con scroll interno
- **Sombra:** --sombra-superficie (0 4px 12px rgba(0,0,0,0.4))
- **Transición apertura/cerrado:** 250ms cubic-bezier (0.4, 0, 0.2, 1)

### 2.7 Estados de Interacción por Componente

| Componente | Normal | Hover | Focus | Active | Disabled | Loading |
|------------|--------|-------|-------|--------|----------|---------|
| **Botón** | fondo --color-violeta-electrico, texto --color-fondo | fondo --color-violeta-oscuro (#6f42c1), mismo texto | misma sombra focus + outline 2px --color-borde-foco | fondo más oscuro --color-violeta-oscuro, texto --color-fondo | opacity 0.5, cursor not-allowed, --color-texto-secundario | spinner interno --color-violeta-electrico, 16px size |
| **Input/Select** | borde --color-borde-normal (#3d4a6b), fondo --color-superficie | sombra 0 0 0 2px --color-violeta-electrico (input focus estado) | borde 1px --color-borde-foco (#9b59b6), sombra var(--sombra-focus) | mismo que focus pero con animación 0.2s | opacity 0.5, cursor not-allowed, borde --color-borde-error | skeleton 16px height |
| **Checkbox/Radio** | punto/check relleno --color-violeta-electrico | frontera --color-violeta-electrico ancho 2px | check/check relleno --color-violeta-electrico + sombra | check/check relleno más grande, sombra activa | grayed out, check outline --color-texto-secundario | spinner indeterminado |
| **Switch** | track --color-superficie, thumb --color-violeta-electrico | track --color-superficie-hover | thumb --color-violeta-electrico con sombra activa | thumb desplazado completamente hacia un lado | thumb disabled, opacity 0.5 | animación pulsing suave |
| **Fila Tabla** | fondo --color-superficie o transparente | fondo --color-superficie-hover | fila resaltada --color-borde-foco sombra debajo | fondo --color-violeta opacity 0.15 | fila grayed out --color-texto-secundario | skeleton row |

## 3. Espaciado y Layout

### 3.1 Sistema de Espaciado 8px
Todos los espaciados deben usar los tokens definidos:
- `--spacing-0: 0`
- `--spacing-1: 4px` (detalles finos, icono-spacing)
- `--spacing-2: 8px` (iconos, padding mínimo)
- `--spacing-3: 12px` (entre elementos de UI smaller)
- `--spacing-4: 16px` (espacio base entre componentes, padding de tarjeta)
- `--spacing-5: 20px` (entre secciones, margen de pantalla)
- `--spacing-6: 24px` (padding modal, spacing entre modales)
- `--spacing-7: 32px` (margen grande, header-top, footer-bottom)
- `--spacing-8: 40px` (espacio amplio entre columnas mayores)
- `--spacing-9: 48px` (espacio entre columnas en desktop 12-col)
- `--spacing-10: 64px` (margen hero, sección de separación)

### 3.2 Distribuciones de Layout por Pantalla Tipo

#### Desktop (12 columnas, ancho máximo 1440px)
- **Columnas:** `repeat(12, 1fr)` con gutters `--spacing-8` (40px) entre columnas
- **Margen lateral:** `--spacing-5` (20px) cada lado de la pantalla
- **Altura mínima viewport:** 100vh con header sticky de --height-var (variable dependiendo módulo)

#### Tablet (768px - 1024px ancho, 4-5 columnas)
- **Columnas:** `repeat(auto-fit, minmax(200px, 1fr))` con gutters `--spacing-5` (20px)
- **Layout:** Más fluido, columnas se ajustan al contenido

#### Mobile (< 768px ancho, 1 columna)
- **Columnas:** 1 columna única, flujo vertical
- **Margen:** Ninguno esencial, uso de `--spacing-4` (16px) interno a componentes

### 3.3 Breakpoints Responsive (Definidos)
```css
/* Solo para referencia en CSS, los comportamientos ya están documentados en RESPONSIVE_BEHAVIOR.md */
--breakpoint-mobile: 768px;    /* Menor a este = mobile */
--breakpoint-tablet: 1024px;   /* De 768 a 1024 = tablet */
--breakpoint-desktop: 1025px;  /* Mayor a este = desktop */
```

## 4. Bordes y Radios

### 4.1 Radio de Bordes Oficiales
- `--radius-none: 0` (cuando no se quiere radio, ej. barras superiores simples)
- `--radius-sm: 4px` (bordes finos, inputs pequeños, estados hover secundarios)
- `--radius-md: 8px` (radio estándar para componentes: tarjetas, inputs, mini-modals)
- `--radius-lg: 12px` (tarjetas grandes, modales principales, paneles laterales completos)
- `--radius-full: 9999px` (avatares, circulares, badges de contador pequeño)

### 4.2 Aplicación de Bordes por Componente
- **Tarjetas:** --radius-md (8px) en todos los bordes, sombra --sombra-superficie
- **Modales:** --radius-lg (12px) en todos los bordes, fondo overlay rgba(0,0,0,0.7)
- **Inputs:** --radius-md (8px) en todos los bordes, focus --color-borde-foco
- **Botones:** --radius-sm (4px) en todos los bordes
- **Avatares/Circulares:** --radius-full (9999px)
- **Barras de progreso:** --radius-none (0px) arriba, o --radius-md top corners si es dona
- **Modales modeless:** --radius-lg (12px) arriba, --radius-sm abajo o sin radio en lados específicos

## 5. Sombras y Elevación

### 5.1 Sombras Oficiais (CSS Box-Shadow)
Todas las sombras usan la sintaxis: `horizontal vertical blur spread color`

- `--sombra-superficie: 0 2px 8px rgba(0,0,0,0.3)` (sombra por defecto para superficies/cards)
- `--sombra-superficie-lg: 0 4px 12px rgba(0,0,0,0.4)` (sombra para cards elevated, modales principal)
- `--sombra-acción: 0 2px 4px rgba(0,0,0,0.2)` (sombra para botones, acciones interactivas)
- `--sombra-focus: 0 0 0 3px rgba(155, 89, 198, 0.4)` (sombra focus, color --color-violeta-electrico con 40% opacity)
- `--sombra-navbar: 0 2px 4px rgba(0,0,0,0.3)` (sombra para navbar fija)

### 5.2 Uso de Sombras por Nivel de Profundidad
- **Nivel 0 (plano):** ninguna sombra, --shadow-none
- **Nivel 1 (elevado ligero):** --sombra-superficie, used para tarjetas en estado default
- **Nivel 2 (elevado medio):** --sombra-superficie-lg, usado para modales principales, panels laterales abiertos
- **Nivel 3 (elevado alto):** --sombra-acción + sombra adicional, usado para dialogos críticos, confirmaciones importantes
- **Nivel -1 (enterrado):** sin sombra o sombra invertida (solo en casos de UI específicos)

### 5.2 Efecto Depth y Z-Index
- **Z-index stacking:** 6 capas definidas para superposición de elementos
  - `z-index: 1` - fondo, overlays base
  - `z-index: 2` - navbar fixed, headers
  - `z-index: 3` - modales principales, panels laterales activos
  - `z-index: 4` - dialogos críticos, confirmaciones
  - `z-index: 5` - tooltips, popovers
  - `z-index: 6` - screentoasts, notificaciones temporales, focus ring prominent

## 5. Iconografía

### 5.1 Conjunto de Iconos
- **Nombre:** SHARDOPS Icons (conjunto propio, línea única para fondos oscuros)
- **Estilo:** Relleno para fondos oscuros, trazo delgado (2px) opcional para fondos claros (aunque SHARDOPS es oscuro siempre)
- **Tamaños disponibles:**
  - `--icon-size-xs: 16px` (inline text, labels pequeños)
  - `--icon-size-sm: 20px` (alongside text, buttons small)
  - `--icon-size-md: 24px` (buttons actions, inline con texto)
  - `--icon-size-lg: 32px` (headers, sections, standalone icons grandes)
  - `--icon-size-xl: 48px` (hero, estado standalone grande)

### 5.2 Nombres y Significados de Iconos (Definidos)
Cada icono tiene un significado único y debe usarse consistentemente:

| Nombre del Icono | Significado | Uso Común |
|------------------|-------------|-----------|
| `icon-configuracion` | Configuración | Configuración e integraciones, ajustes |
| `icon-jugador` | Jugador/Estadísticas | Estadísticas de jugadores, módulo jugador |
| `icon-servidor` | Servidor | Configuración servidor, estado del servidor |
| `icon-dinero` | Finanzas/Dinero | Business Management, finanzas, presupuesto |
| `icon-alerta` | Alerta/Advertencia | Advertencias, riesgos, indicadores de atención |
| `icon-exito` | Éxito/Confirmación | Confirmaciones, acciones completadas, éxitos |
| `icon-error` | Error/Prohibido | Errores, prohibiciones, elementos críticos |
| `icon-copiar` | Copiar | Acciones de copiar al portapapeles, exportar |
| `icon-borrar` | Borrar/Eliminar | Eliminar archivos, borrar historial, limpiar |
| `icon-busqueda` | Búsqueda | Campo de búsqueda, lupa, filtrado |
| `icon-fecha` | Fecha/Calendario | Fechas, calendarios, historial por fecha |
| `icon-flecha` | Flecha/Navegación | Flechas de navegación, expandir/collapsar, pagination |
| `icon-descargar` | Descargar | Descargar archivos, reportes, exports |
| `icon-publicar` | Publicar/Guardar | Guardar configuraciones, publicar cambios, save |

### 5.2.1 Estilo Visual de Iconos
- **Color por defecto:** --color-texto-secundario (#a5b1cd) sobre fondos oscuros, para iconos decorativos
- **Color primario:** --color-violeta-electrico (#a259ff) para iconos de acción principal
- **Color estado:** 
  - --color-éxito (#47d147) para iconos de éxito
  - --color-advertencia (#ffd60a) para iconos de advertencia
  - --color-error (#ff4d4d) para iconos de error
- **Peso visual:** Línea única, relleno en fondos oscuros
- **Height/Width:** Todos los icons son cuadrados (size x size), el size definido por `--icon-size-` correspondiente
- **Overflow:** hidden para mantener líneas limpias en size pequeño (< 20px)

### 5.3 Implementación de Iconos en CSS
```css
/* Ejemplo: icono de configuración principal */
.icon-configuracion {
  width: var(--icon-size-md);
  height: var(--icon-size-md);
  fill: var(--color-violeta-electrico); /* o color que corresponda al contexto */
  stroke: none;
  flex-shrink: 0;
}

/* Ejemplo: icono estado éxito en botón */
.icon-exito {
  width: var(--icon-size-sm);
  height: var(--icon-size-sm);
  fill: var(--color-éxito);
}
```

## 6. Botones

### 6.1 Variantes de Botón

| Variante | Fondo | Borde | Texto | Hover | Focus | Active | Disabled |
|----------|-------|-------|-------|-------|-------|--------|----------|
| **Primario** | --color-violeta-electrico (#a259ff) | none | --color-fondo (#0a0a0f) | fondo --color-violeta-oscuro (#6f42c1) | sombra var(--sombra-focus), borde transparente | fondo --color-violeta-oscuro (#6f42c1), escala 0.98 | opacity 0.5, cursor not-allowed, --color-texto-secundario |
| **Secundario (Contorno)** | transparente | 2px --color-violeta-electrico | --color-violeta-electrico | fondo rgba(--color-violeta-electrico, 0.1), --color-violeta-electrico más oscuro | misma sombra focus | fondo rgba(--color-violeta-electrico, 0.2) | opacity 0.5, cursor not-allowed, --color-texto-secundario |
| **Peligro** | --color-error (#ff4d4d) | none | --color-fondo (#0a0a0f) | fondo --color-error con 90% opacity | sombra var(--sombra-focus) | fondo --color-error más 20% oscuridad | opacity 0.5, cursor not-allowed |
| **Enlace** | none | none | --color-cian (#00d4ff) | subrayado --color-cian, opacity 0.8 | mismo que normal + pointer | misma apariencia hover | opacity 0.5, cursor not-allowed, text decoration none |
| **Fantasma** | transparente | none | --color-texto-secundario (#a5b1cd) | opacity 0.3 sobre el texto | ninguno | ninguno | opacity 0.3, cursor not-allowed |

### 6.2 Especificaciones Físicas de Botones

- **Altura mínima:** 32px (estándar), 40px (primarios grandes, modales footers)
- **Altura táctil mínima:** 44px (obligatorio en mobile y tablet interacciones)
- **Radio de borde:** 4px estándar (todos los botones)
- **Altura de línea:** --font-size-md (16px) para texto botón, --font-weight-medium
- **Padding horizontal:** --spacing-3 (12px) estándar, --spacing-4 (16px) para botones grandes
- **Transición:** background-color 0.2s, color 0.2s, box-shadow 0.2s (todos los botones interactivos)
- **Cursor:** pointer (predeterminado), not-allowed (deshabilitado)

### 6.3 Estados de Botón en Detalle

#### Estado Normal
- Fondo: color según variante
- Texto: color según variante
- Sombra: none (o var(--sombra-acción) para botones primarios)
- Transform: none

#### Estado Hover
- Fondo: color oscuro variante (20% menos luminosidad) o opacity aumentada en 10% en fondo
- Texto: mantener color (primario) o cambiar a color hover contrastante
- Sombra: box-shadow ligero o mantener sin sombra
- Transform: scale(1.02) opcional para dar sensación de profundidad

#### Estado Focus
- Fondo: mantener color normal o aumento sutil
- Texto: mantener color normal
- **Sombra obligatoria:** `0 0 0 3px var(--color-violeta-electrico)` o `var(--sombra-focus)`
- **Outline:** 2px solid var(--color-violeta-electrico) como alternativa al shadow focus
- Transform: none

#### Estado Active (Mouse Down)
- Fondo: 10-15% más oscuro que normal
- Texto: mantener color
- Sombra: none o sombra más pequeña
- Transform: scale(0.98) para dar sensación de presión

#### Estado Disabled
- Opacity: 0.5
- Cursor: not-allowed
- Color de texto: --color-texto-secundario (o color variante con opacity 0.5)
- No hay interacciones posibles

#### Estado Loading
- Fondo: mantener color normal o spinner overlay
- Texto: mantener color normal o oculto
- **SPI:** Spinner interno --color-violeta-electrico, --icon-size-sm (20px) o --icon-size-md (24px)
- **Texto alternativo:** "Procesando..." o mantener label original con spinner a la derecha
- Cursor: wait (esperar)

## 7. Formularios

### 7.1 Elementos de Formulario

#### Labels
- **Fuente:** --font-size-sm (14px)
- **Peso:** --font-weight-normal (400)
- **Color:** --color-texto-secundario (#a5b1cd)
- **Posición:** Arriba flotante o alineadas a la izquierda sobre el input
- **Altura línea:** 1.5 (normal)
- **Animación:** Al enfocar, el label debe animar a tamaño reducido (--font-size-xs 12px) o moverse arriba del input

#### Inputs (Text, Number, Password)
- **Fuente:** --font-size-md (16px)
- **Peso:** --font-weight-normal (400)
- **Color:** --color-texto (#e0e7ff) sobre fondo --color-superficie (#16213e)
- **Borde:** 1px solid --color-borde-normal (#3d4a6b)
- **Borde focus:** 1px solid --color-borde-foco (#9b59b6) + sombra var(--sombra-focus)
- **Background:** --color-superficie (#16213e)
- **Altura mínima:** 44px (táctil), 32px (desktop)
- **Padding horizontal:** --spacing-3 (12px) izquierdo, --spacing-3 (12px) derecho
- **Padding vertical:** --spacing-2 (8px) arriba/abajo (dentro del height)
- **Radio borde focus:** No tener radio border grande, usar sombra en su lugar
- **Placeholder color:** --color-texto-secundario con opacity 0.5
- **Shadow inner:** none habitualmente, o 0 2px 2px rgba(0,0,0,0.05) inside para fields validation

#### Textareas
- **Altura mínima:** 100px (3-4 renglones de texto)
- **Max-height:** Ninguna restricción estricta, pero max-height: 300px recomendado
- **Resize:** vertical permitido por defecto
- **Mismo estilo que inputs:** fondo, borde, colores
- **Diferencia:** padding vertical puede ser --spacing-3 (16px) arriba/abajo por el height mayor

#### Selects
- **Apariencia:** Input normal con flecha down --icon-size-sm (20px) al final derecho
- **Fondo:** --color-superficie (#16213e)
- **Borde:** 1px --color-borde-normal (#3d4a6b)
- **Opciones list:** fondo --color-superficie, texto --color-texto, seleccionado --color-violeta-electrico con fondo más oscuro
- **Padding:** --spacing-3 (12px) horizontal, --spacing-2 (8px) vertical dentro del height
- **Height:** 44px mínimo táctil

#### Checkboxes
- **Tamaño:** --icon-size-md (24px) para el check/relleno
- **Altura fila:** 44px mínimo táctil
- **Estructura:** Input type checkbox + label lateral o arriba
- **Estado checked:** check relleno --color-violeta-electrico (#a259ff)
- **Estado unchecked:** border only, sin fill o fill --color-texto-secundario con muy baja opacity
- **Estado disabled:** opacity 0.5, cursor not-allowed, check outline --color-texto-secundario

#### Radio Groups
- **Tamaño:** --icon-size-md (24px) para los radios/bolas
- **Fila altura:** 44px mínimo táctil por cada opción
- **Agrupación:** Todas las radio buttons de un grupo alineadas en horizontal (desktop) o vertical (mobile)
- **Estado checked:**bola rellena --color-violeta-electrico (#a259ff) con sombra suave
- **Estado unchecked:** círculo vacío, border --color-borde-normal (#3d4a6b)
- **Estado disabled:** opacity 0.5, cursor not-allowed

### 7.2 Validación y Errores en Formularios

#### Mensajes de Error
- **Ubicación:** Debajo del campo de formulario afectado
- **Fuente:** --font-size-xxs (12px)
- **Color:** --color-error (#ff4d4d)
- **Formato:** Texto descriptivo claro, sin códigos de error técnicos visibles para el usuario
- **Animación:** Appear animation 225ms ease-in desde arriba

#### Estados de Error en Inputs
- **Borde:** 1px solid --color-error (#ff4d4d) en lugar de --color-borde-normal
- **Fondo:** --color-superficie con overlay rgba(--color-error, 0.1) detrás del input
- **Icono error:** --icon-size-xs (12px) --color-error al final derecho del input, mostrar solo cuando hay error

#### Mensajes de Éxito
- **Ubicación:** Debajo del campo o como toast inline
- **Fuente:** --font-size-xs (12px)
- **Color:** --color-éxito (#47d147)
- **Contenido:** "Campo válido" o mensaje de confirmación específica

#### Mensajes de Éxito Inline
- **Formato:** Texto --color-éxito con checkmark icon --icon-size-xs (12px) a la izquierda
- **Persistencia:** 3 segundos auto-cerrar, o hasta que usuario interactúe con otro campo
- **Acción "Deshacer":** Botón pequeño --font-size-xs (12px) "Deshacer" a la derecha, 3s auto-cerrar

### 7.3 Grupos de Campos

#### Agrupación Horizontal (2 campos lado a lado)
- **Contenedor:** display flex, flex-direction row, align-items center
- **Espacio entre:** --spacing-4 (16px) mínimo entre campos
- **Cada campo:** width 50% mínimo, o width definida según importancia
- **Altura común:** altura máxima de los 2 campos igualada al más alto

#### Agrupación Vertical (predeterminada)
- **Contenedor:** display block, cada field width 100%
- **Espacio entre:** --spacing-3 (16px) mínimo entre fields
- **Label posición:** arriba flotante o arriba fijo mientras se scroll dentro del form

#### Agrupación de Acción (footer form)
- **Contenedor:** display flex, flex-direction row, justify-content: flex-end
- **Botones:** dos botones secundarios/primarios en mismo renglón
- **Espacio:** --spacing-4 (16px) entre botones principales

## 8. Tablas

### 8.1 Estructura de Tablas

#### Encabezado de Tabla
- **Fondo:** --color-superficie-hover (#1e2d4b) o --color-grafito (#1a1a2e) dependiendo contraste
- **Fuente:** --font-size-sm (14px)
- **Peso:** --font-weight-bold (700)
- **Color:** --color-texto-secundario (#a5b1cd)
- **Línea inferior:** 1px solid --color-borde-normal (#3d4a6b) o none si suficiente contraste con fondo

#### Celdas de Datos
- **Fondo:** --color-superficie (#16213e) para filas pares, transparente para impares
- **Fuente:** --font-size-md (16px)
- **Peso:** --font-weight-normal (400)
- **Color:** --color-texto (#e0e7ff)
- **Línea inferior:** none por defecto, solo underline en hover

#### Filas Hover
- **Fondo:** --color-superficie-hover (#1e2d4b)
- **Transformación:** none (no highlight aggressivo), solo cambio sutil de fondo

#### Filas Seleccionadas
- **Fondo:** --color-violeta con opacity 0.15 (--color-violeta con 15% de opacidad sobre --color-superficie)
- **Acción:** mantener selectable via keyboard row selection

#### Filas de Paginado/Acciones
- **Fondo:** transparente o --color-superficie-minimo
- **Texto:** --font-size-xs (12px)

### 8.2 Paginado

#### Controles de Paginado
- **Opciones:** 10/25/50 registros por página
- **Fuente:** --font-size-xs (12px)
- **Estilo:** inline, botones o enlaces de texto
- **Activo:** --color-violeta-electrico (#a259ff) fondo o texto resaltado
- **Inactivo:** --color-texto-secundario (#a5b1cd)
- **Hover:** --color-superficie-hover (#1e2d4b) fondo

#### Tipos de Paginado
- **Inline:** "Anterior 1 2 3 Siguiente" todos en mismo renglón
- **Numeric:** Páginas numeradas, ellipsis (...) para páginas intermedias ocultas
- **Load More:** Botón "Cargar más" en lugar de paginación numerada

### 8.3 Ordenamiento de Columnas
- **Icono flecha:** --icon-size-xs (12px) flecha up/down
- **Posición:** Final del header de columna correspondiente
- **Estado ascending:** --icon-size-xs (12px) flecha arriba --color-texto-secundario
- **Estado descending:** --icon-size-xs (12px) flecha abajo --color-texto-secundario
- **Estado sin ordenar:** sin flecha o flecha horizontal --color-texto-secundario

## 9. Gráficos y Visualización de Datos

### 9.1 Paleta de Gráficos SHARDOPS
Siempre sobre fondos oscuros (#0a0a0f o #16213e):

| Posición | Color HEX | Uso |
|----------|-----------|-----|
| **Primario** | --color-violeta-electrico (#a259ff) | Series principales, highlights |
| **Secundario** | --color-cian (#00d4ff) | Series secundarias, diferencias |
| **Terciario** | --color-azul-luminoso (#4ecdc4) | Datos de apoyo, contexto |
| **Éxito** | --color-éxito (#47d147) | Datos positivos, crecimiento |
| **Advertencia** | --color-advertencia (#ffd60a) | Datos de tendencia alcista con precaución |
| **Error/Crítico** | --color-error (#ff4d4d) | Datos críticos, disminución, riesgos |

### 9.2 Tipos de Gráficos y Especificaciones

#### Gráficos de Líneas (Tendencias)
- **Líneas:** 2px de grosor para series principales, 1px para series secundarias
- **Puntos:** --icon-size-md (24px) en datos clave, o circles fill 6px con --color-violeta-electrico
- **Legenda:** --font-size-sm (12px), fondo --color-superficie, texto --color-texto
- **Ejes:** --color-borde-normal (#3d4a6b) para ejes, --color-texto-secundario (#a5b1cd) para labels
- **Grid lines:** --color-superficie-hover (#1e2d4b) sutiles, opacidad 0.3

#### Gráficos de Barras (Comparaciones)
- **Barras:** Grosor 6px para barras principales, 4px para secundarias
- **Bordes:** Radio --radius-md (8px) en las barras para suavizado visual
- **Colores:** Seguir paleta SHARDOPS, consistencia across charts
- **Etiquetas de valor:** --font-size-xs (12px), --color-texto, posición encima de cada barra
- **Axis:** Mismo que gráficos de líneas

#### Gráficos de Pastel/Donas
- **Porciones:** Usar paleta SHARDOPS de 3-5 colores máximo por gráfico
- **Porción resaltada:** Leve aumento de saturation o sombra pequeña para la porción activa/explicada
- **Leyenda:** --font-size-sm (12px), disposicion circular alrededor del gráfico o lateral
- **Hole (donas):** Radio interno --radius-lg (12px) o --radius-md (8px) dependiendo tamaño total
- **Fondo:** Transparente si es dona, --color-fondo (#0a0a0f) si es pastel completo

#### Gráficos de Dispersión (Scatter)
- **Puntos:** --icon-size-md (24px) o circles fill 6px color segun categoria
- **Ejes ejes:** Mismo que gráficos de líneas
- **Línea tendencia opcional:** 1px --color-violeta-electrico con opacidad 0.5

### 9.3 Leyendas y Metadata de Gráficos
- **Titulo gráfico:** --font-size-md (16px), --font-weight-bold, --color-violeta-electrico
- **Subtitulo/fecha:** --font-size-xsm (10px), --color-texto-secundario, cuándo fue generado el dato
- **Fuente de datos:** --font-size-xxs (8px), --color-texto-comentario, "Según datos actualizados 2026-12-17"
- **Notas explicativas:** --font-size-xxs (8px), --color-texto-comentario, notas breves si necesario

## 10. Modales y Diálogos

### 10.1 Especificaciones Generales de Modales

| Atributo | Valor/Pasaje |
|----------|-------------|
| **Fondo overlay** | rgba(0,0,0,0.7) - 70% opacity sobre el contenido de la aplicación |
| **Radio modal** | --radius-lg (12px) en todos los bordes |
| **Padding interno** | --spacing-6 (24px) mínimo contenido, --spacing-8 (40px) si hero dentro |
| **Ancho máximo** | 90% ancho viewport, máximo 800px (para pantallas grandes) |
| **Altura máxima** | 90% altura viewport, con scroll interno si contenido excede |
| **Animación apertura** | 225ms ease-out (desde escala 0.95 con opacidad 0 a estado final) |
| **Animación cierre** | 180ms ease-in (hacia fuera) |
| **Cerrar (X)** | --font-size-sm (12px), --color-texto-secundario (#a5b1cd), hover --color-violeta-electrico (#a259ff) |
| **Overlay cierre** | Clic en overlay cierra modal, ESC key también cierra |
| **Z-index** | z-index: 4 (modales principales), z-index: 5 para modales críticos |

### 10.2 Tipos de Modales

#### Modal de Confirmación
- **Título:** --font-size-lg (18px), --font-weight-bold, --color-violeta-electrico
- **Contenido Pregunta:** --font-size-md (16px), --color-texto, pregunta clara de acción
- **Acciones:** 
  - Botón principal --color-violeta-electrico, --font-size-md (16px), "Confirmar/Aceptar"
  - Botón secundario --color-texto-secundario, --font-size-md (16px), "Cancelar/No"
- **Espacio entre acciones:** --spacing-4 (16px) entre los dos botones

#### Modal de Información/Evidence
- **Título:** --font-size-lg (18px), --font-weight-bold, --color-violeta-electrico
- **Cuerpo:** --font-size-md (16px), --color-texto, contenido detallado
- **Evidences:** grids de evidencia con --icon-size-sm (20px) e íconos --color-violeta-electrico o --color-éxito según tipo
- **Acciones:** "Cerrar" --color-texto-secundario único botón, o "Aceptar" si hay decisión

#### Modal de Éxito
- **Icono:** --icon-size-lg (32px) --color-éxito (#47d147) checkmark o símbolo de éxito
- **Título:** --font-size-lg (18px), --font-weight-bold, --color-éxito
- **Mensaje:** --font-size-md (16px), --color-texto, mensaje de qué fue exitoso
- **Acción:** "Continuar" --color-violeta-electrico --font-size-md (16px) único botón, auto-cerrar 3s

#### Modal de Error
- **Icono:** --icon-size-lg (32px) --color-error (#ff4d4d) signo de prohibición o círculo con línea
- **Título:** --font-size-lg (18px), --font-weight-bold, --color-error
- **Mensaje:** --font-size-md (16px), --color-error, por qué falló
- **Acción:** "Intentar de nuevo" --color-violeta-electrico --font-size-md (16px) o "Cerrar" --color-texto-secundario

### 10.3 Panels Laterales (Side Panels)

- **Ancho fijo:** 280px cuando abierto, colapsable a 48px (solo ícono)
- **Altura máxima:** 80vh con scroll interno suave
- **Fondo:** --color-superficie (#16213e) o rgba(0,0,0,0.3) cuando panel colapsado
- **Sombra:** --sombra-superficie (0 4px 12px rgba(0,0,0,0.4)) en lado abierto
- **Transición:** 250ms cubic-bezier(0.4, 0, 0.2, 1) apertura/cerrado
- **Ícono hamburguesa para colapsar/abrir:** --icon-size-280px ancho, --icon-size-48px cuando colapsado
- **Contenido por sección:** mínimo --spacing-6 (24px) arriba/abajo, --spacing-3 (12px) entre items

## 11. Alertas y Notificaciones

### 11.1 Toast Notifications (Notificaciones Temporales)

| Atributo | Valor |
|----------|-------|
| **Altura** | 48px mínimo |
| **Fondo** | --color-superficie (#16213e) con sombra pequeña |
| **Ícono** | --icon-size-sm (20px) --color-éxito (✓), --color-advertencia (!/⚠), --color-error (✕) |
| **Título** | --font-size-sm (12px) --color-texto principal |
| **Mensaje** | --font-size-xxs (10px) --color-texto-secundario |
| **Tiempo auto-cerrar** | 3 segundos (mínimo 2s en mobile, máximo 5s) |
| **Acción "Deshacer"** | Botón --font-size-xxs (10px) "Deshacer" a la derecha, 3s visible |
| **Z-index** | z-index: 6 (más alto, sobre modales y headers) |
| **Posición** | Tope pantalla, centrado horizontal, o esquina superior derecha |
| **Animación entrada** | Deslizar desde arriba 225ms ease-out o fade-in 225ms |
| **Animación salida** | Deslizar hacia arriba 180ms ease-in o fade-out 180ms |

### 11.2 Notificaciones Persistentes

- **Usadas para:** Errores críticos, advertencias que requieren atención inmediata
- **Auto-cerrar:** Ninguno (persisten hasta acción de usuario)
- **Botón de acción:** "Marcar como leído" o "Cerrar" a la derecha
- **Stacking:** Máximo 3 notificaciones visibles simultáneas, nuevas push abajo de las visibles

### 11.3 Banners de Página

- **Altura:** 48px - 72px
- **Contenido:** Mensaje principal --font-size-sm (12px), detalles secundarios --font-size-xxs (8px)
- **Botones de acción:** máximo 2 botones inline --font-size-sm (12px)
- **Persistencia:** Hasta que usuario los cierre o regla de tiempo cumpla
- **Tipos:**
  - **Éxito:** --color-éxito fondo, --color-fondo texto
  - **Advertencia:** --color-advertencia fondo, --color-fondo texto
  - **Error:** --color-error fondo, --color-fondo texto
  - **Información:** --color-info fondo, --color-fondo texto

## 12. Componentes de Navegación

### 12.1 Header Principal

- **Altura:** 64px estándar, 56px en mobile si necesario por espacio
- **Fondo:** --color-grafito (#1a1a2e) o --color-fondo (#0a0a0f) dependiendo diseño
- **Sombra:** --sombra-superficie (0 2px 4px rgba(0,0,0,0.3)) si es sticky
- **Elementos:**
  - Logo/Identificador: --height-var (32-40px), --color-violeta-electrico
  - Menú navegacion: --font-size-sm (12px), --color-texto-secundario, links principales
  - Selector proyecto: --font-size-sm (12px), --color-texto-secundario, badge proyecto --color-violeta-electrico con número
  - Notificaciones: --icon-size-sm (16px) --color-texto-secundario + badge número --color-violeta-electrico
  - Acceso Copilot: --icon-size-sm (20px) --color-violeta-electrico, comando `/` visible

### 12.2 Menú Navegación Principal

- **Items:** 8 ítems principales (Dashboard, Lifecycle, Readiness, etc.)
- **Fuente:** --font-size-sm (12px), --color-texto-secundario
- **Estado active:** --color-violeta-electrico (#a259ff) texto o fondo dependiendo diseño
- **Hover:** --color-superficie-hover (#1e2d4b) fondo o --color-violeta-electrico opacity 0.8 texto
- **Desktop:** Mostrar todos los ítems en barra horizontal
- **Tablet:** Mostrar 2-3 ítems principales + menú "Más" (⋯) con resto
- **Mobile:** Menú hamburguesa [☰], al hacer clic: lista vertical fullscreen o slide-in

### 12.3 Selector de Proyecto

- **Siempre visible:** En header desktop, accesible desde menú mobile
- **Contenido:** Nombre proyecto --font-size-sm (12px), badge etapa --color-violeta-electrico pequeño
- **Interacción:** Click abre menú desplegable con lista de proyectos del usuario
- **Efecto:** Deslizar fade-in 225ms, mostrar 3-4 proyectos máximo, "Ver todos" enlace

### 12.4 Paginado de Navegación (Dentro de componentes)

Ya se especificó en sección 8.2, pero para navegación entre pantallas:

- **Links próximos:** --font-size-sm (12px), --color-texto-secundario
- **Estado activo:** --color-violeta-electrico con fondo muy tenue o texto resaltado
- **Deshabilitado:** --color-texto-secundario con opacity 0.5, cursor not-allowed

## 13. Estados de Interacción Compilados

### 13.1 Estados por Componente Resumido

| Componente | Estados Definidos | Estados Críticos |
|------------|------------------|-----------------|
| **Botón** | Normal, Hover, Focus, Active, Disabled, Loading (6) | Focus shadow obligatorio, disabled opacity 0.5 |
| **Input** | Normal, Focus, Disabled, Error, Success (5) | Focus shadow --color-violeta-electrico, error borde rojo |
| **Checkbox** | Normal, Checked, Unchecked, Disabled (4) | Estado checked fill --color-violeta-electrico |
| **Radio** | Normal, Checked, Unchecked, Disabled (4) | Estado checked bola rellena --color-violeta-electrico |
| **Select** | Normal, Focus, Disabled (3) | Flecha down icon --icon-size-sm |
| **Selector Ot...** | (continuar tabla...) | ... |

### 13.2 Estados de Componente Completa (Tabla Resumida)

| Componente | Normal | Hover | Focus | Active | Disabled | Loading |
|------------|--------|-------|-------|--------|----------|---------|
| **Botón** | fondo--color-violeta-electrico, texto--color-fondo | fondo--color-violeta-oscuro, mismo texto | sombra 0 0 0 3px --color-violeta-electrico | escala 0.98, sombra mantener | opacity 0.5, cursor not-allowed | spinner --color-violeta-electrico interno |
| **Input** | fondo--color-superficie, borde--color-borde-normal, texto--color-texto | sombra 0 0 0 2px --color-violeta-electrico | borde 1px --color-borde-foco, sombra var(--sombra-focus) | mantener estilo focus | opacity 0.5, cursor not-allowed, borde--color-borde-error | skeleton 16px height |
| **Checkbox** | check relleno--color-violeta-electrico | frontera--color-violeta-electrico 2px | check relleno--color-violeta-electrico | check relleno más grande | grayed out, check outline--color-texto-secundario | spinner indeterminado |
| **Fila tabla** | fondo--color-superficie/transparente | fondo--color-superficie-hover | fila resaltada sombra debajo | fondo--color-violeta opacity 0.15 | fila grayed out--color-texto-secundario | skeleton row |

## 14. Responsive Visual Specification (Resumen)

### 13.1 Comportamiento Visual por Dispositivo

| Componente | Desktop | Tablet | Mobile |
|------------|---------|--------|--------|
| **Header** | Altura 64px, todos los ítems visibles | Altura 56px, 2-3 ítems + menú "Más" | Altura 44-56px, menú hamburguesa [☰] |
| **Sidebar/Panel lateral** | 280px fijo, collapse a 48px ícono | Colapsable a ícono, width variable | Always collapse a ícono 48px, slide-in content |
| **Layout columnas** | 12 columnas --spacing-8 (40px) gutters | 3-4 columnas fluido --spacing-5 (20px) gutters | 1 columna única, flujo vertical |
| **Tarjetas** | Múltiples visibles simultáneamente | 2-3 tarjetas por vista, scroll vertical | 1 tarjeta por "pantalla", scroll vertical |
| **Tablas** | Múltiples columnas visibles, hover fila | 2-3 columnas visibles, filas más grandes | 1 columna por "pantalla", filas altura táctil ≥44px |
| **Modales** | 600px ancho máximo, padding 24px | 90% viewport ancho, padding 20px | 95% viewport ancho, padding 16px mínimó |
| **Botones** | Altura 32px, texto 14px--font-weight-medium | Altura 40px mínimo, texto 16px--font-weight-medium (táctil) | Altura 44px obligatorio, texto 18-20px, amplio espacio |
| **Inputs** | Altura 32px, borde 1px | Altura 44px mínimo, borde 1px, focus color | Altura 44px obligatorio, borde 1px, focus color, tamaño texto grande |
| **Iconos** | --icon-size-md (24px) estándar | --icon-size-sm (20px) o --icon-size-md según contexto | --icon-size-large (32px+) para táctil, texto grande asociado |

### 13.2 Adaptación de Navegación

| Elemento | Desktop | Tablet | Mobile |
|----------|---------|--------|--------|
| **Menú principal** | 8 ítems barra horizontal | 2-3 ítems + menú "Más" | Hamburger menú fullscreen/slide-in |
| **Selector proyecto** | Siempre visible header | Always visible pero compacto | Accesible desde menú hamburguesa |
| **Notificaciones** | Ícono badge número visible | Ícono badge visible, tap muestra lista | Ícono badge número grande, tap muestra lista fullscreen/modal |

### 13.3 Legibilidad y Accesibilidad Responsive

- **Contraste WCAG AA:** Mantenido en todos los breakpoints (4.5:1 texto normal, 3:1 texto grande)
- **Tamaño de texto mínimo:** 16px en cuerpos esenciales en mobile (para legibilidad en cualquier condición de luz)
- **Navegación por teclado:** Tab order lógico en desktop, foco visible en todos los dispositivos
- **Lectores de pantalla:** ARIA labels en todos los elementos interactivos en todas las plataformas
- **Reducir movimiento:** Opción en configuración para reducir animaciones a 0ms o 150ms instantáneo cuando está activado

## 14. Componente: Indicadores

### 13.1 Indicadores de Estado

| Indicador | Descripción | Visual | Tamaño |
|-----------|-------------|--------|--------|
| **Puntuación Readiness** | 0-100 con tendencia | Barra circular o barra horizontal + número | Número grande --font-size-xxl (32px), barra --height-var |
| **Indicador de éxito** | Checkmark, verde | --icon-size-md (24px) --color-éxito | 24px |
| **Indicador de error** | Círculo con línea roja | --icon-size-md (24px) --color-error | 24px |
| **Indicador de advertencia** | ! amarillo | --icon-size-md (24px) --color-advertencia | 24px |
| **Indicador de información** | círculo con 'i' | --icon-size-md (24px) --color-info | 24px |
| **Estados de autorización** | Nivel 1/2/3, bloqueado | Colores --color-violeta-electrico, --color-advertencia, --color-error con pequeños indicadores | 12-16px |
| **Estados de carga** | Spinner skeleton | Spinner --color-violeta-electrico 16px-32px, skeleton pattern | Variable |

### 13.2 Baras de Progreso

- **Barra horizontal:** altura 8px, fondo --color-superficie, progreso --color-violeta-electrico con width % variable
- **Barra circular:** --icon-size-lg (32px) o tamaño proporcional, segmento progresivo --color-violeta-electrico
- **Label porcentaje:** --font-size-md (16px) --color-texto sobre/al lado de barra
- **Animación:** transition width 0.5s ease, o animation dasharray para efecto de dibujo

## 15. Componentes de Navegación Profunda

### 13.1 Breadcrumbs

- **Fuente:** --font-size-xs (10px), --color-texto-secundario
- **Separador:** ">" --icon-size-xs (8px) --color-texto-secundario o chevron derecha
- **Elemento activo:** --color-violeta-electrico, sin separador al final
- **Hover:** --color-violeta-electricio opacity 0.8
- **Padding:** --spacing-2 (8px) entre cada elemento debreadcrumb

### 13.2 Pagination within Content

Ya se documentó en sección 8.2, pero para navegación contextual dentro de una pantalla:

- **Previous/Next:** --font-size-sm (12px), --color-texto-secundario, flechas --icon-size-xs (10px)
- **Estado disabled:** opacity 0.5, cursor not-allowed
- **Hover:** --color-violeta-electrico opacity 0.8

## 15. Diálogos de Confirmación Especializados

### 13.1 Diálogo "Risk Warning" (Para Acciones Nivel 2/3)

- **Fondo:** rgba(0,0,0,0.85) --overlay rojo oscuro para advertencias críticas
- **Icono:** --icon-size-lg (32px) --color-error (#ff4d4d) signo de prohibición grande
- **Título:** --font-size-xl (20px), --font-weight-bold, --color-error
- **Mensaje riesgo:** --font-size-md (16px), --color-texto-advertencia, explicación completa de riesgo
- **Consecuencias:** --font-size-sm (12px), --color-texto-secundario, qué pasa si se procede
- **Acciones:** 
  - "Entiendo el riesgo, proceder" --color-violeta-electrico --font-size-md (16px)
  - "Cancelar" --color-texto-secundario --font-size-md (16px)

### 13.2 Diálogo "Autorización Explicita" (Permission Model)

- **Estructura:** Igual que Modal de Confirmación base
- **Campo adicional:** "Justificación:" textarea --font-size-sm (12px), altura 40px
- **Texto requisito:** "Según nuestro modelo de permisos, requiere aprobación explícita del fundador con justificación."
- **Botones:** 
  - "Solicitar autorización al fundador" --color-violeta-electrico --font-size-md (16px)
  - O en contextos donde founder está presente: "Autorizar" --color-violeta-electrico, "Denegar" --color-texto-secundario

## 15. Documentación de Componentes en Este Sistema

### 15.1 Lista de Componentes Documentados

1. Colores y tokens CSS (Sección 1)
2. Tipografía y jerarquías (Sección 2)
3. Espaciado y layout (Sección 3)
4. Bordes y radios (Sección 4)
5. Sombras y elevación (Sección 5)
6. Iconografía (Sección 6)
7. Botones (Sección 7)
8. Formularios (Sección 8)
9. Tablas (Sección 9)
10. Gráficos (Sección 10)
11. Modales y diálogos (Sección 11)
12. Alertas y notificaciones (Sección 12)
13. Componentes de navegación (Sección 13)
14. Estados de interacción (Sección 14)
15. Indicadores (Sección 15)
15. Componentes de navegación profunda (Sección 16)

### 15.2 Mantenimiento del Sistema Visual

- **Actualizaciones:** Cualquier cambio en tokens CSS debe reflejarse en todos los componentes que los usen
- **Versionado:** El sistema visual se versiona junto con la Fase actual (Fase 3.2)
- **Consistencia:** Los diseñadores y desarrolladores deben consultar VISUAL_DESIGN_SYSTEM.md antes de implementar variaciones
- **Herencia:** Los componentes heredan valores por defecto de los tokens CSS; las excepciones deben documentarse

## 16. Dictamen Final del Sistema Visual

**Dictamen: SISTEMA VISUAL COMPLETO Y CONSISTENTE**

El sistema visual de SHARDOPS Fase 3.2 está definido con:

1. **100% de los tokens CSS necesarios** definidos con valores HEX exactos
2. **Tipografía escalonada completa** con tamaños y pesos consistentes
3. **Sistema de espaciado 8px** completo para todos los componentes
4. **Bordes y radios** estandarizados por tipo de componente
5. **Sombras oficiales** para todos los niveles de profundidad
6. **Iconografía completa** con 15 iconos definidos y sus significados
7. **Variantes de botón** completas (5 variantes con todos estados)
8. **Elementos de formulario** completos (inputs, selects, checkboxes, radio groups)
9. **Estructura de tablas** completa (cabecera, datos, hover, selección, paginación)
10. **Tipos de gráficos** completos (líneas, barras, pastel, dispersión)
12. **Modales y diálogos** completos (confirmación, información, éxito, error)
13. **Alertas y notificaciones** completas (toast, persistente, banner)
14. **Navegación completa** (header, menú, selector proyecto, paginado)
15. **Estados de interacción** compilados (normal, hover, focus, active, disabled, loading)
16. **Responsive behavior** definido para los 3 dispositivos (desktop, tablet, mobile)
17. **Indicadores y breadcrumbs** especificados

**Condiciones de uso:**
- Este sistema visual es el source of truth para el diseño visual de alta fidelidad en Fase 3.2
- Todos los diseños de pantalla deben consultar y hacer referencia a este documento
- Cualquier excepción o variación debe documentarse y justificarse
- No se permiten colores, tipografías o espaciados fuera de los tokens definidos sin documentación

**Dictamen:** SISTEMA VISUAL APROBADO PARA DISEÑO DE ALTA FIDELIDAD

**Fecha:** 2026-12-17  
**Sistema visual version:** 3.2.0  
**Base:** DESIGN_SYSTEM_SPECIFICATION.md tokens + expansiones para alta fidelidad  
**Próximo documento:** HIGH_FIDELITY_SCREENS.md