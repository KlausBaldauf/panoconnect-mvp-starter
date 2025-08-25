// components/NavBar.tsx
"use client"

import Link from "next/link"
import Image from "next/image"
import { usePathname } from "next/navigation"
import { useTheme } from "next-themes"
import ThemeToggle from "./ThemeToggle"

const NavItem = ({
  href,
  children,
}: {
  href: string
  children: React.ReactNode
}) => {
  const pathname = usePathname()
  const active = pathname === href
  return (
    <Link
      href={href}
      className={`text-sm transition-colors ${
        active
          ? "text-black dark:text-white font-semibold"
          : "text-gray-700 hover:text-black dark:text-gray-300 dark:hover:text-white"
      }`}
    >
      {children}
    </Link>
  )
}

export default function NavBar() {
  const { theme } = useTheme()

  return (
    <header className="sticky top-0 z-50 bg-white/80 dark:bg-gray-900/80 backdrop-blur border-b border-black/10 dark:border-white/10">
      <div className="container h-14 flex items-center justify-between">
        
        {/* Logo / Brand */}
        <Link href="/" className="flex items-center gap-2">
          <Image
            src={theme === "dark" ? "/logo-dark.svg" : "/logo-light.svg"}
            alt="360° Plattform"
            width={32}
            height={32}
            priority
          />
          <span className="font-semibold text-gray-900 dark:text-gray-100">
            360° Plattform
          </span>
        </Link>

        {/* Navigation Links */}
        <nav className="hidden sm:flex items-center gap-6">
          <NavItem href="/gallery">Galerie</NavItem>
          <NavItem href="/dashboard">Dashboard</NavItem>
          <NavItem href="/login">Login</NavItem>
          <ThemeToggle />
        </nav>

        {/* Mobile: nur Toggle */}
        <div className="sm:hidden">
          <ThemeToggle />
        </div>
      </div>
    </header>
  )
}
