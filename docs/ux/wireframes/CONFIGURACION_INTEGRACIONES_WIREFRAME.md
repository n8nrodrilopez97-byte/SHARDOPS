# SHARDOPS — Wireframe Funcional: Configuración e Integraciones

## 1. Objetivo Ajustes técnicos y conexiones con herramientas externas.
- **Usuario:** Que necesita configurar el entorno técnico del servidor
- **Cuándo:** Al iniciar el servidor, añadir nuevas herramientas, modificar ajustes técnicos

## 2. Estructura General

```
+===================================================================+
|  SHARDOPS HEADER                                                    |
|  [Selector Proyecto] [Notificaciones] [Copilot /]                 |
+-------------------------------------------------------------------+
|  [1] CONFIGURACIÓN DEL SERVIDOR                                    |
|  +-----------------------------------------------------------+ |
|  |  Host: darkmetro-server-name                               | |
|  |  Puerto: 8081                                              | |
|  |  Versión: 1.0.9 (DarkMetro)                                | |
|  |  Build: 4732                                               | |
|  +-----------------------------------------------------------+ |
|  [Probar conexión] [Solicitar actualización]                     |
+-------------------------------------------------------------------+
|  [2] INTEGRACIONES EXTERNAS                                       |
|  +----------------------------------------------------------------+ |
|  |  Integración      | Estado        | Última conexión | |
|  |  Discord         | 🟢 Conectada   |  15 min ago     | |
|  |  Websocket       | 🔴 Desconectada|  Nunca          | |
|  |  Herramienta X   | 🟡 Configuración|  2 days ago     | |
|  +----------------------------------------------------------------+ |
|  [Probar conexión] [Gestionar permisos]                         |
+-------------------------------------------------------------------+
|  [3] PERMISOS Y ACCESOS                                          |
|  +-----------------------------------------------------------+ |
|  |  Rol              | Permisos        | Usuarios        | |
|  |  Admin            | Todo            | 1 (Fundador)    | |
|  |  Moderador        | Mensajes        | 3               | |
|  |  Jugador          | Jugar           | 12              | |
|  +-----------------------------------------------------------+ |
|  [Gestionar permisos]                                                  |
+-------------------------------------------------------------------+
|  [4] COPIAS DE SEGURIDAD Y RECUPERACIÓN                          |
|  +-----------------------------------------------------------+ |
|  |  Frecuencia:        Cada 24 horas                           | |
|  |  Última copia:      2026-12-16 02:00                        | |
|  |  Próxima programada: 2026-12-17 02:00                       | |
|  |  Estado: 🟢 Al día                                        | |
|  +-----------------------------------------------------------+ |
|  [Programar copia] [Restaurar copia]                             |
+-------------------------------------------------------------------+
|  [5] ACTUALIZACIONES Y MANTENIMIENTO                            |
|  +-----------------------------------------------------------+ |
|  |  Versión actual:    1.0.9                                   | |
|  |  Última actualización: 2026-11-20                           | |
|  |  Actual disponible: 1.0.10 (disponible hace 30 días)       | |
|  |  [Solicitar actualización a 1.0.10]                         | |
| +-----------------------------------------------------------+ |
+===================================================================+
```

## 3. Distribución de Secciones y Elementos

### 3.1 Header (Siempre visible)
- **Selector Proyecto:** Nombre del proyecto actual, badge con etapa
- **Notificaciones:** Ícono de badge con contador
- **Copilot:** Acceso comando `/`

### 3.2 Configuración del Servidor (Sección principal)
- **Campos clave del servidor:**
  - **Host:** Nombre o dirección del servidor (campo texto, prelleno con nombre actual)
  - **Puerto:** Número de puerto (campo numérico, validación de rango)
  - **Versión:** Versión actual del servidor (select con versiones comunes + "Otra versión" campo libre)
  - **Build:** Número de build (campo numérico)
- **Acciones adjunctas:**
  - **Probar conexión:** Botón que valida que el servidor es accesible con los datos actuales
  - **Solicitar actualización:** Botón que inicia el proceso de actualización a nueva versión

### 3.3 Integraciones Externas
- **Tabla de integraciones** conectadas al proyecto
- Cada fila muestra:
  - **Nombre de integración:** Discord, Websocket, Herramienta X, etc.
  - **Estado visual:** 🟢 Conectada, 🟡 Configuración incompleta, 🔴 Desconectada
  - **Última conexión:** Cuándo fue la última conexión exitosa (hace X minutos/días/never)
- **Acciones adjunctas por integración:**
  - **Probar conexión:** Valida el enlace actual
  - **Gestionar permisos:** Abre gestor de permisos para esa integración específica

