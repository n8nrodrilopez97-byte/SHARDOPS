# Supabase — SHARDOPS

## Variables de entorno

En `shardops-web/.env.local` (no se versiona):

```env
NEXT_PUBLIC_SUPABASE_URL=https://<project-ref>.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=<anon-key-o-publishable-key>
```

También se admite `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` si el proyecto usa publishable keys modernas (`sb_publishable_...`) en lugar de la anon key legacy:

```env
NEXT_PUBLIC_SUPABASE_URL=https://<project-ref>.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=sb_publishable_...
```

Nunca usar `service_role`/`sb_secret_...` en el navegador ni en variables `NEXT_PUBLIC_*`.

## Migraciones

Archivos versionados en `supabase/migrations/`:

1. `20261217000000_initial_profiles_projects.sql`: tablas `profiles` y `projects`, índices, triggers, backfill de perfiles y políticas RLS.
2. `20261217000001_optimize_rls_policies.sql`: políticas RLS con `(select auth.uid())` para evitar reevaluación por fila.
3. `20261217000002_grant_service_role.sql`: privilegios de administración para `service_role` (solo servidor).

Estado verificado en el proyecto Supabase de SHARDOPS: las tres migraciones están aplicadas (PostgreSQL 17.12). Los advisors de seguridad y rendimiento no reportan problemas.

Aplicar con Supabase CLI desde `shardops-web/`:

```bash
npx supabase login
npx supabase link --project-ref <project-ref>
npx supabase db push
```

O bien abrir el SQL Editor del proyecto Supabase y ejecutar los archivos en orden.

La migración usa características estándar de PostgreSQL 15+ (ADR-007) y fue verificada en PostgreSQL 17.12.

## Configuración de Supabase Auth verificada (17/12/2026)

Estado observado en el proyecto SHARDOPS:

| Ajuste | Valor actual | Acción requerida |
|---|---|---|
| Email/Password | Habilitado | Ninguna |
| Registro público (`disable_signup`) | Habilitado | Ninguna |
| Confirmación de correo (`mailer_autoconfirm`) | Activa (`false`) | Ninguna; no desactivar |
| Google / anónimos | Deshabilitados | Ninguna |
| Site URL | `http://localhost:3000` | Correcto para desarrollo; cambiar a `https://<dominio>` en producción |
| Redirect URLs (`uri_allow_list`) | `http://localhost:3000/auth/callback` | Correcto para desarrollo; agregar `https://<dominio>/auth/callback` en producción |

### URLs a configurar en Authentication → URL Configuration

- **Desarrollo local**
  - Site URL: `http://localhost:3000`
  - Redirect URL: `http://localhost:3000/auth/callback`
- **Producción** (sustituir `<dominio>` por el dominio real)
  - Site URL: `https://<dominio>`
  - Redirect URL: `https://<dominio>/auth/callback`

> El registro y la confirmación de correo fueron completados por el usuario en desarrollo con esta configuración. Al desplegar, agregar la Redirect URL de producción para que el enlace de confirmación siga llegando a `/auth/callback`.

### SMTP y confirmación de correo

La UI de registro envía `emailRedirectTo: <origen>/auth/callback` y muestra el mensaje de revisar el correo. El alta y la confirmación de correo fueron verificadas por el usuario en desarrollo; `auth.users` registra la cuenta confirmada. Para producción se recomienda configurar SMTP propio. El callback `/auth/callback` también se verificó con `token_hash` generado por Admin API.

## Verificación realizada

- Pruebas API reales: 35/35 checks (login, refresh, logout, trigger de perfil, CRUD de proyecto, constraints, `anon` sin acceso, aislamiento RLS bidireccional A/B, intento de transferencia de propiedad rechazado, perfil ajeno protegido).
- Pruebas E2E de UI con Playwright/Chrome contra build de producción: 16/16 checks de cierre (protección de rutas, login, estado vacío, crear/editar/eliminar con recarga, logout/login con persistencia, aislamiento entre usuarios, callback válido e inválido, limpieza selectiva). Los datos reales del usuario no se modificaron.

## Verificación manual de RLS

Con dos usuarios autenticados A y B (por ejemplo, dos cuentas creadas desde `/register`):

1. A crea un proyecto desde el Dashboard.
2. B inicia sesión: no debe ver el proyecto de A.
3. B no puede editar ni eliminar el proyecto de A (las políticas RLS lo bloquean; la UI no ofrece esos IDs).
4. A puede leer, editar y eliminar su propio proyecto.
5. Sin sesión, las rutas privadas redirigen a `/login`.

Prueba directa con la API REST usando la clave pública (anon/publishable) y el access token de B:

```bash
curl "https://<project-ref>.supabase.co/rest/v1/projects?select=*" \
  -H "apikey: <clave-publica>" \
  -H "Authorization: Bearer <access-token-de-B>"
```

El resultado debe contener únicamente proyectos de B (ninguno de A).
