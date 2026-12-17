import "./globals.css"
import type { Metadata } from "next"
import { Inter } from "next/font/google"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "SHARDOPS - Professional MU Online Server Management",
  description: "Platform for professionalizing, creating, and managing MU Online private servers with intelligent Copilot assistance",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es">
      <body className={`${inter.className} min-h-screen bg-background font-sans text-foreground antialiased`}>
        {children}
      </body>
    </html>
  )
}