### 3.4 Permisos y Accesos
- **Tabla de roles** con columnas: Rol, Permisos, Usuarios
- **Roles definidos en MVP:**
  - **Admin:** Todo permisos, 1 usuario (el fundador)
  - **Moderador:** Permisos de mensajes, 3 usuarios (moderadores del servidor)
  - **Jugador:** Permiso de jugar, 12+ usuarios (la base de jugadores)
- **Acción:** "Gestionar permisos" que abre gestor detallado de roles y permisos

### 3.5 Copias de Seguridad y Recuperación
- **Configuración de frecuencia:** Selector "Cada 24h", "Cada semana", "Cada mes", "Personalizado"
- **Última copia:** Fecha y hora de la última copia de seguridad realizada
- **Próxima programación:** Fecha y hora de la próxima copia automática programada
- **Estado visual:** 🟢 Al día, 🟡 Próxima en X días, 🔴 Faltante o nunca realizada
- **Acciones:**
  - **Programar copia:** Abre selector de frecuencia y horario
  - **Restaurar copia:** Abre modal para seleccionar qué copia restaurar y confirmar restauración

### 3.6 Actualizaciones y Mantenimiento
- **Versión actual:** Número de versión actual del servidor (1.0.9 ejemplo)
- **Última actualización:** Fecha cuándo se realizó la última actualización (2026-11-20 ejemplo)
- **Actual disponible:** Versión nueva disponible (1.0.10, disponible hace 30 días ejemplo)
- **Acción:** "Solicitar actualización a 1.0.10" que inicia el proceso de actualización

## 4. Jerarquía Visual y Prioridades

1. **Nivel 1 (máximo énfasis):** Configuración del servidor (tarjeta superior, campos más grandes)
2. **Nivel 2 (énfasis alto):** Integraciones externas (segunda área principal)
3. **Nivel 3 (énfasis medio):** Permisos y accesos (tercer área)
4. **Nivel 4 (mínimo énfasis):** Copias de seguridad y actualizaciones (cuarta y quinta áreas, suelen agruparse o estar en pie de página)

**Relación de tamaño:**
- Títulos de sección: 18px--font-weight-bold--color-violeta
- Valores de configuración (host, puerto, versión): 14px--color-texto
- Estados de integración: 12px con ícono de color (verde/ámbar/rojo)
- Roles y permisos: 12px por renglón
- Botones de acción: 12px

## 5. Información que Debe Mostrarse

### En configuración del servidor:
- **Host:** Nombre del servidor (texto editables)
- **Puerto:** Número (solo números, validación 1-65535)
- **Versión:** Selector con versiones comunes del tipo MU Online (1.0.1, 1.0.5, 1.0.9, etc.) + campo "Otra versión"
- **Build:** Número entero de build

### En integraciones externas:
- **Nombre:** Cómo se llama la integración (Discord, Websocket, etc.)
- **Estado visual:** Ícono de color + texto estado corto
- **Última conexión:** "Hace 15 min", "Hace 2 días", "Nunca" (texto breve)

### En permisos y accesos:
- **Rol:** Nombre del rol (Admin, Moderador, Jugador)
- **Permisos:** Lista o íconos de qué puede hacer cada rol (texto corto)
- **Usuarios:** Número de usuarios con ese rol (formato legible)

### En copias de seguridad:
- **Frecuencia:** Selector o display de la frecuencia actual
- **Última copia:** Fecha y hora exactas o "hace X"
- **Próxima programada:** Próxima fecha/hora programada + tiempo restante

### En actualizaciones:
- **Versión actual:** Número resaltado
- **Última actualización:** Hace cuándo
- **Actual disponible:** Versión + tiempo que lleva disponible ("30 días")

## 6. Acciones Disponibles

| Acción | Descripción | Destino |
|--------|-------------|---------|
| Probar conexión | Valida configuración servidor actual | Modal con resultado pass/fail + detalles |
| Solicitar actualización | Inicia proceso de actualización a nueva versión | Modal de confirmación + pasos |
| Gestionar permisos | Abre gestor detallado de roles y permisos | Nueva página o panel lateral |
| Programar copia | Selecciona frecuencia y horario de backup | Actualiza configuración de backup |
| Restaurar copia | Selecciona qué copia restaurar y confirma | Ejecuta restauración, toast de resultado |
| Solicitar actualización a X | Solicita actualización a versión específica | Inicia proceso de actualización, toast confirmación |

## 7. Navegación de Entrada y Salida

### Entrada a Configuración e Integraciones:
- Desde Dashboard (tarjeta "Configuración e integraciones")
- Desde Copilot (consulta "Configurar servidor para versión 1.0.9")
- Desde Planificación y Tareas (tareas que involucran configuraciones técnicas)
- Del módulo Memoria y Decisiones (configuraciones previas referenciadas)

