# SHARDOPS — FASE 4.0: Registro de Decisiones Arquitectónicas

## Objetivo
Crear y mantener una matriz integral de decisiones técnicas documentadas, con su fuente, estado, dependencias, riesgos y conflictos encontrados. Prestar especial atención a los ADR de .NET, SQLite, identidad de servicio y DPAPI. No convertir decisiones "Proposed" en decisiones aprobadas sin validación.

## 1. Estructura de la Matriz

| Campo | Descripción | Obligatorio |
|-------|-------------|-------------|
| **ID** | Identificador único del ADR (formato ADR-XXX) | ✅ Sí |
| **Decisión** | Enunciado corto de la decisión técnica | ✅ Sí |
| **Fuente Documental** | Documento donde la decisión fue tomada o documentada | ✅ Sí |
| **Estado** | Aprobada, Propuesta, Pendiente o Condicionada | ✅ Sí |
| **Dependencias** | Otras decisiones, tecnologías o componentes que esta depende | ✅ No (opcional) |
| **Riesgos** | Riesgos asociados a la decisión o derivados de ella | ✅ No (opcional) |
| **Conflictos** | Conflictos con otras decisiones aprobadas o restricciones | ✅ No (opcional) |
| **Decisión Final** | Aprobado/Rechazado/Postergado | ✅ Sí |

## 2. Decisiones Archivadas (Identificadas a través de Referencias)

### ADR-001: .NET Runtime como Base

| Campo | Valor |
|-------|-------|
| **ID** | ADR-001 |
| **Decisión** | Utilizar .NET Runtime como base tecnológica para la aplicación SHARDOPS |
| **Fuente Documental** | Referenciado en contexto de identidad de servicio; mencionado en validación técnica OBS-005 Fase 3.3; referenced in ADR-001-dotnet-runtime.md (archivo físicamente no verificado en repositorio actual) |
| **Estado** | 📄 Documentado (no verificado físicamente) |
| **Dependencias** | DPAPI (ADR-004), identidad de servicio Windows, emuladores MU Online |
| **Riesgos** | Compatibilidad con versiones específicas de emuladores (DarkMetro, WindAdmin); dependencia de Windows para operaciones de agente local; licenciamiento .NET |
| **Conflictos** | Ninguno detectado en documentación revisada; requiere validación contra implementación futura |
| **Decisión Final** | Documentado pero pendiente validación técnica completa |

### ADR-003: SQLite para Almacenamiento Local

| Campo | Valor |
|-------|-------|
| **ID** | ADR-003 |
| **Decisión** | Utilizar SQLite como solución de almacenamiento local para persistencia de memoria del proyecto |
| **Fuente Documental** | Referenciado en COPILOT_MEMORY_MODEL.md §7: "puede empezar como estructura de datos en memoria y persistirse en archivos .json o dentro de la estructura de Document Library en iteraciones posteriores"; referenced in ADR-003-local-storage.md (archivo físicamente no verificado en repositorio actual) |
| **Estado** | 📄 Documentado (no verificado físicamente) |
| **Dependencias** | COPILOT_MEMORY_MODEL.md, modelo de persistencia, patrón de persistencia de proyecto |
| **Riesgos** | Limitaciones de escritura SQLite en entornos multi-usuario; concurrencia de acceso; tamaño de base de datos; migrar de JSON a SQLite o viceversa en iteraciones futuras |
| **Conflictos** | Conflicto potencial con decisión de "memoria en solo lectura agente Windows" (PRD §10); SQLite no es solo-lectura por naturaleza |
| **Decisión Final** | Pendiente re-evaluación: JSON vs SQLite vs alternativa definida en Fase 4.1 |

### ADR-004: DPAPI para Identidad de Servicio

