# SHARDOPS — Modelo de Memoria del Copilot

## Objetivo
Diseñar un sistema de memoria estructurada que permita al SHARDOPS Copilot recordar decisiones importantes, información del proyecto y contexto entre sesiones, sin depender exclusivamente del historial de conversación.

## 1. Tipos de Información

El sistema debe diferenciar claramente los siguientes tipos:

### A. Información Declarada por el Administrador
- Datos que el fundador o administrador proporciona explícitamente.
- Estado: `declarado`.
- Ejemplos: nombre del servidor, versión elegida, objetivos auto-definidos, presupuestos autodeclarados.

### B. Información Documentada
- Datos respaldados por archivos, logs o evidencia técnica.
- Estado: `documentado`.
- Ejemplos: configuraciones de archivo, logs de error, capturas de pantalla, especificaciones técnicas.

### C. Información Detectada
- Datos que el Copilot identifica mediante análisis, reconocimiento de patrones o inspección del entorno.
- Estado: `detectado`.
- Ejemplos: detectar que un archivo de configuración está corrupto, identificar un proceso consumidor de recursos, notar una caída en la retención de jugadores.

### D. Información Corroborada
- Información detectada o declarada que ha sido verificada cruzadamente.
- Estado: `corroborado`.
- Ejemplos: confirmar que una versión de build es compatible, verificar que un puerto está abierto, cruzar datos de logs con métricas de rendimiento.

### E. Información Verificada
- Información que ha pasado pruebas o validaciones formales.
- Estado: `verificado`.
- Ejemplos: resultados de pruebas de carga, validación de versión de emulador, confirmación de compatibilidad con el proveedor.

### F. Información Contradictoria
- Datos que entran en conflicto entre sí (mismo proyecto, misma categoría).
- Estado: `en conflicto`.
- Ejemplos: dos configuraciones de DPAPI diferentes, afirmaciones de soporte contradictorias de dos proveedores, datos de ingreso de jugadores que no coinciden con las estadísticas reportadas.

### G. Información Desactualizada
- Datos que fueron verdaderos en un momento pero ya no lo son por la evolución del proyecto.
- Estado: `desactualizado`.
- Ejemplos: versión de emulador obsoleta, configuración de hace 6 meses, presupuesto que ya no refleja la realidad actual.

## 2. Estructura de un Registro de Memoria

Cada pieza relevante de información debe conservar los siguientes metadatos:

| Campo | Descripción | Ejemplo |
|---|---|---|
| `id` | Identificador único. | `mem-20240315-001` |
| `tipo` | Clasificación del información. | `declarado`, `documentado`, `detectado`, `corroborado`, `verificado`, `en conflicto`, `desactualizado` |
| `contenido` | El dato en sí. | `Versión: 1.0.9 (emulador DarkMetro)` |
| `fuente` | De dónde proviene. | `administrador`, `archivo config`, `logs del sistema`, `prueba de integración` |
| `fecha_registro` | Cuándo se registró por primera vez. | `2024-03-15T14:30:00` |
| `fecha_ultima_actualizacion` | Cuándo se actualizó por última vez. | `2024-03-20T09:15:00` |
| `nivel_confianza` | Grado de certeza. | `alto`, `medio`, `bajo` |
| `historial` | Cambios o actualizaciones posteriores. | `actualizado el 2024-03-20: versión corregida a 1.0.9-service` |
| `proyecto_asociado` | Identificador del proyecto. | `proj-MU1234` |
| `relacion_tareas` | Relación con tareas identificadas. | `tareas: [t-001, t-005]` |
| `relacion_decisiones` | Relación con decisiones tomadas. | `decisiones: [dec-20240312]` |
| `riesgo_asumido` | Nivel de riesgo que el fundador asume al tomar la decisión. | `bajo`, `medio`, `alto` o `crítico` |
| `relacion_incidencias` | Relación con incidencias reportadas. | `incidencias: [inc-20240318]` |

## 3. Estados de Conocimiento

El sistema debe etiquetar cada pieza de información con uno de los siguientes estados de conocimiento, los cuales guiarán cómo el Copilot la utiliza:

| Estado | Significado | Cómo usa el Copilot esta información |
|---|---|---|
| `declarado` | El administrador lo afirmó, pero no hay evidencia documentada. | Se menciona en conversación, pero se solicita confirmación antes de tomar decisiones críticas. |
| `documentado` | Está en un archivo o registro. | Se consulta antes de recomendar, pero se asume que el administrador lo mantiene. |
| `detectado` | El Copilot lo encontró mediante análisis. | Se usa como base para recomendaciones, con el matiz de "acorde a nuestro análisis". |
| `corroborado` | Ha sido verificado cruzadamente. | Se considera fiable para tomar decisiones, se puede mencionar con seguridad. |
| `verificado` | Pasa pruebas o validación formal. | Se trata como verdad establecida dentro del contexto del proyecto. |
| `en conflicto` | Existen datos contradictorios. | Se presenta la discrepancia al administrador y se solicita resolución. |
| `desactualizado` | Ya no es válido por la evolución del proyecto. | Se marca como obsoleta y se sugiere actualizar o retirar. |

## 4. Relaciones entre Registros

La memoria no debe ser una lista aislada. Cada registro debe poder relacionarse con:

- **Tareas:** `relacion_tareas` — qué tareas dependen de esta información o fueron crecidas a partir de ella.
- **Decisiones:** `relacion_decisiones` — qué decisiones tomaron en cuenta (o ignoraron) este dato.
- **Incidencias:** `relacion_incidencias` — qué problemas surgieron relacionados con esta información.
- **Otras piezas de memoria:** `referencias_cruzadas` — conexiones con información temática similar.

Ejemplo de relación:
```
registro_memoria {
  id: mem-20240315-001,
  tipo: documentado,
  contenido: "Versión 1.0.9 incompatible con WindAdmin v2",
  fuente: archivo config,
  nivel_confianza: alto,
  relacion_tareas: [t-003, t-007],
  relacion_decisiones: [dec-20240312],
}
```

## 5. Operaciones sobre la Memoria

### A. Creación / Registro
- Nuevo registro creado cuando el Copilot descubre o el administrador declara información relevante.
- Metadatos automáticos: `fecha_registro`, identificador `id`.
- El administrador puede agregar `fuente`, `nivel_confianza` y relaciones manualmente.

### B. Actualización
- Cuando nueva evidencia cambia el estado o contenido.
- `fecha_ultima_actualizacion` se actualiza automáticamente.
- El historial registra qué cambió y cuándo.
- **Regla:** No modificar silenciosamente información histórica. Toda modificación debe registrarse con motivo y versión.

### C. Consulta / Recuperación
- El Copilot puede recuperar información filtrando por:
  - `proyecto_asociado`
  - `tipo`
  - `nivel_confianza`
  - `estado_conocimiento`
  - `relacion_tareas` / `relacion_decisiones`
- Búsqueda de contenido dentro de `contenido`.

### D. Invalidez / Obsolescencia
- Un registro puede marcarse como `desactualizado` cuando:
  - La fecha de supera un umbral sin actualización.
  - El proyecto ha avanzado a una etapa donde ese dato ya no aplica.
  - Se detecta contradicción con información más reciente.
- El Copilot debe señalar información desactualizada cuando sea relevante y sugerir su actualización o retirada.

### E. Eliminación
- No se elimina información de forma permanente sin consentimiento del administrador.
- Se puede archivar (mover a estado `archivado` o `desactualizado` con motivación registrada).
- El historial de qué se eliminó y por qué se conserva en un registro de auditoría ligero.

## 6. Ejemplos de Uso en el Ciclo de Trabajo

### Escenario 1: Recuperación de Contexto
> **Administrador:** "Volvamos al proyecto después de un mes. ¿Qué decisión tomamos sobre la configuración de DPAPI?"
>
> **Copilot:** "Según la memoria del proyecto (mem-20240401-001, estado: corroborado, nivel_confianza: alto), el 1 de abril decidimos implementar la cuenta virtual `NT SERVICE\ShardOpsAgent` con DPAPI `CurrentUser`, quedando pendiente la validación en WP6. Esta decisión se relaciona con la tarea t-012 de configuración de identidad y la decisión dec-20240401."

### Escenario 2: Detección de Información Desactualizada>
>
> **Copilot:** "La información sobre el proveedor 'DarkMetro 1.0' que registramos en marzo está marcada como `desactualizado` desde el 15 de abril, cuando comenzamos a evaluar 'WindAdmin 2.1'. ¿Desea actualizar la referencia o continuar con la evaluación actual?"

### Escenario 3: Detección de Conflicto>
>
> **Copilot:** "Existe un conflicto en la memoria del proyecto: la memoria mem-20240315-001 declara la versión del emulador como 'DarkMetro 1.0.9', mientras que la memoria mem-20240405-001 (detectada mediante análisis de logs) indica '1.0.7'. Ambas tienen `nivel_confianza: alto`. ¿Desea resolver esta discrepancia antes de continuar con la tarea t-012?"

## 6. Consideraciones de Diseño

- **No almacenar secretos sensibles** (contraseñas, claves privadas) en la memoria del proyecto como dato de contenido. Solo referencias estructuradas y metadatos.
- **La memoria es privada por proyecto:** la información del proyecto A no debe filtrarse o mezclarse con la del proyecto B.
- **Persistencia:** la memoria debe sobrevivir entre sesiones de conversación y reinicios de la aplicación (mismo principio que el `PRD.md` y los documentos de revisión).
- **Actualización forzada:** cuando el proyecto llega a una nueva etapa (F1, F2, etc.), el Copilot debe señalar qué información de la memoria anterior es probable que sea `desactualizada` y ofrecer actualizarla.
- **Historial no manipulable:** el campo `historial` y las marcas de tiempo no deben ser modificables directamente por el usuario final sin generar un registro de auditoría.

## 7. Entregables (Fase 2)

Este documento forma parte de la especificación de la Fase 2. Los archivos relacionados que se deben crear o actualizar en el repositorio:
- `COPILOT_SPECIFICATION.md` (este documento principal)
- `COPILOT_MEMORY_MODEL.md` (este archivo)
- `COPILOT_PERMISSION_MODEL.md` (por crear)
- `COPILOT_USE_CASES.md` (por crear)
- `COPILOT_INTEGRATION_MAP.md` (por crear)

El presente modelo de memoria está diseñado para ser funcional en el MVP sin requerir implementación técnica compleja inicialmente; puede empezar como una estructura de datos en memoria y persistirse en archivos de proyecto (`.json` o dentro de la estructura de `Document Library`) en iteraciones posteriores.