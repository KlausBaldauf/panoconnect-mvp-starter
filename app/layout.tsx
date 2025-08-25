// app/layout.tsx
import "./globals.css"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import NavBar from "@/components/NavBar"
import ThemeProvider from "@/components/ThemeProvider"

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" })

export const metadata: Metadata = {
  title: "360° Plattform",
  description: "Deine 360° Plattform – MVP",
  icons: {
    icon: "/favicon.ico",      // Browser-Tab
    shortcut: "/favicon.ico",  // Fallback
    apple: "/logo-app.png",    // iOS/Apple Touch Icon
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="de" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider>
          <NavBar />
          <main className="container mx-auto px-4 py-10">{children}</main>
        </ThemeProvider>
      </body>
    </html>
  )
}