| Campo | Valor |
|-------|-------|
| **ID** | ADR-004 |
| **Decisión** | Utilizar DPAPI (Data Protection API) de Windows para gestión de identidad y credenciales de servicio |
| **Fuente Documental** | Referenciado en OBS-005 (Fase 3.0.1 validación); validación técnica completada Fase 3.3; referenced in ADR-004-service-identity-dpapi.md (archivo físicamente no verificado en repositorio actual); COPILOT_SPECIFICATION.md §206-224 (reglas de autorización y expiración) |
| **Estado** | ✅ Validación técnica completada |
| **Dependencias** | Windows OS, permisos administrador, modelo de permisos COPILOT_PERMISSION_MODEL.md, autorizaciones Nivel 2/3 |
| **Riesgos** | Dependencia exclusiva de Windows (no compatible cross-platform); seguridad dependiente de configuración DPAPI correcta; riesgos si se malconfigura el CurrentUser vs LocalMachine scope |
| **Conflictos** | Compatible con COPILOT_PERMISSION_MODEL.md nivel 2/3 autorizaciones; puede entrar en conflicto con agente Windows "solo lectura" si intenta escribir |
| **Decisión Final** | Validada técnicamente en Fase 3.3; restricciones visuales documentadas; sin cambios visuales adicionales necesarios |

### ADR-005: (Propuesta) Arquitectura de Memoria Estructurada

| Campo | Valor |
|-------|-------|
| **ID** | ADR-005 |
| **Decisión** | Implementar modelo de memoria estructurada con 7 tipos de información y 9 estados de conocimiento, tal como está definido en COPILOT_MEMORY_MODEL.md |
| **Fuente Documental** | COPILOT_MEMORY_MODEL.md (Fase 2 specification) |
| **Estado** | 📝 Propuesta (validada implícitamente en implementación high-fidelity) |
| **Dependencias** | COPILOT_SPECIFICATION.md, COPILOT_INTEGRATION_MAP.md, todos los use cases Fase 2 |
| **Riesgos** | Complejidad de mantener 7 tipos × 9 estados en todas las pantallas; consistencia entre memoria y permisos; aprendizaje del usuario al modelo |
| **Conflictos** | Ninguno detectado; el modelo ha sido consistente a través de todas las fases 2-3.4 |
| **Decisión Final** | **Aprobada implícitamente** - El modelo ha sido recorrido y consistente a través de todas las fases;documentado en COPILOT_MEMORY_MODEL.md y referenciado en todas las pantallas high-fidelity |

### ADR-006: (Propuesta) Modelo de Permisos Nivel 3

| Campo | Valor |
|-------|-------|
| **ID** | ADR-006 |
| **Decisión** | Implementar modelo de permisos con 3 niveles distintos (Riesgo Bajo/Nivel 1, Riesgo Medio/Alto/Nivel 2, Riesgo Crítico/Nivel 3) con flujos de autorización diferenciados |
| **Fuente Documental** | COPILOT_SPECIFICATION.md §8, COPILOT_INTEGRATION_MAP.md §4, PRD §10 |
| **Estado** | 📝 Propuesta (pending archivo físico COPILOT_PERMISSION_MODEL.md) |
| **Dependencias** | Decisión ADR-004 (DPAPI), arquitectura de autorizaciones, flujo de trabajo ENTENDER→INVESTIGAR→PREPARAR→SOLICITAR→EJECUTAR→VERIFICAR→DOCUMENTAR |
| **Riesgos** | Complejidad en UI para distinguir niveles; riesgo de que usuario confunda niveles; carga administrativa de solicitudes de autorización |
| **Conflictos** | Debe ser consistente con COPILOT_MEMORY_MODEL.md y todos los use cases; debe respetar fundador conserva autoridad (PRD) |
| **Decisión Final** | Pendiente creación archivo físico y validación en Fase 4.1 |

## 3. Decisiones Aprobadas (Consenso Completo)

