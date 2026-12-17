"use client"

import { useState } from "react"
import { Brain, Send, ChevronDown, ChevronUp, Maximize2, Minimize2 } from "lucide-react"

type Message = {
  role: "user" | "copilot"
  content: string
}

const PREVIEW_RESPONSES = [
  "El Copilot todavía no está conectado a los datos del proyecto ni a módulos de análisis. Esta es una respuesta de demostración de la interfaz.",
  "La integración del Copilot con la información persistente del proyecto está pendiente. Por ahora no puedo analizar tus datos reales.",
  "Aún no tengo acceso a Readiness, tareas, finanzas ni mercado. Esta respuesta no utiliza información de tu proyecto.",
]

export function CopilotPanel() {
  const [minimized, setMinimized] = useState(false)
  const [focused, setFocused] = useState(false)
  const [message, setMessage] = useState("")
  const [messages, setMessages] = useState<Message[]>([])

  const sendMessage = () => {
    const trimmed = message.trim()
    if (!trimmed) return
    setMessages((prev) => [...prev, { role: "user", content: trimmed }])
    setMessage("")

    // Respuesta de vista preliminar: el Copilot aún no consulta datos reales.
    setTimeout(() => {
      const response = PREVIEW_RESPONSES[messages.length % PREVIEW_RESPONSES.length]
      setMessages((prev) => [...prev, { role: "copilot", content: response }])
    }, 300)
  }

  if (minimized) {
    return (
      <div className="fixed bottom-4 right-4 z-50 flex items-center gap-3 rounded-lg border border-border bg-card px-4 py-3 shadow-lg">
        <Brain className="w-5 h-5 text-primary" />
        <span className="text-sm font-medium text-foreground">SHARDOPS Copilot</span>
        <button
          type="button"
          onClick={() => setMinimized(false)}
          className="rounded-md p-1 transition-colors hover:bg-muted"
          aria-label="Expandir panel"
        >
          <ChevronUp className="w-4 h-4" />
        </button>
      </div>
    )
  }

  return (
    <div className={`fixed bottom-4 right-4 z-50 w-80 ${focused ? "sm:w-96" : ""} rounded-lg border border-border bg-card shadow-lg`}>
      <div className="flex items-center justify-between border-b border-border px-4 py-3">
        <div className="flex items-center gap-3">
          <Brain className="w-5 h-5 text-primary" />
          <div>
            <span className="font-medium text-foreground">SHARDOPS Copilot</span>
            <p className="text-[10px] uppercase tracking-wide text-muted-foreground">Vista preliminar · sin datos conectados</p>
          </div>
        </div>
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => setFocused((value) => !value)}
            className="rounded-md p-1 transition-colors hover:bg-muted"
            aria-label={focused ? "Restaurar panel" : "Enfocar panel"}
          >
            {focused ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
          </button>
          <button
            type="button"
            onClick={() => setMinimized(true)}
            className="rounded-md p-1 transition-colors hover:bg-muted"
            aria-label="Minimizar panel"
          >
            <ChevronDown className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className={`flex flex-col ${focused ? "h-[28rem]" : "h-80"}`}>
        <div className="flex-1 space-y-2 overflow-y-auto p-4">
          {messages.length === 0 ? (
            <p className="text-sm text-muted-foreground">
              El Copilot aún no está conectado a tus datos. Este panel es una vista preliminar de la interfaz.
            </p>
          ) : (
            messages.map((msg, index) => (
              <div
                key={index}
                className={`p-3 rounded-lg ${msg.role === "user" ? "bg-primary/10 text-primary" : "bg-secondary/10 text-secondary"} animate-fade-in-0`}
              >
                <p className="break-words text-sm">{msg.content}</p>
              </div>
            ))
          )}
        </div>

        <div className="border-t border-border p-3">
          <div className="flex gap-2">
            <input
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") sendMessage()
              }}
              placeholder="Escribe aquí o /comandos"
              className="flex-1 rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary placeholder:text-muted-foreground"
              aria-label="Mensaje del Copilot"
            />
            <button
              type="button"
              onClick={sendMessage}
              className="inline-flex items-center justify-center rounded-lg bg-primary px-3 py-2 text-primary-foreground transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              aria-label="Enviar mensaje"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
