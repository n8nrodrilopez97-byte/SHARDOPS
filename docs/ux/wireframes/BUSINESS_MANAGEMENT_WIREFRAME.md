# SHARDOPS — Wireframe Funcional: Business Management y Finanzas

## 1. Objetivo Gestionar la sostenibilidad económica del proyecto.
- **Usuario:** Que gestiona el presupuesto y la salud financiera del proyecto
- **Cuándo:** Al planificar gastos, revisar proyecciones, tomar decisiones de inversión

## 2. Estructura General

```
+===================================================================+
|  SHARDOPS HEADER                                                    |
|  [Selector Proyecto] [Notificaciones] [Copilot /]                 |
+-------------------------------------------------------------------+
|  [1] PRESUPUESTO INICIAL VS. GASTO ACTUAL                           |
|  +-----------------------------------------------------------+ |
|  |  Presupuesto inicial:    $5,000                                   | |
|  |  Gastos actuales:        $3,200                                 | |
|  |  Restante:               $1,800 (36% )                           | |
|  |  Indicador visual:  🟢 Saludable                              | |
|  +-----------------------------------------------------------+ |
|  [Actualizar presupuesto]                                               |
+-------------------------------------------------------------------+
|  [2] COSTOS FIJOS Y VARIABLES DESGLOSE                               |
|  +----------------------------------------------------------------+ |
|  |  Tipo            | Descripción               | Mensual | |
|  |  Fijo            | Alquiler servidor          | $500    | |
|  |  Fijo            | Herramientas de seguridad  | $100    | |
|  |  Variable        | Pago jugadores             | $200    | |
|  |  Variable        | Publicidad                | $150    | |
|  |  Fijo            | Mantenimiento mensual      | $300    | |
|  +----------------------------------------------------------------+ |
|  [Ver totales por tipo]                                                 |
+-------------------------------------------------------------------+
|  [3] INGRESOS Y EGRESOS MENSUALES                                    |
|  +----------------------------------------------------------------+ |
|  |  Mes           | Ingresos | Egresos | Resultado | |
|  |  Dic 2026      | $1,200   | $800    | $400      | |
|  |  Nov 2026      | $1,000   | $700    | $300      | |
|  |  Oct 2026      | $800     | $650    | $150      | |
|  +----------------------------------------------------------------+ |
|  [Grafico tendencia 3 meses]                                             |
+-------------------------------------------------------------------+
|  [4] PROYECCIONES CON ESCENARIOS                                      |
|  +----------------------------------------------------------------+ |
|  |  Escenario       | Ingresos | Costos   | Rentabilidad | |
|  |  Optimista       | $2,500   | $1,200   | $1,300     | |
|  |  Realista        | $1,800   | $1,500   | $300       | |
|  |  Pesimista       | $1,200   | $1,800   | -$600      | |
|  +----------------------------------------------------------------+ |
|  [Ver detalles de escenario]                                               |
+-------------------------------------------------------------------+
|  [5] PUNTO DE EQUILIBRIO Y HORIZONTE AGOTAMIENTO                     |
|  +-----------------------------------------------------------+-------+ |
|  |  Punto equilibrio: $1,500/mes ingresos                       | Faltan: | |
|  |  Horizonte: 2.5 meses al ritmo actual                        | 3 meses | |
|  |  Si aumenta un 10% ingresos: alcanza equilibrio en 1.8 mes      | 1.8 mes | |
|  +-----------------------------------------------------------+-------+ |
+===================================================================+
```

## 3. Distribución de Secciones y Elementos

### 3.1 Header (Siempre visible)
- **Selector Proyecto:** Nombre del proyecto actual, badge con etapa
- **Notificaciones:** Ícono de badge con contador
- **Copilot:** Acceso comando `/`

### 3.2 Presupuesto Inicial vs. Gasto Actual (Sección principal)
- **Presupuesto inicial:** Cantidad grande y destacada ($5,000 ejemplo)
- **Gastos actuales:** Cantidad destacada ($3,200 ejemplo)
- **Restante:** Cantidad calculada + porcentaje en paréntesis ($1,800, 36%)
- **Indicador visual:** Color según salud financiera:
  - 🟢 Verde: restante > 50% del inicial
  - 🟡 Ámbar: restante 20-50% del inicial
  - 🔴 Rojo: restante < 20% del inicial

### 3.3 Costos Fijos y Variables Desglose
- **Tabla de costos** con columnas: Tipo, Descripción, Mensual
- **Tipos definidos:** Fijo y Variable (con íconos diferenciados visualmente)
- **Fijos:** Alquiler servidor, herramientas, mantenimiento (siempre presentes)
- **Variables:** Pago jugadores, publicidad, eventos esporádicos (pueden variar)
- **Total inferior** opcional o resaltado

