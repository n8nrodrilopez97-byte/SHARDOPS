# SHARDOPS — Auditoría técnica y cierre del primer incremento

**Fecha:** 17 de diciembre de 2026  
**Alcance:** base web `shardops-web` (Next.js + TypeScript) e integración Supabase (auth, confirmación de correo, proyectos MU Online y RLS).

> Refleja el estado verificado contra el proyecto Supabase real. Las pruebas se hicieron con cuentas y datos claramente identificados como de prueba; el usuario y su proyecto reales no se modificaron ni eliminaron.

---

## 1. Estado real de la aplicación

| Área | Estado real |
|---|---|
| Compilación / arranque | ✅ Typecheck, lint, build y `next start` OK |
| Integración Supabase | ✅ `@supabase/supabase-js@2.120.1` + `@supabase/ssr@0.12.7`, clientes navegador/servidor/middleware |
| PostgreSQL Supabase | ✅ Proyecto activo, PostgreSQL 17.12.0.009 (compatible con 15+ de ADR-007) |
| Migraciones | ✅ 3 migraciones aplicadas (`20261217000000`, `...001`, `...002`); advisors security/performance sin hallazgos |
| Registro y confirmación de correo | ✅ Completados por el usuario desde la UI; `auth.users` confirma la cuenta. Redirect URL de desarrollo configurada |
| Autenticación | ✅ Login, logout, callback (PKCE/`token_hash`), middleware y sesión persistente |
| Persistencia de sesión | ✅ Verificada tras recargar, cerrar sesión y volver a iniciar sesión |
| Proyectos MU Online | ✅ Crear/leer/editar/eliminar desde Dashboard contra PostgreSQL; verificado en API y UI |
| Persistencia de proyectos | ✅ Verificada tras recarga y nuevo login |
| Aislamiento RLS | ✅ Verificado con dos cuentas de prueba independientes: sin lectura, edición, borrado ni inserción a nombre ajeno |
| Datos reales del usuario | ✅ Intactos: 1 cuenta confirmada, 1 perfil y 1 proyecto; hash de filas idéntico antes y después de las pruebas |
| Dashboard | ✅ Proyecto real persistido; Readiness y Tareas siguen como marcadores pendientes |
| Copilot | ⚠️ Solo UI con respuestas de demostración; no analiza datos reales |
| Sidebar | ✅ Usuario/email + logout; solo Dashboard activo, resto "Próximamente" |
| Tests automatizados del repo | ❌ No existen (sin script `test` ni archivos de prueba); se usaron scripts E2E temporales externos |

### Configuración de Supabase Auth verificada

| Ajuste | Valor actual |
|---|---|
| Email/Password | Habilitado |
| Registro público (`disable_signup`) | Habilitado |
| Confirmación de correo (`mailer_autoconfirm`) | Activa (`false`) |
| Google / anónimos | Deshabilitados |
| Site URL (desarrollo) | `http://localhost:3000` |
| Redirect URL (desarrollo) | `http://localhost:3000/auth/callback` |

Para producción faltan `https://<dominio>` como Site URL y `https://<dominio>/auth/callback` como Redirect URL.

---

## 2. Implementación realizada

### Clientes y sesión

- `src/lib/supabase/env.ts`: lee `NEXT_PUBLIC_SUPABASE_URL` y clave pública (`NEXT_PUBLIC_SUPABASE_ANON_KEY` o `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`).
- `src/lib/supabase/client.ts`: cliente de navegador basado en cookies.
- `src/lib/supabase/server.ts`: cliente de servidor basado en cookies.
- `src/lib/supabase/middleware.ts` + `src/middleware.ts`: refresco/validación de sesión (`getUser`) y protección de rutas privadas.
- `src/app/auth/callback/route.ts`: intercambio de código PKCE y verificación de `token_hash` OTP, con redirección interna segura.

### Autenticación

- `src/app/login/page.tsx` + `src/components/auth/login-form.tsx`: login, estados de carga y errores traducidos.
- `src/app/register/page.tsx` + `src/components/auth/register-form.tsx`: registro con nombre visible, confirmación de contraseña y mensaje de verificación por correo.
- `src/components/logout-button.tsx`: cierre de sesión en Sidebar.
- `src/lib/auth/errors.ts`: traducción de errores de Supabase Auth.
- `src/components/supabase-setup-notice.tsx`: aviso de configuración pendiente.

