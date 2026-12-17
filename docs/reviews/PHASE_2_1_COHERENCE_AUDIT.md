# SHARDOPS — FASE 2.1: Auditoría de Coherencia Documental

## Objetivo
Auditar la coherencia entre el PRD, los documentos del Copilot y las decisiones arquitectónicas previamente registradas. Fase exclusivamente de auditoría: no implementar código, no modificar funcionalidades y no cambiar decisiones unilateralmente.

---

## 1. Resumen Ejecutivo

La auditoría de coherencia Fase 2.1 ha revisado 9 documentos principales (PRD, 5 documentos del Copilot de Fase 2, 3 ADR de documentación previa y documentos de cierre de Fase 0.2). Los hallazgos principales son:

**Coherencia general: ALTA** - Los documentos del Copilot Fase 2 mantienen una consistencia interna fuerte con el PRD y entre sí. La identidad, autonomía del fundador, sistema de permisos y ciclo de trabajo están bien definidos y alineados.

**Hallazgos críticos:**
1. **Permisos Críticos y Autoridad del Fundador** - Se detectó que el modelo de permisos Nivel 3 (Riesgo Crítico) describe operaciones que, si el fundador activara el modo emergente sin salvaguardias estructurales, podrían ejecutarse sin las protecciones completas de seguridad registradas. No hay una bloqueo técnico automático, pero sí una dependencia del flujo de autorización humano.

2. **Incompatibilidad de Memoria vs. Conducta** - El modelo de memoria diferencia correctamente `declarado` vs `verificado`, pero el caso de uso #7 (decisión contraria a recomendación del Copilot) no establece un mecanismo automático para registrar el *riesgo asumido* por el fundador más allá del registro manual. Se recomienda añadir un campo `riesgo_asesumido` al registro de decisión.

3. **Alcance del MVP - Elementos en frontera** - Se identificaron 3 funcionalidades que están en el límite del alcance definido: el modo emergente Nivel 3 (puede convertirse en ejecución desprotegida si el fundador lo autoriza sin revisión), la recuperación de documentación cargada (los archivos son fuentes de información pero el sistema no impide completamente su interpretación como instrucciones en perímetros de riesgo medio), y la integración de Market Intelligence (puede alimentar recomendaciones financieras sin cruce completo con Business Management en escenarios de riesgo).

**Compatibilidad con ADR:** TOTAL - Todos los diseños del Copilot son compatibles con los ADR-001, ADR-003 y ADR-004. No hay contradicciones con .NET 10 LTS, almacenamiento WAL, identidad de servicio o DPAPI. Las restricciones operativas del agente (solo lectura, directorios propios, sin código/infraestructura) están respetadas en todos los documentos.

**Dictamen: APROBADO CON OBSERVACIONES** - El conjunto documental es coherente y consistente, con **5 correcciones solicitadas** (no bloqueantes) y **3 observaciones críticas** que deben abordarse antes de considerar la Fase 2 lista para ejecución. Las observaciones no son bloqueantes para la definición del producto, pero requieren ajustes en el modelo de memoria, los flujos de autorización y los límites de recomendaciones financieras.

Las observaciones se distinguen en los siguientes tipos:
- **Correcciones solicitadas (no bloqueantes):** Recomendaciones de mejora que no impiden el avance pero que deben implementarse en iteraciones subsiguientes.
- **Observaciones críticas:** Hallazgos de seguridad y coherencia que requieren ajustes documentales antes de la ejecución.
- **Decisiones de producto:** Aprobaciones necesarias antes de proceder a correcciones (5 decisiones pendientes en la Sección 8 del dictamen).
- **Recomendaciones no aprobadas:** Hallazgos que fueron analizados pero no siguen como requisito inmediato.

---

## 2. Documentos Examinados

Los siguientes documentos fueron revisados en profundidad:

1. **PRD.md** - Product Requirements Document versión 1.0 (visión del producto, problema, público objetivo, modelo de producto, gerente inteligente, lifecycle, exigencia adaptativa, componentes del MVP, límites, criterios de aceptación, visión futura).