### 3.4 Ingresos y Egresos Mensuales
- **Tabla de 3-6 meses** históricos con columnas: Mes, Ingresos, Egresos, Resultado (diferencia)
- **Fila de totales** al final o media móvil
- **Gráfico tendencia:** Gráfico de líneas simple de 3 meses mostrando ingreso y egresos evolución

### 3.4 Proyecciones con Escenarios
- **3 escenarios** optimista, realista, pesimista
- Cada escenario tiene: Ingresos, Costos, Rentabilidad (ingresos - costos)
- **Indicadores visuales:** Tal vez colores verde (optimista), amarillo (realista), rojo (pesimista)
- **Botón "Ver detalles de escenario":** Abre desglose más granular por rubro

### 3.5 Punto de Equilibrio y Horizonte Agotamiento
- **Punto equilibrio:** Cantidad de ingresos mensuales necesarios para igualar costos ($1,500/mes ejemplo)
- **Horizonte actual:** Meses que durará el restante con el ritmo actual (2.5 meses ejemplo)
- **Conditional "Si aumenta X% ingresos":** Ej. "Si aumenta un 10% ingresos: alcanza equilibrio en 1.8 mes"
- **Visualización:** Barra o medición progresiva hacia el equilibrio

## 4. Jerarquía Visual y Prioridades

1. **Nivel 1 (máximo énfasis):** Presupuesto inicial vs. gasto actual (tarjeta superior, datos más grandes)
2. **Nivel 2 (énfasis alto):** Costos desglose y ingresos/evolución (segundas áreas)
3. **Nivel 3 (énfasis medio):** Proyecciones con escenarios (tercer área)
4. **Nivel 4 (mínimo énfasis):** Punto equilibrio y horizonte (cuarta área, suele estar en pie de página o sección resaltada)

**Relación de tamaño:**
- Presupuesto inicial: 24px--font-weight-bold--color-violeta
- Cantidad actual/gastos: 18px
- Resultado mensual: 14px--color-éxito (positivo)/--color-error (negativo)
- Indicador salud: 16px--color-éxito/--color-advertencia/--color-error
- Punto equilibrio: 14px

## 5. Información que Debe Mostrarse

### Siempre visible:
- Presupuesto inicial (cantidad total)
- Gastos actuales (cantidad total)
- Restante + porcentaje
- Indicador de salud financiera (color + texto corto)

### Detalle de cada sección:
- **Costos:** Tipo (fijo/variable), descripción, cantidad mensual
- **Ingresos/Egresos:** Por mes (últimos 3-6 meses), con resultados (positivo/negativo)
- **Proyecciones:** 3 escenarios (optimista/realista/pesimista) con ingresos/costos/rentabilidad
- **Punto equilibrio:** Cantidad mensual necesaria + horizonte temporal actual + escenarios "si"

### Indicadores visuales adicionales:
- Tendencia de ingresos/egresos últimos meses (flechas ▲/▼)
- Alertas si el restante cae umbrales (< 50%, < 20%)
- Toast si se actualizan datos financieros

## 6. Acciones Disponibles

| Acción | Descripción | Destino |
|--------|-------------|---------|
| Actualizar presupuesto | Abre formulario para modificar presupuesto inicial o gastos | Formulario de actualización |
| Actualizar gastos/ingresos | Modificar los valores mensuales reales | Actualiza tablas y proyecciones |
| Cambiar escenario | Alternar entre optimista/realista/pesimista | Actualiza proyecciones mostradas |
| Ver detalles escenario | Desglose por rubro del escenario seleccionado | Modal o panel lateral |
| Exportar reporte financiero | Generar PDF o CSV con todos los datos | Descargar/share |
| Actualizar presupuesto a $X | Copilot valida y actualiza, muestra confirmación | Actualización inmediata |

## 7. Navegación de Entrada y Salida

### Entrada a Business Management y Finanzas:
- Desde Dashboard (tarjeta "Finanzas" + indicador salud)
- Desde Copilot (consulta "Actualizar presupuesto a $X" o "¿Estoy cerca del punto de equilibrio?")
- Desde Planificación y Tareas (presupuesto necesario para nuevas tareas/proyectos)
- Del módulo Memoria y Decisiones (decisiones financieras pasadas referenciadas)

### Salida de Business Management y Finanzas:
- A Dashboard (botón "Volver" + actualizar indicadores de salud)
- A Planificación y Tareas (presupuesto necesario para nuevas decisiones)
- A Memoria y Decisiones (decisiones financieras guardadas y referenciadas)
- A Configuración e Integraciones (ajustes que afectan costos/ingresos)

## 8. Comportamientos e Interacciones