### Dashboard y proyectos

- `src/app/layout.tsx`: layout raíz.
- `src/app/(app)/layout.tsx`: protección de servidor, Sidebar, Copilot y perfil.
- `src/app/(app)/page.tsx`: obtiene usuario, perfil y proyectos reales (filtro `owner_id` + RLS).
- `src/components/dashboard.tsx`: proyecto real, etapa y actividad; Readiness/Tareas como pendientes explícitos.
- `src/components/project-manager.tsx`: alta, edición (nombre/descripción/etapa), eliminación, estados de carga y errores.
- `src/lib/types.ts`: tipos y etapas del proyecto.
- `src/lib/projects/schema.ts`: validación con Zod (versión existente `3.23.8`).
- `src/lib/projects/actions.ts`: Server Actions con validación, usuario autenticado y consultas filtradas por propietario; límite MVP de un proyecto por cuenta en aplicación.
- `src/components/sidebar.tsx` y `src/components/copilot-panel.tsx`: adaptados a sesión y condición de vista previa.
- Eliminado `src/app/page.tsx` anterior (sustituido por `src/app/(app)/page.tsx`).

### Base de datos (aplicada en Supabase)

1. `20261217000000_initial_profiles_projects.sql`
   - `public.profiles`: `id` → `auth.users` (`on delete cascade`), `display_name`, `created_at`, `updated_at`.
   - `public.projects`: UUID, `owner_id` → `profiles`, `name`, `slug`, `game` (default `MU Online`), `description`, `status`, fechas, unicidad `(owner_id, slug)`; admite varios proyectos por usuario.
   - Índices por `owner_id` y `(owner_id, updated_at desc)`.
   - Triggers `updated_at`, `handle_new_user` (crea perfil al registrarse; backfill de usuarios existentes).
   - RLS habilitado; `anon` sin privilegios; `authenticated` solo operaciones propias; `projects` CRUD completo solo al propietario.
   - Revocación de EXECUTE directo sobre funciones de trigger.
2. `20261217000001_optimize_rls_policies.sql`
   - Políticas con `(select auth.uid())` para evaluar el UID una vez por consulta.
3. `20261217000002_grant_service_role.sql`
   - `ALL` sobre ambas tablas para `service_role` (uso administrativo solo en servidor; no expuesto al navegador).

- `supabase/README.md`: variables, migraciones, configuración Auth y verificación RLS.
- `.env.example` versionable; `.env.local` local configurado por el usuario (ignorado); `**/supabase/.temp/` ignorado.

### Dependencias agregadas

- `@supabase/supabase-js@2.120.1`
- `@supabase/ssr@0.12.7`
- Sin claves `service_role`/secretas en código, variables públicas ni Git.

---

## 3. Seguridad y RLS auditados

- RLS habilitado en las dos tablas públicas: `profiles` y `projects`.
- Políticas vigentes (7):
  - `profiles_select_own`, `profiles_insert_own`, `profiles_update_own` con `auth.uid() = id`.
  - `projects_select_own`, `projects_insert_own`, `projects_update_own`, `projects_delete_own` con `auth.uid() = owner_id`.
- `anon`: sin privilegios sobre las tablas; lectura e inserción rechazadas (HTTP 401).
- `authenticated`: solo SELECT/INSERT/UPDATE de su perfil y CRUD de sus proyectos; sin DELETE en `profiles` ni TRUNCATE.
- `service_role`: solo uso administrativo en servidor/Admin API; no aparece en código de la aplicación ni en variables `NEXT_PUBLIC_*`.
- Relaciones y restricciones:
  - `profiles.id → auth.users.id ON DELETE CASCADE`.
  - `projects.owner_id → profiles.id ON DELETE CASCADE`.
  - UNIQUE `(owner_id, slug)`; CHECK de nombre, slug, descripción, juego y etapas.
- Funciones de trigger con `search_path = ''`; `handle_new_user` es `SECURITY DEFINER` y sin EXECUTE para `anon`/`authenticated`.
- Pruebas de ataque cruzado con A y B:
  - B no lee, edita ni elimina el proyecto de A.
  - B no crea un proyecto a nombre de A.
  - B no transfiere la propiedad de su proyecto a A.
  - B no modifica ni suplanta el perfil de A.
