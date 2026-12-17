export function SupabaseSetupNotice() {
  return (
    <div className="mx-auto w-full max-w-2xl rounded-2xl border border-border bg-card p-8">
      <h2 className="text-xl font-semibold text-foreground">Configuración de Supabase pendiente</h2>
      <p className="mt-3 text-sm text-muted-foreground">
        La aplicación necesita conectarse a tu proyecto de Supabase para habilitar el registro, el inicio de sesión y la persistencia de proyectos MU Online.
      </p>
      <ol className="mt-5 list-decimal space-y-2 pl-5 text-sm text-muted-foreground">
        <li>
          Completa el archivo <code className="rounded bg-muted px-1.5 py-0.5 text-foreground">shardops-web/.env.local</code> con las credenciales públicas de tu proyecto.
        </li>
        <li>
          Define <code className="rounded bg-muted px-1.5 py-0.5 text-foreground">NEXT_PUBLIC_SUPABASE_URL</code> y{" "}
          <code className="rounded bg-muted px-1.5 py-0.5 text-foreground">NEXT_PUBLIC_SUPABASE_ANON_KEY</code>. Si utilizas publishable keys modernas, usa{" "}
          <code className="rounded bg-muted px-1.5 py-0.5 text-foreground">NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY</code>.
        </li>
        <li>
          Aplica la migración SQL ubicada en <code className="rounded bg-muted px-1.5 py-0.5 text-foreground">supabase/migrations/</code> en tu proyecto Supabase.
        </li>
        <li>Reinicia el servidor de desarrollo para cargar las variables de entorno.</li>
      </ol>
      <p className="mt-5 text-xs text-muted-foreground">
        Nunca utilices la clave <code className="rounded bg-muted px-1.5 py-0.5 text-foreground">service_role</code> en el navegador ni la incluyas en variables públicas.
      </p>
    </div>
  )
}
