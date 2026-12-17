import { Dashboard } from "@/components/dashboard"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "SHARDOPS - Dashboard",
  description: "Panel principal de gestión de servidor MU Online",
}

export default function HomePage() {
  return (
    <section>
      <h1 className="text-3xl font-bold text-foreground mb-2">
        SHARDOPS Dashboard
      </h1>
      <p className="text-muted-foreground mb-8">
        Bienvenido a tu panel de control. Configura tu proyecto, consulta el estado
        de preparación y trabaja con tu Copiloto inteligente.
      </p>
      <Dashboard />
    </section>
  )
}
