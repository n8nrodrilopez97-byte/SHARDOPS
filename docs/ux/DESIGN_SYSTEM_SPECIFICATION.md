# SHARDOPS — Design System Specification

## Objetivo
Definir los fundamentos visuales y componentes conceptuales de la interfaz de SHARDOPS. Este sistema de diseño asegura consistencia en todos los módulos del MVP y refleja la identidad visual aprobada: estética futurista tecnológica con fondos oscuros, violeta eléctrico como identidad principal y cian/azul luminoso como acentos.

---

## 1. Colores y Tokens CSS

### 1.1 Paleta de Colores Principales
```css
:root {
  /* Fondos */
  --color-fondo: #0a0a0f;       /* Negro profundo - fondo principal */
  --color-grafito: #1a1a2e;     /* Grafito - fondos secundarios */
  --color-superficie: #16213e;  /* Azul noche suave - cartas/paneles */
  --color-superficie-hover: #1e2d4b; /* Hover surfaces */
  
  /* Identidad - Violeta */
  --color-violeta: #9b59b6;     /* Violeta principal - acciones primarias */
  --color-violeta-electrico: #a259ff; /* Violeta eléctrico - acentos */
  --color-violeta-oscuro: #6f42c1; /* Violeta oscuro - estados activos */
  
  /* Acentos - Cian y Azul */
  --color-cian: #00d4ff;        /* Cian - enlaces, highlights */
  --color-azul-luminoso: #4ecdc4; /* Azul luminoso - información/éxito */
  
  /* Texto */
  --color-texto: #e0e7ff;       /* Texto principal - alto contraste */
  --color-texto-secundario: #a5b1cd; /* Texto secundario/deshabilitado */
  --color-texto-comentario: #6b7a9b; /* Comentarios/auxiliar */
  
  /* Estados */
  --color-éxito: #47d147;       /* Verde - acciones exitosas */
  --color-advertencia: #ffd60a; /* Amarillo - advertencias */
  --color-error: #ff4d4d;       /* Rojo - errores/críticos */
  --color-info: #4ecdc4;        /* Azul información */
  
  /* Superficies de estado */
  --color-borde-normal: #3d4a6b; /* Borde normal de campos */
  --color-borde-foco: #9b59b6;  /* Borde focus/active */
  --color-borde-error: #ff4d4d; /* Borde error fields */
}
```

### 1.2 Tipografía
```css
/* Familia de fuentes */
--font-family: "Inter", "Roboto", sans-serif;

/* Tamaños escalados (sistema 8px vertical, pero tipografía escalonada) */
--font-size-xxs: 10px;
--font-size-xs: 12px;
--font-size-sm: 14px;
--font-size-md: 16px;           /* Cuerpo base */
--font-size-lg: 18px;
--font-size-xl: 20px;
--font-size-xxl: 24px;
--font-size-xxxl: 32px;
--font-size-xxxxl: 40px;

/* Pesos de fuente */
--font-weight-normal: 400;
--font-weight-medium: 500;
--font-weight-bold: 700;

/* Altura de línea */
--line-height-tight: 1.2;
--line-height-normal: 1.5;
--line-height-relaxed: 1.75;
```

### 1.3 Espaciado (Sistema 8px)
```css
--spacing-0: 0;
--spacing-1: 4px;
--spacing-2: 8px;
--spacing-3: 12px;
--spacing-4: 16px;      /* Espacio base entre componentes */
--spacing-5: 20px;
--spacing-6: 24px;
--spacing-7: 32px;
--spacing-8: 40px;
--spacing-9: 48px;
--spacing-10: 64px;
```

### 1.4 Bordes y Radios
```css
--radius-none: 0;
--radius-sm: 4px;
--radius-md: 8px;       /* Radio estándar para componentes */
--radius-lg: 12px;      /* Radio para tarjetas/modales */
--radius-full: 9999px;  /* Para avatares/círculos */
```