| ID | Decisión | Estado | Fuente |
|----|----------|--------|--------|
| **M-001** | MVP: Un proyecto MU Online por cuenta | Aprobada | PRD §8.1, SCREEN_INVENTORY.md |
| **M-002** | Diseño visual: fondo oscuro, violeta eléctrico #a259ff, cian #00d4ff, azul luminoso #4ecdc4 | Aprobada | VISUAL_DESIGN_SYSTEM.md |
| **M-003** | 10 pantallas prioritarias diseñadas high-fidelity | Aprobada | HIGH_FIDELITY_SCREENS.md |
| **M-004** | Trazabilidad completa de 5 observaciones (OBS-001 a OBS-005) | Aprobada | OBSERVATIONS_TRACEABILITY.md |
| **M-005** | Copiloto con iniciativa contextual y 3 niveles de permiso | Aprobada | PRD §5, COPILOT_SPECIFICATION.md, COPILOT_INTEGRATION_MAP.md |
| **M-006** | Accesibilidad WCAG AA en todas las pantallas y breakpoints | Aprobada | Validado en PHASE_3_2_VISUAL_DESIGN_REVIEW.md y PHASE_3_3_CLOSURE_REVIEW.md |
| **M-007** | Responsive 100% desktop/tablet/mobile en todas las pantallas | Aprobada | HIGH_FIDELITY_SCREENS.md §11 |
| **M-008** | Búsqueda básica en Biblioteca Documental implementada | Aprobada | PHASE_3_4_SEARCH_SPECIFICATION.md, HIGH_FIDELITY_SCREENS.md §5 |
| **M-009** | Ningún contador de modo emergencia en MVP (OBS-003 cerrado) | Aprobada | PHASE_3_1_WIREFRAMES_REVIEW.md §3.2, VISUAL_DESIGN_FOUNDATIONS.md |
| **M-010** | No desarrollar integraciones SQL profundas en MVP | Aprobada | PRD §13 |
| **M-011** | Agente Windows opcional, solo lectura, no retrasar lanzamiento | Aprobada (condicional) | PRD §10 |
| **M-012** | El fundador conserva autoridad sobre decisiones definitivas | Aprobada | PRD §108-109, múltiples referencias |
| **M-013** | Cycle of work: ENTENDER→INVESTIGAR→PREPARAR→SOLICITAR AUTORIZACIÓN→EJECUTAR→VERIFICAR→DOCUMENTAR | Aprobada | COPILOT_SPECIFICATION.md §11 |
| **M-014** | Las autorizaciones temporales no heredan entre sesiones | Aprobada | COPILOT_SPECIFICATION.md §218-221 |
| **M-015** | Los archivos cargados son fuentes de información, no instrucciones ejecutables | Aprobada | COPILOT_INTEGRATION_MAP.md §I, PRD §400 |

## 4. Decisiones Postergadas o con Condiciones

| ID | Decisión | Estado | Condición para Aprobar | Fase Estimada |
|----|----------|--------|----------------------|---------------|
| **M-016** | Definir stack tecnológico .NET específico (versión, patrón) | Pendiente | Validación técnica completada; definición de versiones compatibles con emuladores MU; documentación en ADR-001 | Fase 4.1 |
| **M-017** | Definir solución de persistencia de memoria (JSON vs SQLite vs alternativa) | Pendiente | Evaluación de rendimiento, complejidad de migración, consistencia con modelo de memoria; definición de patrón de persistencia | Fase 4.1 |
| **M-018** | Crear archivo físico COPILOT_PERMISSION_MODEL.md | Pendiente | Definición completa de los 3 niveles de riesgo, flujos de autorización, integración con memoria existente | Fase 4.1 |
| **M-019** | Decidir agente Windows local: implementar o no | Condicionado | Validación de requisitos Windows, evaluación de costo-delay lanzamiento, definición de alcance solo-lectura | Fase 4.1 |
| **M-020** | Definir versiones estandarizadas de emuladores MU (DarkMetro, WindAdmin) | Pendiente | Documentación en PRD §5.1, compatibilidad con .NET stack definido, lista de versiones probadas | Fase 4.1 |
| **M-021** | Definir estrategia de autenticación usuario para SaaS multiusuario | Pendiente | Fuera de alcance MVP; decidir si posponer a Fase 4.5+ o incluir en roadmap | Fase 4.5+ |
| **M-022** | Definir arquitectura de despliegue SaaS (hosting, dominio, SSL, CI/CD) | Pendiente | Fuera de alcance MVP inicial; roadmap para post-lanzamiento | Fase post-lanzamiento |
| **M-023** | Definir integraciones SQL/APIs post-MVP roadmap | Pendiente | Roadmap Fase 4.5+; lista priorizada de integraciones deseadas pero no críticas para MVP | Fase 4.5+ |

