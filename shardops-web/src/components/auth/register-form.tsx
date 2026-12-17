"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Loader2, UserPlus } from "lucide-react"
import { translateAuthError } from "@/lib/auth/errors"
import { createSupabaseBrowserClient } from "@/lib/supabase/client"

export function RegisterForm() {
  const router = useRouter()
  const [displayName, setDisplayName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError(null)
    setSuccess(null)

    if (displayName.trim().length < 2) {
      setError("El nombre visible debe tener al menos 2 caracteres.")
      return
    }
    if (displayName.trim().length > 120) {
      setError("El nombre visible no puede superar 120 caracteres.")
      return
    }
    if (!email.trim() || !email.includes("@")) {
      setError("Ingresa un correo electrónico válido.")
      return
    }
    if (password.length < 8) {
      setError("La contraseña debe tener al menos 8 caracteres.")
      return
    }
    if (password !== confirmPassword) {
      setError("Las contraseñas no coinciden.")
      return
    }

    setLoading(true)
    try {
      const supabase = createSupabaseBrowserClient()
      const { data, error: signUpError } = await supabase.auth.signUp({
        email: email.trim(),
        password,
        options: {
          data: { display_name: displayName.trim() },
          emailRedirectTo: `${window.location.origin}/auth/callback`,
        },
      })

      if (signUpError) {
        setError(translateAuthError(signUpError.message))
        return
      }

      if (data.session) {
        router.push("/")
        router.refresh()
        return
      }

      setSuccess(
        "Cuenta creada. Revisa tu correo electrónico para confirmar la cuenta antes de iniciar sesión."
      )
      setPassword("")
      setConfirmPassword("")
    } catch {
      setError("No se pudo conectar con Supabase. Revisa las variables de entorno.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="w-full max-w-md rounded-2xl border border-border bg-card p-8 shadow-lg">
      <div className="mb-6">
        <p className="text-sm font-semibold uppercase tracking-wider text-primary">SHARDOPS</p>
        <h1 className="mt-1 text-2xl font-bold text-foreground">Crear cuenta</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Regístrate para gestionar tu proyecto MU Online.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4" noValidate>
        <div>
          <label htmlFor="register-name" className="mb-1 block text-sm font-medium text-foreground">
            Nombre visible
          </label>
          <input
            id="register-name"
            type="text"
            autoComplete="name"
            value={displayName}
            onChange={(event) => setDisplayName(event.target.value)}
            disabled={loading}
            maxLength={120}
            className="w-full rounded-lg border border-border bg-background px-3 py-2 text-foreground focus:outline-none focus:ring-2 focus:ring-primary disabled:opacity-60"
            placeholder="Tu nombre o alias"
            required
          />
        </div>

        <div>
          <label htmlFor="register-email" className="mb-1 block text-sm font-medium text-foreground">
            Correo electrónico
          </label>
          <input
            id="register-email"
            type="email"
            autoComplete="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            disabled={loading}
            className="w-full rounded-lg border border-border bg-background px-3 py-2 text-foreground focus:outline-none focus:ring-2 focus:ring-primary disabled:opacity-60"
            placeholder="tu@correo.com"
            required
          />
        </div>

        <div>
          <label htmlFor="register-password" className="mb-1 block text-sm font-medium text-foreground">
            Contraseña
          </label>
          <input
            id="register-password"
            type="password"
            autoComplete="new-password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            disabled={loading}
            className="w-full rounded-lg border border-border bg-background px-3 py-2 text-foreground focus:outline-none focus:ring-2 focus:ring-primary disabled:opacity-60"
            placeholder="Mínimo 8 caracteres"
            required
          />
        </div>

        <div>
          <label htmlFor="register-confirm" className="mb-1 block text-sm font-medium text-foreground">
            Confirmar contraseña
          </label>
          <input
            id="register-confirm"
            type="password"
            autoComplete="new-password"
            value={confirmPassword}
            onChange={(event) => setConfirmPassword(event.target.value)}
            disabled={loading}
            className="w-full rounded-lg border border-border bg-background px-3 py-2 text-foreground focus:outline-none focus:ring-2 focus:ring-primary disabled:opacity-60"
            placeholder="Repite la contraseña"
            required
          />
        </div>

        {error && (
          <p role="alert" className="rounded-lg border border-error/40 bg-error/10 px-3 py-2 text-sm text-error">
            {error}
          </p>
        )}

        {success && (
          <p role="status" className="rounded-lg border border-secondary/40 bg-secondary/10 px-3 py-2 text-sm text-secondary">
            {success}
          </p>
        )}

        <button
          type="submit"
          disabled={loading}
          className="flex w-full items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <UserPlus className="h-4 w-4" />}
          {loading ? "Creando cuenta..." : "Registrarse"}
        </button>
      </form>

      <p className="mt-6 text-center text-sm text-muted-foreground">
        ¿Ya tienes cuenta?{" "}
        <Link href="/login" className="font-medium text-secondary hover:underline">
          Iniciar sesión
        </Link>
      </p>
    </div>
  )
}