### Salida de Configuración e Integraciones:
- A Dashboard (botón "Volver" + posible actualización de indicadores)
- A Planificación y Tareas (configuraciones que afectan tareas futuras)
- A Memoria y Decisiones (configuraciones pasadas guardadas y referenciadas)
- A Market Intelligence (configuraciones que se basan en hallazgos de mercado)

## 7. Comportamientos e Interacciones

### 8.1 Interacción con "Probar conexión" (servidor)
```
Usuario hace clic en: [Probar conexión]
                        ↓
Copilot valida configuración actual:
  - Verifica que host sea resoluble o accesible en red local
  - Verifica que puerto esté en rango válido (1-65535)
  - Verifica que versión/build sean números válidos
                        ↓
Resultado mostrado:
  - Éxito: "Conexión exitosa. Servidor accesible en host:darkmetro-server-name:puerto:8081"
  - Falla: "No se pudo conectar. Verifique que el host sea correcto y el servidor esté encendido."
  - Toast: "Validación de conexión completada." + detalles del error si falló
  - Copilot registra: "Validación de conexión: exitosa fallida el 2026-12-17"
```

### 8.2 Interacción con "Solicitar actualización a 1.0.10"
```
Usuario hace clic en: [Solicitar actualización a 1.0.10]
                        ↓
Modal de confirmación:
  "¿Estás seguro de solicitar la actualización a la versión 1.0.10?"
  "Esto puede reiniciar tu servicio. Tiempo estimado: 10-15 minutos."
  [ ] Quiero actualizar  [ ] Cancelar
                        ↓
Si confirma:
  - Toast: "Proceso de actualización iniciado. Reinicio programado en 10 minutos."
  - Copilot registra: "Solicitud de actualización iniciada: 1.0.9 → 1.0.10 por Admin el 2026-12-17"
  - Indicator en header: "Actualización programada: 10 min restante"
  - Si el usuario cancela: "Actualización cancelada. No se realizarán cambios."
```

### 8.3 Interacción con "Gestionar permisos"
```
Usuario hace clic en: [Gestionar permisos] (junto a la tabla de roles)
                        ↓
Abre panel lateral o modal con gestor de permisos:
  - Lista de roles: Admin, Moderador, Jugador (editable)
  - Cada rol tiene checkboxes de permisos: "Gestionar usuarios", "Moderar chat", "Acceder a configuración", etc.
  - Usuarios por rol: campo de número o selector de usuarios
  [Guardar permisos] [Cancelar]
                        ↓
Si guarda:
  - Toast: "Permisos actualizados exitosamente."
  - Copilot registra: "Permisos actualizados: roles modificados el 2026-12-17 por Admin"
  - Actualiza lista de roles en la sección Permisos y accesos
```

### 8.4 Interacción con "Programar copia"
```
Usuario hace clic en: [Programar copia]
                        ↓
Panel lateral se abre con:
  - Frecuencia: [Cada 24 horas] [Cada semana] [Cada mes] [Personalizado]
  - SiPersonalizado: campo para definir cronograma (ej. "Cada 1er y 15 del mes")
  - Horario: selector de hora (24h format, por defecto 02:00)
  - Próxima copia: muestra automáticamente basándose en frecuencia y horario
  [Guardar configuración] [Cancelar]
                        ↓
Si guarda:
  - Frecuencia y horario actualizados en la sección
  - Toast: "Copias de seguridad programadas. Próxima: 2026-12-18 02:00."
  - Copilot registra: "Configuración de backup actualizada: cada 24h a las 02:00 el 2026-12-17"
  - Indicador de estado se actualiza: 🟢 Al día / 🔴 Próxima en X días
```

### 8.5 Interacción con "Solicitar actualización a 1.0.10" (vista anterior, repetida por importancia)
Ya se describió arriba en la sección 7.2.

### 8.6 Estados de Carga
- **Skeleton:** Filas de tabla mientras cargan configuraciones (2-4s)
- **Progress bar:** Para operaciones > 2s (probar conexión, solicitar actualización)

### 8.5 Estados Vacíos
- **Proyecto nuevo, sin configuraciones:**
  ```
  +===================================================================+
  |  SHARDOPS - Bienvenido a configuración                          |
  +-------------------------------------------------------------------+
  |  Iniciar configuración del servidor.                             |
  |                                                                 |
  |  [Host: darkmetro-xxx] [Puerto: 8081] [Versión: 1.0.9]         |
  |  [Probar conexión] [Solicitar actualización]                     |
  +===================================================================+
  ```
- **Después de configurar:** Todos los campos y secciones se muestran con sus datos reales.