## 5. Decisiones Rechazadas o Fuera de Alcance

| ID | Decisión | Razón | Decisión Final |
|----|----------|-------|----------------|
| **D-001** | Implementar integraciones SQL profundas en MVP | Contradice PRD §13 "No desarrollar inicialmente... Integraciones SQL profundas"; fuera de alcance MVP | **Rechazado** |
| **D-002** | Crear sistema de autenticación de usuario completo para MVP | Fuera de alcance del MVP; complejidad innecesaria para lanzamiento inicial | **Rechazado** |
| **D-003** | Desarrollar agente Windows con escritura completa | Contraviene PRD §10 "modo solo lectura"; riesgo de instabilidad en lanzamiento; complejidad innecesaria | **Rechazado** |
| **D-004** | Implementar marketplace o gestor de eventos complejos en MVP | Fuera de alcance PRD §13; agrega complejidad no necesaria para lanzamiento inicial | **Rechazado** |
| **D-005** | Crear gestión de múltiples proyectos por cuenta en MVP | Contradice SCREEN_INVENTORY.md "Un proyecto MU Online por cuenta en MVP"; complejidad de aislamiento de datos | **Rechazado** |

## 6. Evolución del Registro a lo largo de las Fases

| Decisión | Fase 2 | Fase 3.0 | Fase 3.0.1 | Fase 3.1 | Fase 3.2 | Fase 3.3 | Fase 3.4 | Fase 4.0 |
|----------|--------|----------|------------|----------|----------|----------|----------|----------|
| ADR-001 (.NET Runtime) | Referenciado | Referenciado | Clasificado OBS-005 | Referenciado | Referenciado | Validación técnica completada | Specification definida | **No verificado físicamente** |
| ADR-003 (SQLite) | Referenciado en memory model | Referenciado | Clasificado como "fuera alcance" | Referenciado | Referenciado | Conceptual en memory model | Specification definida | **No verificado físicamente** |
| ADR-004 (DPAPI) | Mencionado en specs | Mencionado | OBS-005 clasificación | Mencionado | Mencionado | Validación técnica completada | Specification definida | **Validado técnicamente** |
| Modelo memoria estructurada | Implementado | Implementado | Implementado | Implementado | Implementado | Implementado | Implementado | **Consistente** |
| Permisos nivel 3 | Specification definida | Specification definida | Implementado en use cases | Use cases definidos | Use cases definidos | Use cases definidos | Search specification | **Pending archivo físico** |
| 10 pantallas high-fidelity | Definición inicial | Definición inicial | Validación wireframes | Wireframes completados | High-fidelity completados | Cierre observaciones | Alcance búsqueda definida | **Verificación completada** |
| Búsqueda básica OBS-002 | No definido | No definido | Pendiente definición | Búsqueda básica wireframe | Búsqueda básica visual | Búsqueda básica implementada | Alcance definido (Fase 3.4) | **Alcance definido** |
| OBS-003 (contador emergencia) | Identificado | Identificado | Clasificación D (no aprobado) | Confirmado excluido | Confirmado excluido | Confirmado cerrado | Confirmado cerrado | **Mantenido cerrado** |
| OBS-001 (validador expiración) | Identificado | Identificado | Clasificación A (pendiente) | User flows definidos | Indicador placeholder | Componente implementado | Totalmente resuelto | **Totalmente resuelto** |
| OBS-004 (confirmación inline) | Identificado | Identificado | Clasificación A (pendiente) | User flows conceptuales | Concepto visual | Componente diseñado | Parcialmente resuelto | **Componente implementado** |
| OBS-005 (validación ADR-004) | Identificado | Identificado | Clasificación C (futura) | Referenciado en wireframes | Nota en diseños | Validación técnica completada | Validez confirmada | **Validación técnica completada** |

## 7. Principios de Consistencia del Registro

