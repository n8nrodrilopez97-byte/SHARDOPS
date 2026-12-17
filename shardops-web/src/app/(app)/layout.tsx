import { redirect } from "next/navigation"
import { CopilotPanel } from "@/components/copilot-panel"
import { Sidebar } from "@/components/sidebar"
import { isSupabaseConfigured } from "@/lib/supabase/env"
import { createSupabaseServerClient } from "@/lib/supabase/server"

export const dynamic = "force-dynamic"

export default async function AppLayout({
  children,
}: {
  children: React.ReactNode
}) {
  if (!isSupabaseConfigured()) {
    return <main className="min-h-screen w-full px-6 py-8">{children}</main>
  }

  const supabase = createSupabaseServerClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect("/login")
  }

  const { data: profile } = await supabase
    .from("profiles")
    .select("display_name")
    .eq("id", user.id)
    .maybeSingle()

  const displayName = profile?.display_name || user.email?.split("@")[0] || "Usuario"

  return (
    <>
      <Sidebar displayName={displayName} email={user.email ?? ""} />
      <main className="ml-64 min-h-screen overflow-x-hidden">
        <CopilotPanel />
        <div className="w-full px-6 py-8">
          {children}
        </div>
      </main>
    </>
  )
}
