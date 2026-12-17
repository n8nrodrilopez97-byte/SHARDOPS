import type { Metadata } from "next"
import { RegisterForm } from "@/components/auth/register-form"
import { SupabaseSetupNotice } from "@/components/supabase-setup-notice"
import { isSupabaseConfigured } from "@/lib/supabase/env"

export const dynamic = "force-dynamic"

export const metadata: Metadata = {
  title: "SHARDOPS - Crear cuenta",
  description: "Registro en la plataforma SHARDOPS",
}

export default function RegisterPage() {
  return (
    <main className="flex min-h-screen items-center justify-center px-4 py-12">
      {isSupabaseConfigured() ? <RegisterForm /> : <SupabaseSetupNotice />}
    </main>
  )
}