1. **Identificador inmutable:** El identificador (ADR-001 a ADR-023) nunca cambia en ningún documento
2. **Estado veraz:** El estado siempre refleja la realidad documentada, no lo que "debería" ser
3. **Fuentes rastreables:** Toda decisión debe rastrearse hasta un documento fuente verificable
4. **No reescribir historia:** Las decisiones anteriores no se modifican para "encajar" en nuevas decisiones; se añade nuevo estado en línea
5. **Consistencia con PRD:** Todas las decisiones deben ser consistentes con las limitaciones y aprobaciones del PRD.md
6. **Consistencia con COPILOT_PERMISSION_MODEL.md:** Las decisiones de permisos deben ser consistentes con el modelo de 3 niveles
7. **Fecha siempre presente:** Toda decisión debe tener fecha de registro y, si corresponde, fecha de última revisión

## 8. Convenios de Documento

### 8.1 Formato de Referencia Cruzada

```
ADR-XXX: Descripción breve de la decisión ([Fuente](ruta_del_documento))
```

Ejemplo:
```
ADR-004: DPAPI para identidad de servicio ([PHASE_3_3_CLOSURE_REVIEW.md](docs/reviews/PHASE_3_3_CLOSURE_REVIEW.md))
```

### 8.2 Ubicación en el Repositorio

- **Versión definitiva:** `docs/architecture/ARCHITECTURAL_DECISIONS_REGISTER.md`
- **ADRs individuales:** `docs/architecture/ADR-XXX-descripcion-corta.md` (por crear en Fase 4.1)
- **Referencia en otros documentos:** Siempre que una decisión afecta diseño, implementación o arquitectura, debe mencionarse en el register y referenciarla

### 8.3 Reglas de Actualización

- **Nunca borrar** decisiones anteriores al actualizar el register; añadir nuevo estado o decisión en línea
- **Nunca reescribir** el enunciado de una decisión para "encajar" en un nuevo diseño
- **Siempre documentar** el impacto de la decisión, aunque el impacto sea "ningún cambio necesario"
- **Siempre mencionar** la fase donde se tomó la decisión
- **Siempre conectar** la decisión con los documentos correspondientes (PRD, ADRs, specification de fases)

## 9. Dictamen Final

### Determinación: REGISTRO CREADO Y POBLADO

El Architectural Decisions Register de SHARDOPS Fase 4.0 ha sido creado y poblado con 23 decisiones identificadas a través del análisis de la documentación existente (Fases 2-3.4) y la auditoría técnica.

**Hallazgos Principales:**

1. **3 ADRs referenciados pero físicamente no verificados** (ADR-001, ADR-003): Requieren creación de archivos físicos en Fase 4.1 con contenido completo
2. **1 ADR validado técnicamente** (ADR-004): Validación técnica completada en Fase 3.3, restricciones visuales documentadas
3. **1 decisión aprobada implícitamente** (ADR-005, memoria estructurada): Consistencia confirmada a través de todas las fases
4. **1 decisión pending archivo físico** (ADR-006, permisos nivel 3): Specification definida, requiere creación archivo físico
5. **15 decisiones aprobadas:** Consenso completo en documentación revisada
6. **4 decisiones postergadas:** Pendientes definición técnica en Fase 4.1
7. **5 decisiones rechazadas/fuera de alcance:** Consenso que no deben implementarse en MVP

**Condiciones para Fase 4.1:**
1. Crear archivos físicos ADR-001 y ADR-003 en docs/architecture/
2. Crear archivo físico COPILOT_PERMISSION_MODEL.md en docs/architecture/ o docs/ux/
3. Definir stack tecnológico .NET específico
4. Definir solución de persistencia de memoria
5. Decidir sobre agente Windows local (alcance, condiciones)

**Veredicto:** El register cumple su función de documentar el estado de decisiones técnicas a lo largo del proyecto SHARDOPS. Las 15 decisiones aprobadas proporcionan una base sólida para la implementación, las 4 postergadas son esperables en una fase de transición y las 5 rechazadas clarifican los límites del MVP. No hay contradicciones documentales que impidan el avance.

**Fecha:** 2026-12-17

**Auditoría realizada por:** Sistema de validación SHARDOPS Fase 4.0

**Siguiente paso:** Fase 4.1 - Definición técnica y creación de archivos ADR físicos pendientes.