### 1.5 Sombras y Elevación
```css
--sombra-superficie: 0 2px 8px rgba(0,0,0,0.3);
--sombra-superficie-lg: 0 4px 12px rgba(0,0,0,0.4);
--sombra-acción: 0 2px 4px rgba(0,0,0,0.2);
--sombra-focus: 0 0 0 3px rgba(155, 89, 198, 0.4);
```

---

## 2. Tipografía y Tipografía

### 2.1 Familia y Tamaños
- **Fuente principal:** Inter, sistema sans-serif fallback
- **Tamaños aplicados:**
  - Texto auxiliar: 12px (--font-size-xxs)
  - Texto cuerpo: 16px (--font-size-md) - líneas 1.5
  - Títulos grandes: 32px (--font-size-xxxl) para headers principales
  - Títulos de sección: 24px (--font-size-xxl)

### 2.2 Jerarquía Visual
- **H1:** 32px, --font-weight-bold, --color-violeta-electrico
- **H2:** 24px, --font-weight-bold, --color-violeta
- **H3:** 18px, --font-weight-semibold, --color-texto
- **Cuerpo:** 16px, --font-weight-normal, --color-texto
- **Texto chiquito:** 12px, --font-weight-normal, --color-texto-secundario

### 2.3 Aplicación en Componentes
- **Tarjetas:** Título 18px--font-weight-semibold, contenido 16px
- **Botones:** Texto 14px--font-weight-medium, altura 32px mínima
- **Tablas:** Header 14px--font-weight-bold, celdas 16px
- **Formularios:** Labels 14px, inputs 16px

---

## 3. Componentes Visuales

### 3.1 Colores de Estados
Estados consistentes en todos los módulos:

| Estado | Color Principal | Uso |
|--------|----------------|-----|
| **Normal** | --color-texto (#e0e7ff) | Texto por defecto |
| **Hover** | --color-superficie-hover (#1e2d4b) | Sobre elementos interactivos |
| **Focus** | --color-borde-foco (#9b59b6) + shadow | En foco de teclado/campo |
| **Éxito** | --color-éxito (#47d147) | Confirmaciones, datos correctos |
| **Advertencia** | --color-advertencia (#ffd60a) | Advertencias, precaución |
| **Error** | --color-error (#ff4d4d) | Errores, prohibiciones |
| **Info** | --color-info (#4ecdc4) | Información adicional, hints |

### 3.2 Iconografía
- **Conjunto:** SHARDOPS Icons (propio, línea única)
- **Estilo:** Relleno para fondos oscuros, 2px de trazo si fuera necesario en fondos claros (aunque SHARDOPS es oscuro siempre)
- **Tamaños:** 16px (inline), 20px (alongside text), 24px (botones/acciones), 32px (headers/sections)
- **Nombres de iconos:**
  - `icon-configuracion` - ajustes
  - `icon-jugador` - jugador/estadísticas
  - `icon-servidor` - servidor
  - `icon-dinero` - finanzas
  - `icon-alerta` - advertencia
  - `icon-exito` - éxito
  - `icon-error` - error/prohibido
  - `icon-copiar` - copiar
  - `icon-borrar` - eliminar/borrar
  - `icon-busqueda` - búsqueda
  - `icon-fecha` - fecha/calendario
  - `icon-flecha` - navegación/transición
  - `icon-descargar` - descargar
  - `icon-publicar` - publicar/guardar

### 3.3 Tipografía en Componentes Específicos

#### Botones
- Altura: 32px mínimo
- Radio de borde: 4px
- Transición: background-color 0.2s, color 0.2s, box-shadow 0.2s
- Estados: normal, hover, focus, active, disabled
- Tipografía: --font-size-md (16px), --font-weight-medium

#### Tarjetas
- Radio de borde: 8px (--radius-md)
- Sombra: 0 2px 4px rgba(0,0,0,0.2)
- Padding: 16px (--spacing-4)
- Título: 18px--font-weight-semibold, --color-violeta
- Cuerpo: 16px--font-weight-normal, --color-texto

#### Formularios
- Labels: 14px--font-weight-normal, --color-texto-secundario
- Inputs: 16px--font-size-md, borde 1px--color-borde-normal, focus 1px--color-borde-foco
- Textareas: Mínimo 100px altura, resize vertical
- Errores: Texto 12px--font-size-xxs, --color-error, debajo del campo

#### Tablas
- Header: 14px--font-weight-bold, --color-texto-secundario
- Celdas de datos: 16px--font-size-md, --color-texto
- Filas alternadas: --color-superficie (#16213e) y transparente
- Hover fila: --color-superficie-hover (#1e2d4b)
- Selección fila: --color-violeta con opacity 0.15

#### Gráficos
- Paleta propia SHARDOPS sobre fondos oscuros:
  - Primario: --color-violeta-electrico (#a259ff)
  - Secundario: --color-cian (#00d4ff)
  - Terciario: --color-azul-luminoso (#4ecdc4)
- Series: Siempre con leyenda y fuente/fecha

### 3.4 Modales y Paneles Laterales
- **Fondo modal:** rgba(0,0,0,0.7) sobre el contenido
- **Radio modal:** 12px (--radius-lg)
- **Padding modal:** 24px (--spacing-6)
- **Ancho máximo:** 90% ancho viewport, máximo 800px
- **Animación apertura:** 225ms ease-out
- **Animación cierre:** 180ms ease-in
- **Cerrar (X):** 24px, --color-texto-secundario, hover --color-violeta

#### Paneles Laterales
- **Ancho lateral:** 280px (fijo) o colapsable a 48px (solo ícono)
- **Altura máxima:** 80vh con scroll interno
- **Sombra:** 0 4px 12px rgba(0,0,0,0.4)
- **Transición apertura/cerrado:** 250ms cubic-bezier

---

## 4. Componentes y Patrones

### 4.1 Estados de Componente
Cada componente debe definir estos estados:
1. **Normal** - Estado por defecto, interaccional
2. **Hover** - Cuando el puntero está sobre el elemento
3. **Focus** - Cuando tiene focus de teclado o mouse
4. **Disabled** - Estado no interactuable,opacity 0.5, cursor not-allowed
5. **Error** - Estado de error visible con borde/color --color-error
6. **Loading** - Spinner o skeleton dentro del componente

### 4.3 Patrones Comunes

#### Tarjeta con Acciones
```
[Tarjeta con sombra --radius-md --sombra-superficie]
  [Encabezado]
    [Icono icon-configuracion 16px] [Título 18px--font-weight-semibold]
    [Subtítulo 14px--color-texto-secundario]
  [Contenido 16px--color-texto]
  [Pie de tarjeta con acciones]
    [Botón secundario 32px--color-violeta] [Botón peligro 32px--color-error]
```

#### Tabla con Acciones
```
[Tabla]
  [Cabecera 14px--color-texto-secundario]
    [Fila 16px--color-texto]
      [Celdaacción] Botón secundario 32px o enlaces de texto
  [Pie de tabla]
    [Paginado 10/25/50 registros]
```

#### Formulario de 2 columnas
```
[Grupo campo izq 100% ancho]
  [Label 14px] [Input 100% 16px]
  [Label 14px] [Textarea 100% 16px]
[Grupo campo der 100% ancho]
  [Label 14px] [Select 100% 16px]
  [Label 14px] [Radio group 100%]
[Pie acción] [Botón primario 32px] [Botón secundario 32px--contorno]
```

### 4.4 Modales
```
[Fondo rgba(0,0,0,0.7) overlay]
[Modal --radius-lg --padding 24px]
  [Header]
    [Título 24px--font-weight-bold--color-violeta]
    [Close X 24px--color-texto-secundario hover--color-violeta-electrico]
  [Cuerpo 16px--color-texto]
    [Contenido...]
  [Footer]
    [Botón secundario 32px--color-violeta] [Botón primario 32px--color-violeta-electrico]
```