- Los datos reales del usuario se mantuvieron intactos: hash de `profiles` y `projects` reales idéntico antes/después y 0 cuentas de prueba restantes.

---

## 4. Verificaciones ejecutadas (17/12/2026)

| Comando / prueba | Resultado |
|---|---|
| `npm run typecheck` | ✅ Exit 0, sin errores |
| `npm run lint` | ✅ Exit 0, sin warnings ni errores |
| Tests del repositorio | ⚠️ No existen: `package.json` no define script `test` ni hay archivos `*.test.*`/`*.spec.*` |
| `npm run build` | ✅ Exit 0 con Next 14.2.35; rutas dinámicas `/`, `/login`, `/register`, `/auth/callback`; middleware 89.3 kB |
| `npm run start` | ✅ `/` sin sesión → 307 `/login`; `/login` → 200 |
| Pruebas API reales (script temporal) | ✅ **35/35** checks: auth password/refresh/logout, trigger profile y `updated_at`, CRUD proyecto, CHECK de etapa, anon 401, aislamiento RLS bidireccional A/B, transferencia de propiedad rechazada, perfil ajeno protegido, limpieza selectiva |
| Pruebas E2E UI (Playwright/Chrome, script temporal de cierre) | ✅ **16/16** checks: protección de rutas, login, estado vacío, crear/editar/eliminar con recarga, logout/login con persistencia, aislamiento B, callback `token_hash` válido e inválido, sin errores JS no capturados, limpieza selectiva |
| Registro y confirmación de correo | ✅ Completados por el usuario en la UI; `auth.users` confirma la cuenta |
| Configuración Auth (Management API) | ✅ Site URL `http://localhost:3000`; Redirect URL `http://localhost:3000/auth/callback`; confirmación activa; email/signup habilitados |
| Seguridad DB (constraints, grants, triggers) | ✅ FKs con `on delete cascade`, CHECK/UNIQUE, RLS activo, `anon` sin privilegios, `authenticated` solo lo propio, funciones de trigger solo ejecutables por `postgres` |
| Migraciones / advisors | ✅ 3 migraciones aplicadas; `db advisors` security y performance: “No issues found” |
| Datos reales | ✅ 1 cuenta confirmada, 1 perfil y 1 proyecto; hashes sin cambios |
| Limpieza de datos de prueba | ✅ 0 cuentas de prueba restantes |
| `npm audit` | ⚠️ Exit 1: 16 vulnerabilidades (1 crítica, 7 altas, 8 moderadas) |

---

## 5. Vulnerabilidades pendientes y motivo

### Producción (2)

1. **`next@14.2.35` — crítica.** Afecta a `next <= 15.5.28`. No hay parche en 14.x; requiere salto mayor a `next@16.5.3` (o evaluar 15.5.31). No se migró para no introducir un cambio mayor no solicitado.
2. **`zod@3.23.8` — alta.** Afecta a `< 4.6.6`; el parche es `zod@4.6.7` (mayor). Se usa en validación de proyectos; alternativa: migrar a Zod 4 con pruebas o reemplazar la validación.

### Desarrollo (14: 8 moderadas, 6 altas)

Cadena `eslint@8.57.0`, `eslint-config-next@14.2.4`/`@next/eslint-plugin-next` y `typescript-eslint@7.16.0`; parches solo en versiones mayores (eslint 10, eslint-config-next 16, typescript-eslint 8). No entran en el bundle de producción.

---

## 6. Pendientes

- Configurar Site URL y Redirect URL de producción: `https://<dominio>` y `https://<dominio>/auth/callback`.
- Configurar SMTP propio para producción (el registro de desarrollo ya funcionó con la configuración actual).
- Completar Readiness real, tareas persistentes, resto de secciones, Copilot con datos reales, tests automatizados/CI.
- Actualizaciones mayores de seguridad pendientes (Next 16.x, Zod 4.x, tooling).

---

## 7. Conclusión

El primer incremento funcional queda cerrado técnicamente: Supabase conectado, autenticación real con confirmación de correo, sesión persistente, creación/edición/eliminación de proyectos MU Online persistidos en PostgreSQL y aislamiento RLS verificado con cuentas de prueba. El usuario y su proyecto reales permanecieron intactos. La base compila, pasa typecheck/lint/build y arranca en producción.

**Commit de cierre:** `feat: implement Supabase authentication and project persistence`  
**Push:** no realizado (pendiente de autorización).