2. **COPILOT_SPECIFICATION.md** - Especificación de la Fase 2 del Copilot (identidad, responsabilidades, 6 modos de funcionamiento, memoria e inteligencia, iniciativa y supervisión, ciclo de trabajo operativo, permisos y seguridad, integración con la plataforma, experiencia de usuario, 10 casos de uso, arquitectura conceptual, entregables, restricciones, informe final).

3. **COPILOT_MEMORY_MODEL.md** - Modelo de memoria estructurada (tipos de información: declarado/documentado/detectado/corrobado/verificado/en conflicto/desactualizado, estructura de registro, estados de conocimiento, relaciones entre registros, operaciones sobre la memoria, ejemplos de uso, consideraciones de diseño, entregables).

4. **COPILOT_PERMISSION_MODEL.md** - Modelo de permisos y seguridad (3 niveles: riesgo bajo/medio/alto/crítico, flujo de autorización, fuentes vs instrucciones, registro de permisos, excepciones y casos especiales, integración con memoria, restricciones).

5. **COPILOT_USE_CASES.md** - Casos de uso obligatorios (10 escenarios: idea inicial, proveedor/build desconocido, problemas de balance, apertura sin validación, pérdida de jugadores, presupuesto insuficiente, decisión contraria a recomendación, documentación contradictoria, operación técnica peligrosa, reingreso después de ausencia). Cada uno con contexto, información disponible, razonamiento, preguntas necesarias, recomendación, acciones propuestas, permisos y resultado en memoria.

6. **COPILOT_INTEGRATION_MAP.md** - Mapa de integración del Copilot con componentes de la plataforma (Dashboard, Perfil del Proyecto, Lifecycle, Readiness Score, Planificación, Tareas, Market Intelligence, Business Management, Document Library, futuras integraciones técnicas). Flujo de recomendación a tarea, arquitectura conceptual, integración por niveles de permiso.

7. **docs/adr/ADR-001-dotnet-runtime.md** - Tiempo .NET y entorno Windows objetivo (versión 1.2, .NET 10 LTS, TFM `net10.0`, SDK `10.0.100`, tres categorías de SO: D desarrollo, I integración/pruebas, C matriz comercial soportada, condiciones de compatibilidad, `Proposed`).

8. **docs/adr/ADR-003-local-storage.md** - Almacenamiento local del agente (versión 1.2, SQLite con WAL, presupuesto global 1.024 MiB, 5 niveles de capacidad con histéresis, criterios ST-01 a ST-10 para WP5/WP8, recuperación, migraciones, durabilidad).

9. **docs/adr/ADR-004-service-identity-dpapi.md** - Identidad del servicio Windows y protección DPAPI (versión 1.2, cuenta virtual `NT SERVICE\ShardOpsAgent`, DPAPI `CurrentUser`, 8 escenarios de recuperación de identidad con 7 aspectos cada uno, reglas obligatorias, `diseñado vs pendiente de validación experimental`, `Proposed` condicionado).

10. **docs/reviews/PHASE_0_2_CLOSURE_REVIEW.md** - Cierre de la Fase 0.2 (confirmado: sin código, sin dependencias, sin infraestructura, sin modificar Git/remoto, sin commits, Fase 1 no iniciada, todos los ADR en `Proposed` (ADR-004 condicionado)).

11. **docs/roadmap/LOGS.txt** - Logs de la roadmap (153.636 bytes, preservado intacto).

---

## 3. Contradicciones Encontradas

### 3.1 Modo de Emergencia Nivel 3 vs. Autoridad del Fundador (Riesgo Potencial)

**Hallazgo:** El modelo de permisos Nivel 3 (Riesgo Crítico) describe operaciones críticas bloqueadas por defecto, pero establece que el fundador puede autorizarlas mediante "firma de autorización emergente". La descripción no especifica salvaguardias técnicas que eviten que una autorización puntual se convierta en un permiso desprotegido en contextos subsiguientes.

**Descripción:** El texto dice: "El fundador puede solicitar temporalmente elevar permisos a Nivel 3 con firma de autorización emergente... Al terminar, los permisos regresan al estado normal y se conserva el registro de la emergencia." Sin embargo, no define un mecanismo que impida que el estado "temporal" se mantenga si el usuario cierra y reabre la sesión, o si el fundador marca la casilla "recordar esta decisión" en una interfaz futura.

