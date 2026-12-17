# SHARDOPS — Auditoría técnica y estado real

**Fecha:** 17 de diciembre de 2026  
**Alcance:** base web `shardops-web` (Next.js + TypeScript) y documentación de estado.

> Este documento reemplaza las afirmaciones anteriores que daban por completadas tareas que no estaban implementadas o corregidas. Refleja únicamente resultados verificados.

---

## 1. Estado real de la aplicación

SHARDOPS es un **prototipo inicial estabilizado**, no un producto terminado.

| Área | Estado real |
|---|---|
| Página `/` | ✅ Compila y responde HTTP 200 |
| Dashboard | ⚠️ Prototipo con datos simulados (mock) en memoria |
| Copilot | ⚠️ Solo UI; respuestas simuladas/aleatorias, sin IA ni backend |
| Sidebar | ✅ Visible; solo `/` activo, resto de secciones deshabilitado "Próximamente" (rutas inexistentes) |
| Resto de pantallas del diseño UX | ❌ No implementadas |
| Backend / API / persistencia / auth | ❌ No implementados |
| Tests automatizados | ❌ No existen (sin script `test` ni archivos de prueba) |
| Documentación de producto (fases 2–4.0) | ✅ Extensa, pero describe alcance futuro, no funcionalidad implementada |

---

## 2. Correcciones aplicadas en la estabilización

- `src/app/page.tsx`: importación correcta `{ Dashboard }` y render del componente.
- `src/components/dashboard.tsx`: corregido `className` con sintaxis JSX inválida, tipado de tareas, input de nueva tarea editable/funcional, iconos y clases Tailwind válidas.
- `src/components/copilot-panel.tsx`: eliminado `aria-label` duplicado, quitado `opacity-0` (panel visible), minimizar/enfocar funcionales, SVG válidos.
- `src/components/sidebar.tsx`: iconos Lucide renderizados correctamente, enlaces sin ruta deshabilitados.
- `src/app/layout.tsx`: fuente Inter aplicada y margen `ml-64` para compensar sidebar fijo.
- `src/app/globals.css`: eliminada regla inválida `@transition`; agregadas variables faltantes; colores de marca `#a259ff`, `#00d4ff`, `#4ecdc4`.
- `tailwind.config.ts`: colores con `<alpha-value>` y escalas `success/warning/error`.
- `postcss.config.js`: creado (Tailwind, Autoprefixer, postcss-flexbugs-fixes).
- `next.config.js` → `next.config.mjs`.
- `.eslintrc.json`: creado; `package.json`: agregado script `typecheck`, eliminado script `test` inexistente.
- `.gitignore` en la raíz: excluye `node_modules`, `.next`, `tsbuildinfo`, `.env*`, etc.

---

## 3. Dependencias actualizadas

| Paquete | Antes | Después | Motivo |
|---|---|---|---|
| `next` | 14.2.4 | **14.2.35** | Última versión de la línea 14.x con correcciones de seguridad |
| `postcss` (directa) | 8.4.32 | **8.5.35** | Corrige vulnerabilidades de PostCSS |
| `postcss` (transitiva vía `next`) | 8.4.31 | **8.5.35** | Fijada mediante `overrides` de npm para evitar copia vulnerable |
| `zod` | 3.23.8 | 3.23.8 (sin cambio) | El parche exige salto mayor a 4.6.7; no se migra sin aprobación |
| `eslint` / `eslint-config-next` / `typescript-eslint` | 8.57.0 / 14.2.4 / 7.16.0 | sin cambio | Parches disponibles solo en versiones mayores (tooling dev) |

Se actualizó únicamente lo relacionado con la corrección. No se usó `--force` ni `--legacy-peer-deps`.

---

## 4. Verificaciones ejecutadas (17/12/2026)

| Comando | Resultado |
|---|---|
| `npm install` | ✅ OK (422 paquetes; sin errores de resolución) |
| `npm run typecheck` (`tsc --noEmit`) | ✅ Sin errores |
| `npm run lint` | ✅ Sin warnings ni errores |
| Tests | ❌ No disponibles (no existe script `test` ni archivos `*.test.*` / `*.spec.*`) |
| `npm run build` | ✅ OK con Next 14.2.35; `/` estática, First Load JS 89.7 kB |
| `npm run dev` | ✅ `Ready in 1977ms`, `GET /` → HTTP 200; Dashboard, Sidebar y Copilot presentes |
| `npm audit` | ⚠️ Exit 1: 16 vulnerabilidades (1 crítica, 7 altas, 8 moderadas) |
| `npm audit --omit=dev` | ⚠️ Exit 1: 2 vulnerabilidades (1 crítica, 1 alta) |

---

## 5. Vulnerabilidades pendientes y motivo

### Producción (2)

1. **`next@14.2.35` — crítica.** Las advisories (DoS, SSRF, cache poisoning, XSS, RCE en Image Optimization, etc.) afectan a `next <= 15.5.28`. No existe versión corregida dentro de la línea 14.x (14.2.35 es la última publicada). La corrección disponible es `next@16.5.3` (salto mayor). **No se migró** por la restricción de no introducir actualizaciones mayores sin aprobación. Alternativa recomendada: planificar una tarea de migración a Next 15.5.29+/16.x con pruebas.
2. **`zod@3.23.8` — alta.** Afecta a `zod < 4.6.6`; no hay parche en 3.x. Requiere `zod@4.6.7` (salto mayor). **No se migró.** `zod` no se importa actualmente en `src`, por lo que otra alternativa es retirarlo si se confirma que no se usará.

### Desarrollo (14, no incluidas en producción)

Cadena de linting; todos los parches son saltos mayores:

- `eslint@8.57.0` → corregido en `10.17.0`.
- `eslint-config-next@14.2.4` / `@next/eslint-plugin-next` (vía `glob`, `minimatch`) → corregido en `16.5.3`.
- `typescript-eslint@7.16.0` y `@typescript-eslint/*` (vía `minimatch`) → corregido en `8.76.0`.

No se actualizaron para evitar una migración mayor de tooling no solicitada. Deben abordarse en una tarea específica.

---

## 6. Pendientes funcionales

- Implementar rutas y pantallas restantes (solo existe `/`).
- Backend/API/persistencia real y autenticación.
- Copilot real (hoy simulado).
- Tests y CI.
- Planificar migración mayor de Next.js, actualización de tooling dev y decisión sobre `zod`.

---

## 7. Conclusión

La base compila, pasa typecheck y lint, inicia en desarrollo y responde HTTP 200. Las correcciones de estabilización y las actualizaciones seguras dentro de la misma versión mayor (Next 14.2.35, PostCSS 8.5.35 con override) están aplicadas y verificadas. Las vulnerabilidades restantes están documentadas, no ocultas, y requieren decisiones de actualización mayor.