### 8.1 Interacción con "Actualizar presupuesto a $X" (desde Copilot)
```
Usuario consulta: "Actualizar presupuesto a $7,000"
                        ↓
Copilot valida:
  - ¿Es un aumento respecto al actual ($5,000)? Sí, +40%
  - ¿Está el usuario autorizado para presupuestos Nivel 2/3? (ver Permission Model)
                        ↓
Si autorizado:
  - Formulario modal: "Actualizar presupuesto a $7,000"
  - Justificación opcional: campo texto "Justificación: Nueva campaña de marketing"
  [Confirmar] [Cancelar]
                        ↓
Si confirma:
  - Presupuesto actualizado a $7,000
  - Toast: "Presupuesto actualizado a $7,000. Restante nuevo: $3,800 (42% saludable)."
  - Copilot registra: "Presupuesto actualizado: de $5,000 a $7,000 por Admin el 2026-12-17"
  - Si es Nivel 2/3: Toast adicional: "Autorización fundada registrada. Requiere justificación."
Si no autorizado:
  - Mensaje: "No tiene permisos para modificar el presupuesto. Solo puede ver datos."
  - Opción: "Solicitar autorización al fundador"
```

### 8.2 Interacción con "Cambiar escenario"
```
Usuario hace clic en: [Realista] (de las tres tarjetas de escenario)
                        ↓
La tarjeta "Realista" se destaca visualmente (fondoámbar, borde resaltado):
  - Las otras dos (Optimista/Pesimista) vuelven al estilo normal
  - Se muestra mensaje breve: "Escenario realista activado. Ingresos: $1,800, Costos: $1,500."
  - Toast: "Escenario de proyección cambiado a Realista."
  - Si hay tareas vinculadas al presupuesto: actualizan sus indicadores de presupuesto disponible
```

### 8.3 Interacción con "Exportar reporte financiero"
```
Usuario hace clic en: [Exportar reporte financiero]
                        ↓
Opciones de formato:
  - PDF (formato formal, incluye gráficos y análisis)
  - CSV (datos puros, para importar a Excel/Sheets)
  - Copiar al portapapeles (solo los datos de tabla visible)
                        ↓
Usuario selecciona: PDF
                        ↓
Genera y descarga archivo: "reporte-financiero-2026-12-17.pdf"
Toast: "Reporte financiero generado. PDF de 4 páginas descargado."
Copilot registra: "Reporte financiero exportado: PDF el 2026-12-17"
```

### 8.4 Interacción con "Actualizar presupuesto a $X" (desde el formulario)
```
Usuario abre formulario: "Actualizar presupuesto a $7,000"
                        ↓
Campos:
  - Nuevo presupuesto: $7,000 (campo numérico, solo lectura o con spinner)
  - Justificación: textarea opcional, 200 chars máximo
  [Confirmar actualización] [Cancelar]
                        ↓
Si confirma:
  - Validación: $7,000 > 0, es número válido
  - Actualización inmediata de todas las tablas, proyecciones, indicadores
  - Toast: "Presupuesto actualizado exitosamente de $5,000 a $7,000."
  - Indicador salud financiera se actualiza automáticamente (puede cambiar de 🟢 a 🟡 o 🔴 según nuevo % restante)
  - Copilot registra: "Presupuesto actualizado: de $5,000 a $7,000 por Admin el 2026-12-17, justificación: 'Nueva campaña de marketing'"
  - Toast opcional: "Recomendación: Revisar proyecciones con nuevo presupuesto."
```

### 8.5 Estados de Carga
- **Skeleton:** Filas de tabla mientras cargan datos financieros (2-4s)
- **Progress bar:** Para operaciones > 2s (actualizar presupuesto, generar reporte)

### 8.5 Estados Vacíos
- **Proyecto nuevo, sin datos financieros:**
  ```
  +===================================================================+
  |  SHARDOPS - Sin datos financieros                               |
  +-------------------------------------------------------------------+
  |  Aún no hay datos financieros. 'Registre su presupuesto inicial  |
  |  para comenzar a ver proyecciones.'                              |
  |                                                                 |
  |  [Registrar presupuesto inicial]                                |
  +===================================================================+
  ```
- **Después de registrar presupuesto:** Dashboard muestra versión inicial con $0 gastos, 100% restante, indicador 🟢 saludable

### 8.6 Estados de Error
- "No se pueden mostrar proyecciones sin datos de presupuesto. Registre su presupuesto inicial."
- "No se pudo actualizar el presupuesto. Verifique que los valores sean numéricos válidos."
- "No se pudo generar el reporte. Intente de nuevo más tarde."
- "No se pudo calcular el punto de equilibrio. Verifique que hay datos de costo e ingreso."

## 9. Comportamento Responsive