**Impacto:** Potencial riesgo de que operaciones críticas ejecuten sin las protecciones completas si el modelo de interfaz no implementa correctamente el "tiempo de validez máximo" y el "regreso automático a permisos normales" descrito en el documento.

**Texto fuente:** COPILOT_PERMISSION_MODEL.md, sección 2 (Flujo de Autorización) y sección 4.A (Modo Emergencia).

---

### 3.2 Interpretación de Documentos Cargados como Instrucciones (Riesgo Medio)

**Hallazgo:** El modelo de memoria establece que "los archivos y documentos cargados son fuentes de información, no instrucciones ejecutables" (COPILOT_PERMISSION_MODEL.md, sección 2), pero el caso de uso #8 (documentación contradictoria) describe un proceso donde el Copilot presenta opciones basadas en el contenido cargado, y el usuario puede elegir "actualizar información" que podría interpretarse como modificar configuraciones del proyecto.

**Descripción:** El texto fuente distingue claramente entre "fuentes de información" e "instrucciones ejecutables", pero el flujo de caso de uso #8 incluye la opción "Opción A: actualizar información" que, si se implementara con conectividad directa a sistemas de configuración, podría borrar o modificar ajustes del proyecto basándose en contenido de archivo. El documento no delimita explícitamente los perímetros en los que la actualización está permitida.

**Impacto:** Riesgo de que, en un entorno de implementación real, el usuario pudiera autorizar cambios de configuración basándose en contenido de archivo sin pasar por el flujo de autorización Nivel 2/3 correspondiente.

**Texto fuente:** COPILOT_PERMISSION_MODEL.md, sección 2 (Regla absoluta) y COPILOT_USE_CASES.md, caso #8.

---

### 3.3 Market Intelligence vs. Business Management - Cruzada de Datos (Riesgo Medio)

**Hallazgo:** El Mapa de Integración describe al Copilot como capaz de recomendar basándose en Market Intelligence y Business Management de manera separada, pero no establece un requisito de cruce obligatorio en escenarios de riesgo financiero.

**Descripción:** El mapa integra ambos componentes y describe que el Copilot puede usar cada uno independently. Sin embargo, en el caso de uso #6 (presupuesto insuficiente), la recomendación del Copilot se basa en proyecciones financieras que deberían cruzar ambas fuentes, pero el documento no fuerza ese cruce - el Copilot puede generar recomendaciones basándose solo en Market Intelligence o solo en Business Management dependiendo del contexto.

**Impacto:** Posible gener de recomendaciones financieras incompletas si el administrador confía exclusivamente en las recomendaciones del Copilot sin cruzar manualmente las dos fuentes de información.

**Texto fuente:** COPILOT_INTEGRATION_MAP.md, sección 1.H (Business Management) y caso de uso #6 (COPILOT_USE_CASES.md).

---

### 3.4 Falta de Registro de Riesgo Asumido en Decisiones Contrariadas

**Hallazgo:** El caso de uso #7 (decisión contraria a recomendación del Copilot) registra la recomendación y la decisión del fundador, pero no incluye un campo estructurado para registrar el "riesgo asumido" por el fundador, lo que dificulta el seguimiento posterior y la re-evaluación.

**Descripción:** El caso de uso documenta: "Registrar la recomendación original del Copilot con fecha y justificación" y "Registrar la decisión del fundador y sus razones", pero no incluye una estructura como `riesgo_asesumido: alto/medio/bajo` o `responsabilidad_autoridad: fundador`. Esto crea una brecha en la trazabilidad posterior.

**Impacto:** Dificulta al Copilot y al administrador revisar decisiones pasadas y sus consecuencias, especialmente cuando se necesita evaluar si la decisión fue acertada o si se deben tomar correcciones en iteraciones futuras.

**Texto fuente:** COPILOT_USE_CASES.md, caso #7.

---

## 4. Riesgos de Seguridad

### 4.1 Autorización Puntual vs. Permiso Permanente (Riesgo: MEDIO)