### 8.7 Estados de Error
- "No se pudieron guardar las configuraciones. Verifique los permisos."
- "No se pudo probar la conexión. Verifique la configuración de red y vuelva a intentar."
- "No se pudo programar la copia de seguridad. Verifique la configuración de frecuencia."
- "No se pudo solicitar la actualización. La versión disponible puede haber cambiado."

## 7. Comportamento Responsive

### 9.1 Desktop - Layout
- Header completo
- Configuración servidor: 2 columnas (izquierda: host/puerto, derecha: versión/build) o 1 columna vertical si ancho reducido
- Integraciones: tabla ancho completa, 3-4 integraciones visibles simultáneamente
- Permisos: tabla ancho completa, roles con permisos en renglones
- Copias seguridad: campos ancho completo, botones debajo
- Actualizaciones: banner o sección compacta ancho completa

### 9.2 Tablet - Adaptación
- Header compacto
- Configuración servidor: 1 columna vertical, campos grandes y táctiles (≥44px)
- Integraciones: 1 integración por "pantalla", scroll vertical
- Permisos: 1 rol por pantalla, roles con checkboxes táctiles grandes
- Copias seguridad: frecuencia selector grande, botones táctiles
- Actualizaciones: banner completa, información de versión grande

### 9.3 Mobile - Experiencia funcional
- Header: menú hamburguesa + nombre proyecto + badge etapa
- Configuración servidor: 1 campo por "pantalla", scroll vertical
  - Cada campo (host, puerto, versión, build) ocupa sección delimitada
- Integraciones: 1 integración por pantalla, scroll vertical
  - Cada integración muestra: nombre + estado ícono grande + última conexión texto grande
- Permisos: 1 rol por pantalla, checkboxes grandes (≥44px)
- Copias seguridad: 1 configuración por pantalla, frecuencia selector grande
- Actualizaciones: versión actual grande, botón "Solicitar actualización" fullwidth

### 9.4 Reorganización por Dispositivo
| Elemento | Desktop | Tablet | Mobile |
|----------|---------|--------|--------|
| Header | Completo | Compacto | Hamburguesa |
| Config servidor | 2 cols o 1 columna | 1 columna vertical | 1 campo por pantalla |
| Integraciones | Tabla completa | 1 por pantalla | 1 por pantalla |
| Permisos | Tabla roles+permisos | 1 rol por pantalla | 1 rol por pantalla |
| Copias seguridad | Campos + botones | Frecuencia + horario grandes | 1 configuración por pantalla |
| Actualizaciones | Banner + versión | Versión grande + botón | Versión grande + botón fullwidth |

## 8. Relación con el Copiloto SHARDOPS

### 10.1 Presencia Transversal
- **Acceso comando `/`:** Enfoca panel lateral Copilot manteniendo contexto configuración
- **Sugerencias automáticas:** Al ver configuración, Copilot sugiere valores basándose en la versión del servidor

### 10.2 Comportamiento en Configuración e Integraciones
- **Configuración asistida por Copilot:** "Configurar servidor para versión 1.0.9" → Copilot rellena los campos host, puerto y versión con valores estándar para 1.0.9 y sugiere "Probar conexión"
- **Verificación de integraciones:** Copilot comprueba estado de integraciones principales (Discord, Websocket) y muestra reporte: "2 de 3 integraciones conectadas. Websocket lleva 2 días sin conexión."
- **Actualización sugerida:** Copilot recomienda actualizar si la versión actual tiene más de 30 días sin actualización: "Sugiero actualizar a 1.0.10, disponible hace 30 días. Incluye parches de seguridad."
- **Confirmaciones sensibles:** Cualquier cambio de configuración que afecte al servidor requiere confirmación explícita (modal), especialmente "Solicitar actualización"

### 10.3 Preguntas Copilot-Inspiradas desde Configuración
- "¿Cuáles son mis integraciones activas?" → Configuración e Integraciones muestra lista con estados y últimas conexiones
- "Configurar servidor para versión 1.0.9" → Copilot rellena formulario y sugiere probar conexión
- "¿Cuándo debo hacer una copia de seguridad?" → Configuración muestra fecha de última copia + programación próxima + recomendación
- "Solicitar actualización a [versión]" → Copilot valida permisos y abre formulario de solicitud

---
**Wireframe Version:** 3.1-CONFIGURACION_INTEGRACIONES v1.0
**Fecha:** 2026-12-17
**Base:** UX_UI_ARCHITECTURE.md §5, SCREEN_INVENTORY.md #10, COPILOT_EXPERIENCE.md §7.0
**Observaciones relacionadas:** OBS-001 (placeholder confirmación actualización), OBS-004 (flujo confirmación nueva integración/backup), OBS-005 (nota ADR-004 validación restricciones técnicas en configuración)