### 9.1 Desktop - Layout
- Header completo
- Presupuesto inicial vs. gasto: tarjeta ancho completa, indicador salud grande arriba
- Costos desglose: tabla ancho completa, 2-3 columnas (tipo, descripción, mensual)
- Ingresos/Egresos mensuales: tabla ancho completa, gráfico tendencia arriba o a un lado
- Proyecciones con escenarios: 3 tarjetas en línea horizontal (optimista/realista/pesimista)
- Punto equilibrio y horizonte: sección compacta, resaltada o en pie de página

### 9.2 Tablet - Adaptación
- Header compacto
- Presupuesto inicial vs. gasto: tarjeta ancho completa (columna única)
- Costos desglose: 1 fila por "pantalla", o 2 columnas (tipo a la izquierda, descripción/mensual a la derecha)
- Ingresos/Egresos: tabla 1 mes por vista, las 3-6 meses pero scroll
- Proyecciones: 1 escenario por vista, las 3 pero scroll
- Punto equilibrio: sección compacta, texto grande

### 9.3 Mobile - Experiencia funcional
- Header: menú hamburguesa + nombre proyecto + badge etapa
- Presupuesto inicial vs. gasto: tarjeta completa, indicador salud muy grande en_header o arriba
- Costos desglose: 1 costo por "pantalla", scroll vertical
  - Cada costo muestra: tipo ícono grande + descripción + mensual grande
- Ingresos/Egresos: 1 mes por vista, scroll vertical
  - Cada mes muestra: ingresos grande + egresos grande + resultado color grande
- Proyecciones: 1 escenario por vista, las 3 pero scroll vertical
  - Cada escenario muestra: título + ingresos + costos + rentabilidad grandes
- Punto equilibrio y horizonte: tarjeta completa arriba o sección destacada

### 9.4 Reorganización por Dispositivo
| Elemento | Desktop | Tablet | Mobile |
|----------|---------|--------|--------|
| Header | Completo | Compacto | Hamburguesa |
| Presupuesto inicial | Tarjeta ancho completa | Tarjeta completa (columna única) | Tarjeta completa (columna única, indicador grande) |
| Costos desglose | Tabla 2-3 columnas | 1 fila por pantalla | 1 costo por pantalla |
| Ingresos/Egresos | Tabla 3-6 meses + gráfico | 1 mes por vista | 1 mes por vista |
| Proyecciones | 3 tarjetas en línea | 1 escenario por vista | 1 escenario por vista |
| Punto equilibrio | Sección resaltada | Sección compacta | Tarjeta completa arriba |

## 10. Relación con el Copiloto SHARDOPS

### 10.1 Presencia Transversal
- **Acceso comando `/`:** Enfoca panel lateral Copilot manteniendo contexto finanzas
- **Sugerencias automáticas:** Al ver proyecciones, Copilot sugiere escenarios o acciones

### 10.2 Comportamiento en Business Management y Finanzas
- **Actualización asistida por Copilot:** "Actualizar presupuesto a $7,000" → Copilot valida permisos, muestra formulario y actualiza tras confirmación
- **Proyección sugerida:** Copilot recomienda escenario basándose en datos actuales + tendencia ("Dado el descenso de ingresos, te sugiero el escenario realista en lugar de optimista")
- **Análisis punto equilibrio:** Copilot calcula y muestra horizonte actual + escenarios "si" ("Si aumentas un 10% ingresos, alcanzas equilibrio 1.8 meses antes")
- **Confirmaciones sensibles:** Cambio de presupuesto requiere confirmación (modal), especialmente si es cambio significativo (>20%)

### 10.3 Preguntas Copilot-Inspiradas desde Business Management
- "¿Estoy cerca del punto de equilibrio?" → Finanzas muestra el horizonte actual + cálculo
- "Sugerir escenario de proyección" → Finanzas presenta los 3 escenarios con análisis de cuál es más coherente con tendencia actual
- "Actualizar presupuesto a $X" → Finanzas valida permisos y abre formulario de actualización
- "Exportar reporte financiero" → Finanzas genera y ofrece descarga del reporte
- "¿Por qué aumentaron mis costos?" → Finanzas analiza tabla de costos últimos meses y destaca cambios significativos

---
**Wireframe Version:** 3.1-BUSINESS_MANAGEMENT v1.0
**Fecha:** 2026-12-17
**Base:** UX_UI_ARCHITECTURE.md §5, SCREEN_INVENTORY.md #8, COPILOT_EXPERIENCE.md §6.8
**Observaciones relacionadas:** OBS-001 (placeholder autorización Nivel 2/3 en actualización presupuesto), OBS-004 (flujo confirmación actualización presupuesto), OBS-005 (nota ADR-004 validación restricciones financieras)