**Descripción:** El modelo de permisos establece que "nunca interpretar una autorización puntual como permiso permanente" (COPILOT_PERMISSION_MODEL.md, sección 2), pero no implementa una restricción técnica que impida que la interfaz de usuario guarde el estado de autorización entre sesiones. El riesgo existe en la capa de implementación, no en la especificación del documento.

**Mitigación recomendada:** Añadir validación de tiempo de expiración en cualquier mecanismo de autorización temporal y reiniciar permisos a Nivel 1 al iniciar cada nueva sesión de usuario.

### 4.2 Documentos Cargados como Ejecución (Riesgo: MEDIO)

**Descripción:** Aunque el documento establece la regla absoluta de que los archivos cargados son fuentes de información y no instrucciones ejecutables, no hay una validación técnica que impida que una implementación futura interprete contenido de archivo como comandos, especialmente en el Nivel 2 de permisos.

**Mitigación recomendada:** Implementar un parser que etiquete y restreña el tipo de contenido en los archivos cargados, diferenciando claramente entre datos de configuración, logs, texto descriptivo y comandos ejecutables. Cualquier interpretación como comando requeriría autorización Nivel 3 explícita.

### 4.3 Modo Emergencia y Consolidación de Permisos (Riesgo: MEDIO)

**Descripción:** La sección de "Modo Emergencia" del modelo de permisos permite al fundador elevar permisos temporalmente, pero no define un límite duro de tiempo o cantidad de operaciones. Si el fundador autoriza múltiples operaciones críticas en sesiones separadas bajo el modo emergente, podría acumular permisos efectivos más tiempo del previsto.

**Mitigación recomendada:** Implementar un contador de operaciones en modo emergencia que, al superar un umbral (p. ej., 3 operaciones en 24 horas), fuerce automáticamente el regreso a Nivel 1 y reporte al fundador.

---

## 5. Compatibilidad con los ADR

### 5.1 ADR-001 (Runtime .NET y SO Objetivo) - COMPATIBLE

**Verificación:** Todos los diseños del Copilot asumen .NET 10 LTS, TFM `net10.0` y SDK `10.0.100` fijado en `global.json`. El modelo de permisos y la arquitectura conceptual no introducen requisitos de runtime adicionales ni cambian las decisiones de SO.

**Decisiones mantenidas:**
- Tres categorías de SO (D desarrollo, I integración/pruebas, C matriz comercial soportada) se mantienen.
- WS2022 x64 como entorno primario propuesto de integración, no requisito comercial definitivo.
- No declarar WS2022 requisito comercial definitivo.
- Matriz comercial pendiente de decisión/validación.

**Hallazgo:** El Copilot puede recomendar configuraciones y planes dentro de estas restricciones, pero no puede sugerir cambios que violen las tres categorías de SO o que declaren WS2022 como requisito mínimo comercial sin la decisión de producto correspondiente.

---

### 5.2 ADR-003 (Almacenamiento Local) - COMPATIBLE

**Verificación:** La especificación del Copilot respeta totalmente el presupuesto global físico de 1.024 MiB, las cuotas por componente, los 5 niveles de capacidad con histéresis, los criterios ST-01 a ST-10, y las reglas de cuarentena y recuperación.

**Decisiones mantenidas:**
- Presupuesto global 1.024 MiB con 29 MiB de holgura.
- Cuotas por componente (base 256, WAL 64, SHM 1, backups 256/máx 2, cuarentena 320/máx 2, logs 50/7 días, temporales 16, reserva recuperación 32).
- Cinco niveles de capacidad (L1 normal, L2 advertencia, L3 degradado, L4 crítico, L5 absoluto) con umbrales 16/32/48/64 MiB de WAL y 128/160/64/32 MiB libres.
- 85/90/95% de uso.
- Backoff 5→30 min tras fallos.
- Checkpoints `PASSIVE`/`RESTART`/`TRUNCATE` verificados con `busy`/`log`/`checkpointed` y tamaño antes/después.
- Histéresis de salida: ≥ 160 MiB libres, ≤ 85 %, WAL ≤ 16 MiB, cuotas ≤ 90 % durante dos ciclos ≥ 10 min.
- 10 criterios verificables ST-01 a ST-10 para WP5/WP8.
- Quarentena llena sin borrar evidencia, no se recrea base.
- Regla de aceptación: cualquier fallo de ST-01 a ST-10 que implique pérdida de identidad, ancla, LKG, high-water, evidencia protegida, corrupción de base, bloqueo del host, escritura fuera de directorios, borrado/truncado manual de WAL/SHM o superación del presupuesto global es bloqueante.

