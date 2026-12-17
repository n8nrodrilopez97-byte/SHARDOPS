import Link from "next/link"
import {
  LayoutDashboard,
  User,
  Archive,
  BarChart3,
  Folder,
  TrendingUp,
  Settings,
  LogOut,
} from "lucide-react"

const navItems = [
  { icon: LayoutDashboard, label: "Dashboard", href: "/", enabled: true },
  { icon: User, label: "Mi Proyecto", href: "/project", enabled: false },
  { icon: Archive, label: "Lifecycle", href: "/lifecycle", enabled: false },
  { icon: BarChart3, label: "Planificación", href: "/planning", enabled: false },
  { icon: Folder, label: "Inteligencia", href: "/intelligence", enabled: false },
  { icon: TrendingUp, label: "Market", href: "/market", enabled: false },
  { icon: Settings, label: "Finanzas", href: "/finances", enabled: false },
  { icon: LogOut, label: "Salir", href: "/login", enabled: false },
]

export function Sidebar() {
  const itemClasses =
    "flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"

  return (
    <aside className="fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r border-border bg-background pt-2">
      <div className="flex h-14 items-center px-6">
        <div>
          <h2 className="text-xl font-bold text-foreground">SHARDOPS</h2>
          <p className="text-xs text-muted-foreground">v1.0</p>
        </div>
      </div>

      <nav className="flex flex-1 flex-col space-y-1 px-3">
        {navItems.map((item) => {
          const Icon = item.icon

          if (item.enabled) {
            return (
              <Link
                key={item.label}
                href={item.href}
                aria-current="page"
                className={`${itemClasses} bg-primary/20 text-primary`}
              >
                <Icon className="h-4 w-4 shrink-0" />
                <span>{item.label}</span>
              </Link>
            )
          }

          return (
            <button
              key={item.label}
              type="button"
              disabled
              title="Próximamente"
              className={`${itemClasses} cursor-not-allowed text-muted-foreground opacity-60`}
            >
              <Icon className="h-4 w-4 shrink-0" />
              <span>{item.label}</span>
            </button>
          )
        })}
      </nav>
    </aside>
  )
}
