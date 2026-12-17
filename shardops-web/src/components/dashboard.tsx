"use client"

import { useState, useEffect } from "react"
import { LayoutDashboard, Clock, Folder, Calendar } from "lucide-react"

type Priority = "alta" | "media" | "baja"

type Task = {
  id: string
  title: string
  priority: Priority
  completed: boolean
}

type StageEntry = {
  stage: string
  date: string
  changedBy: string
}

const priorityClasses: Record<Priority, string> = {
  alta: "bg-error/20 text-error",
  media: "bg-warning/20 text-warning",
  baja: "bg-success/20 text-success",
}

export function Dashboard() {
  const [readiness] = useState(72)
  const [stage, setStage] = useState<string>("Ideación")
  const [tasks, setTasks] = useState<Task[]>([])
  const [stageHistory, setStageHistory] = useState<StageEntry[]>([])
  const [newTask, setNewTask] = useState("")

  useEffect(() => {
    // Simulate loading project data
    const mockTasks: Task[] = [
      { id: "t-001", title: "Ajustar rates de economía", priority: "alta", completed: false },
      { id: "t-002", title: "Definir proveedor y versión", priority: "alta", completed: false },
      { id: "t-003", title: "Configurar backup automático", priority: "media", completed: true },
    ]
    setTasks(mockTasks)

    const mockStageHistory: StageEntry[] = [
      { stage: "Ideación", date: "2026-12-01", changedBy: "Fundador" },
      { stage: "Validación", date: "2026-12-05", changedBy: "Fundador" },
      { stage: "Planificación", date: "2026-12-10", changedBy: "Fundador" },
    ]
    setStageHistory(mockStageHistory)
  }, [])

  const pendingTasks = tasks.filter((task) => !task.completed).length

  const addTask = () => {
    const title = newTask.trim()
    if (!title) return
    setTasks((prev) => [
      ...prev,
      { id: `t-${Date.now()}`, title, priority: "media", completed: false },
    ])
    setNewTask("")
  }

  const stages = ["Ideación", "Validación", "Planificación", "Desarrollo", "Preparación", "Lanzamiento", "Operación y Crecimiento"]

  return (
    <section className="space-y-6">
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {/* Readiness Card */}
        <div className="rounded-2xl bg-card p-6 border border-border">
          <div className="flex items-baseline gap-2">
            <LayoutDashboard className="w-8 h-8 text-primary" />
            <div>
              <p className="text-sm text-muted-foreground">Readiness Score</p>
              <p className="text-3xl font-bold text-primary">{readiness}</p>
              <p className="text-xs text-muted-foreground">/ 100</p>
            </div>
          </div>
          <div className="mt-4 h-2 w-full bg-muted rounded-full overflow-hidden">
            <div className="h-full bg-gradient-to-r from-primary to-secondary rounded-full transition-all duration-700" style={{ width: `${readiness}%` }}></div>
          </div>
          <p className="text-xs text-muted-foreground mt-2">Evaluación detallada por áreas</p>
        </div>

        {/* Stage Card */}
        <div className="rounded-2xl bg-card p-6 border border-border">
          <div className="flex items-baseline gap-2">
            <Clock className="w-8 h-8 text-secondary" />
            <div>
              <p className="text-sm text-muted-foreground">Etapa Actual</p>
              <p className="text-xl font-bold text-foreground">{stage}</p>
            </div>
          </div>
          <div className="mt-4">
            <select
              value={stage}
              onChange={(e) => setStage(e.target.value)}
              className="mt-2 block w-full rounded-lg border border-border bg-background px-3 py-2 text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            >
              {stages.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Tasks Card */}
        <div className="rounded-2xl bg-card p-6 border border-border">
          <div className="flex items-baseline gap-2">
            <Folder className="w-8 h-8 text-secondary" />
            <div>
              <p className="text-sm text-muted-foreground">Tareas Pendientes</p>
              <p className="text-xl font-bold text-secondary">{pendingTasks}</p>
            </div>
          </div>
          <ul className="mt-4 space-y-2">
            {tasks.map((task) => (
              <li key={task.id} className={`flex items-center gap-3 px-3 py-2 rounded-lg ${task.completed ? "bg-secondary/20 text-secondary/80 line-through" : "hover:bg-primary/5 transition-colors"}`}>
                <span className="flex-1">{task.title}</span>
                <span className={`px-2 py-1 text-xs rounded ${priorityClasses[task.priority]}`}>{task.priority}</span>
                {!task.completed && (
                  <button
                    type="button"
                    onClick={() => setTasks((prev) => prev.map((t) => (t.id === task.id ? { ...t, completed: true } : t)))}
                    className="cursor-pointer text-xs text-primary underline underline-offset-2"
                    aria-label={`Completar tarea ${task.title}`}
                  >
                    ✓
                  </button>
                )}
              </li>
            ))}
          </ul>
          <div className="mt-4 pt-4 border-t border-border">
            <p className="text-xs text-muted-foreground">Añadir nueva tarea</p>
            <input
              value={newTask}
              onChange={(e) => setNewTask(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") addTask()
              }}
              className="w-full border border-border bg-background rounded-lg px-3 py-2 text-foreground focus:outline-none focus:ring-2 focus:ring-primary placeholder:text-muted-foreground"
              placeholder="Escribe una tarea y pulsa Enter..."
              aria-label="Nueva tarea"
            />
          </div>
        </div>
      </div>

      {/* Stage History */}
      <div className="rounded-2xl bg-card p-6 border border-border">
        <h3 className="font-semibold text-foreground mb-4">Historial de Etapas</h3>
        <div className="space-y-3">
          {stageHistory.map((entry, index) => (
            <div key={index} className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-primary/5 transition-colors">
              <Calendar className="w-4 h-4 shrink-0 text-secondary" />
              <div>
                <p className="font-medium text-foreground">{entry.stage}</p>
                <p className="text-xs text-muted-foreground">por {entry.changedBy} el {entry.date}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