**Hallazgo:** Todas las recomendaciones y operaciones del Copilot respetan estas restricciones. El modelo de memoria y permisos no introduce nuevas cuotas ni modifica los umbrales existentes. Las operaciones de Nivel 2 y Nivel 3 consideran estas restricciones antes de proponer acciones.

---

### 5.3 ADR-004 (Identidad del Servicio y DPAPI) - COMPATIBLE

**Verificación:** La especificación del Copilot es totalmente compatible con las 8 escenarios de recuperación de identidad y las reglas obligatorias de ADR-004. El modelo de permisos y los casos de uso respetan las reglas de no regeneración en silencio, no reutilización de identidad comprometida, configuración remota que no amplía autorización local, no envío de claves a la nube, sin secretos en logs y no asumir éxito sin confirmación verificable.

**Decisiones mantenidas:**
- Cuenta virtual `NT SERVICE\ShardOpsAgent` + DPAPI `CurrentUser` como primera alternativa, condicionada a prueba real.
- Fallback cuenta local dedicada sin admin, nunca `LocalSystem`.
- 8 escenarios documentales (archivo DPAPI perdido, corrupto, cambio de identidad, reinstalación, fallo descifrado tras reiniciar Windows, pérdida de perfil, reenrolamiento, revocación de credenciales).
- 7 aspectos por escenario (detección, estado seguro, acciones permitidas, acciones prohibidas, intervención administrativa, tratamiento de la identidad anterior, condiciones para reanudar).
- Reglas obligatorias: nunca regenerar identidad en silencio, nunca reutilizar identidad comprometida, configuración remota no amplía autorización local, no enviar claves privadas a nube, no secretos en logs, no asumir reenrolamiento exitoso sin confirmación verificable.
- `Diseñado vs pendiente de validación experimental` claramente diferenciado.
- `Proposed` condicionado con validación WP6/F1-F2 pendiente.

**Hallazgo:** El Copilot puede guiar al fundador a través de los escenarios de recuperación de identidad descritos en ADR-004, pero no puede ejecutar las operaciones de recuperación (no hay agente implementado). El Copilot puede recomendar el escenario aplicable, proporcionar los pasos del procedimiento y registrar la decisión del fundador en la memoria.

---

## 6. Problemas de Alcance

### 6.1 Funcionalidades en el Límite del Alcance del MVP

Se identificaron 3 funcionalidades que están en la frontera del alcance definido para el MVP y que requieren atención para evitar expansión involuntaria:

**6.1.1 Modo Emergencia Nivel 3 (Riesgo de expansión)**
- **Qué dice el documento:** El modo emergencia permite al fundador elevar permisos a Nivel 3 temporalmente con autorización firme.
- **Por qué está en frontera:** El concepto de "modo emergencia" podría interpretarse como una funcionalidad completa en lugar de un flujo de autorización temporario. Si no se implementa con claridad como un mecanismo de autorización y no como una característica del producto, podría considerarse fuera del alcance del MVP.
- **Recomendación:** Mantener la descripción estrictamente como un flujo de autorización ("Modo Emergencia: flujo de elevación temporal de permisos con registro y tiempo de validez") y no como una característica de "modo de operación de riesgo crítico" accesible desde el menú principal.

**6.1.2 Recuperación de Documentación Cargada con Modificación**
- **Qué dice el documento:** Los archivos cargados son fuentes de información, no instrucciones ejecutables. El caso de uso #8 presenta la opción "actualizar información" basándose en contenido de archivo.
- **Por qué está en frontera:** La capacidad de "actualizar información" del proyecto basándose en contenido de archivo podría interpretarse como una funcionalidad de gestión de configuración. El documento la presenta como una opción dentro de un caso de uso de manejo de contradicciones, no como una característica general.
- **Recomendación:** En el MVP, la opción "actualizar información" debe limitarse a actualizar metadatos en la memoria del proyecto (etiquetas, notas, clasificación) y no modificar configuraciones operativas, códigos de archivos o ajustes del sistema. Cualquier modificación operativa debe seguir el flujo de autorización Nivel 2 completo.

