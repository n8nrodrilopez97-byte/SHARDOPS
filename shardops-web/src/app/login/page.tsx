import type { Metadata } from "next"
import { LoginForm } from "@/components/auth/login-form"
import { SupabaseSetupNotice } from "@/components/supabase-setup-notice"
import { isSupabaseConfigured } from "@/lib/supabase/env"

export const dynamic = "force-dynamic"

export const metadata: Metadata = {
  title: "SHARDOPS - Iniciar sesión",
  description: "Acceso a la plataforma SHARDOPS",
}

export default function LoginPage() {
  return (
    <main className="flex min-h-screen items-center justify-center px-4 py-12">
      {isSupabaseConfigured() ? <LoginForm /> : <SupabaseSetupNotice />}
    </main>
  )
}