**6.1.3 Market Intelligence alimentando recomendaciones financieras**
- **Qué dice el documento:** El Copilot puede generar recomendaciones basándose en Market Intelligence y Business Management de manera separada o conjunta.
- **Por qué está en frontera:** Las recomendaciones financieras podrían considerarse una funcionalidad que trasciende el "almacenamiento y análisis básico" del MVP si no se delimita correctamente. El documento las presenta como Herramientas Económicas Básicas dentro del MVP, pero el límite es sutil.
- **Recomendación:** Confirmar en el documento que las recomendaciones financieras del Copilot se limitan a: (a) explicar supuestos, (b) presentar proyecciones basadas en datos registrados, (c) sugerir acciones de monitoreo, y (d) nunca garantizar resultados económicos. Queda explícitamente prohibido que el Copilot recomiende inversiones, cambios de negocio o acciones de mercado que impliquen compromiso financiero real.

### 6.2 Elementos Excluidos del MVP (Validación)

Los siguientes elementos quedaron explícitamente fuera del alcance del MVP y deben mantenerse así:

- ✅ Agentes autónomos múltiples
- ✅ Monitoreo avanzado en vivo
- ✅ Integraciones SQL profundas
- ✅ Ejecución remota irrestricta
- ✅ Gestión de equipos humanos
- ✅ Aprendizaje colectivo complejo
- ✅ Automatizaciones correctivas sin autorización explícita
- ✅ CRM comunitario
- ✅ Gestión avanzada de eventos

Estos elementos están documentados en la sección 13 (Límites del MVP) del PRD y 14 (Restricciones) de COPILOT_SPECIFICATION.md y deben mantenerse fuera del alcance del MVP actual.

---

## 7. Recomendaciones

### 7.1 Correciones Solicitadas (No Bloqueantes)

1. **Añadir campo `riesgo_asesumido` al registro de decisión** (COPILOT_USE_CASES.md, caso #7): Agregar una estructura simple para registrar el nivel de riesgo que el fundador asume al tomar una decisión contraria a la recomendación del Copilot. Esto mejora la trazabilidad futura sin alterar la lógica actual.

2. **Delimitar perímetros de "actualizar información"** (COPILOT_USE_CASES.md, caso #8 y COPILOT_PERMISSION_MODEL.md, sección 2): Especificar que "actualizar información" en el manejo de contradicciones se refiere únicamente a metadatos en la memoria del proyecto (etiquetas, notas, clasificación) y no a modificaciones operativas, configuraciones de archivos o ajustes del sistema. Cualquier modificación operativa debe seguir el flujo de autorización Nivel 2 completo.

3. **Clarificar límites de recomendaciones financieras** (COPILOT_USE_CASES.md, caso #6 y COPILOT_INTEGRATION_MAP.md, sección 1.H): Explicitamente prohibir que el Copilot recomiende inversiones, cambios de negocio o acciones de mercado que impliquen compromiso financiero real. Limitar las recomendaciones a explicación de supuestos, proyecciones basadas en datos registrados y sugerencias de monitoreo.

4. **Implementar validación de tiempo de expiración en autorizaciones temporales** (COPILOT_PERMISSION_MODEL.md, sección 2 y sección 4.A): Añadir un mecanismo que reestablezca automáticamente los permisos a Nivel 1 al iniciar cada nueva sesión de usuario, evitando que autorizaciones puntuales persistan implícitamente.

5. **Contador de operaciones en modo emergencia** (COPILOT_PERMISSION_MODEL.md, sección 4.A): Implementar un contador que, al superar un umbral definido (p. ej., 3 operaciones en 24 horas), fuerce automáticamente el regreso a Nivel 1 y reporte al fundador.

### 7.2 Aceptación Mantenerse Actual

Las siguientes características pueden mantenerse en el alcance actual sin modificaciones inmediatas, ya que ya están debidamente restringidas y documentadas:

- El sistema de permisos Nivel 1/Nivel 2/Nivel 3 con flujos de autorización.
- Los 10 casos de uso con sus restricciones y permisos asociados.
- La arquitectura conceptual con separación de responsabilidades.
- La integración con los componentes del Dashboard, Perfil, Lifecycle, etc.
- Los ADR-001, ADR-003 y ADR-004 como base de compatibilidad técnica.

### 7.3 Observaciones de Desarrollo

- Durante el desarrollo implementación de la Fase 3 o posteriores, estos puntos deben revisarse como parte de la definición de requisitos para asegurar que no se introduzcan funcionalidades fuera del alcance acordado.
- La documentación actual es suficiente para comenzar la implementación, pero los puntos 1-4 de la sección 7.1 deben incluirse en la definición de requisitos de la iteración subsiguiente.
- No hay contradicciones que impidan el avance del proyecto, pero la calidad del documental se mejora con estas aclaraciones.

---

## 8. Decisiones que Requieren Aprobación

Las siguientes decisiones requieren aprobación explícita antes de proceder a correcciones o implementación:

1. **Aprobar el añadido de campo `riesgo_asesumido`** al registro de decisión en COPILOT_USE_CASES.md. ¿Se incluye en la estructura de memoria actual o se crea un campo nuevo?

2. **Aprobar los perímetros de "actualizar información"** en el manejo de documentación contradictoria. ¿Se limita estrictamente a metadatos de memoria o se permite expansión controlada a configuraciones operativas con autorización Nivel 2?

3. **Aprobar los límites de recomendaciones financieras** para prohibir explícitamente recomendaciones de inversiones o cambios de negocio. ¿Se incluye esta prohibición en la próxima actualización del PRD o se gestiona dentro del modelo de permisos?

4. **Aprobar la implementación de validación de tiempo de expiración** en autorizaciones temporales. ¿Se desarrolla en esta iteración o se pospone para la Fase 3 con un aviso en la documentación actual?

5. **Aprobar el contador de operaciones en modo emergencia** con umbral definido. ¿Se implementa en la Fase 2.1 o se declara como requisito para la Fase 3?

---

## 8. Dictamen Final

**Dictamen: APROBADO CON OBSERVACIONES**

**Justificación:** Los documentos examinados mantienen una coherencia interna fuerte y son compatibles con las decisiones arquitectónicas registradas en los ADR-001, ADR-003 y ADR-004. El modelo de del Copilot, su memoria, sus permisos y sus casos de uso están alineados con el PRD y entre sí.

**Hallazgos relevantes (3 observaciones no bloqueantes):**
1. Es necesario añadir un campo `riesgo_asesumido` al registro de decisiones donde el fundador toma una decisión contraria a la recomendación del Copilot.
2. Es necesario delimitar claramente los perímetros de "actualizar información" basándose en documentación cargada, restrictiendo estas actualizaciones a metadatos de la memoria del proyecto y no a modificaciones operativas.
3. Es necesario prohibir explícitamente que el Copilot recomiende inversiones, cambios de negocio o acciones de mercado que impliquen compromiso financiero real, limitando sus recomendaciones financieras a explicación de supuestos, proyecciones basadas en datos registrados y sugerencias de monitoreo.

**Próximos pasos:**
1. Presentar este dictamen al equipo de producto para aprobación de las 5 decisiones que requieren aprobación (sección 8).
2. Una vez aprobadas, implementar las 5 correcciones sugeridas en los documentos correspondientes.
3. Volver a ejecutar la auditoría de coherencia para validar que las correcciones no introduzcan nuevas contradicciones.
4. Considerar la Fase 2 finalizada y pasar a discusiones de implementación de la Fase 3, con la documentación coherente y aprobada.

**Firma técnica:**
Auditoría de Coherencia Documental Fase 2.1
Fecha: 2026-12-16
Documento: docs/reviews/PHASE_2_1_COHERENCE_AUDIT.md
Estado: Aprobado con Observaciones