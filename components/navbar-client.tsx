"use client"

import { useState } from "react"
import Link from "next/link"
import type { User } from "@supabase/supabase-js"
import { Search, Menu, X, Sparkles, Crown } from "lucide-react"
import { LoginDialog } from "@/components/auth/login-dialog"

const navLinks = [
  { label: "Explore", href: "/", active: true },
  { label: "Create", href: "#" },
  { label: "Community", href: "#" },
  { label: "Pricing", href: "#" },
]

function getAvatarLetter(user: User | null) {
  const seed = user?.email ?? user?.id ?? ""
  const letter = seed.trim().slice(0, 1).toUpperCase()
  return letter || "V"
}

export function NavbarClient({ user }: { user: User | null }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [searchFocused, setSearchFocused] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-border/50 bg-background/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 lg:px-8">
        {/* Logo */}
        <Link href="/" className="flex shrink-0 items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
            <Sparkles className="h-4 w-4 text-primary-foreground" />
          </div>
          <span className="text-lg font-bold text-foreground">
            VMate<span className="text-primary">AI</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className={`rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
                link.active
                  ? "bg-secondary text-foreground"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Search + Actions */}
        <div className="flex items-center gap-3">
          <div
            className={`hidden items-center gap-2 rounded-xl border px-3 py-2 transition-all sm:flex ${
              searchFocused
                ? "border-primary/50 bg-secondary ring-1 ring-primary/20"
                : "border-border bg-secondary/50"
            }`}
          >
            <Search className="h-4 w-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search characters..."
              className="w-32 bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none lg:w-48"
              onFocus={() => setSearchFocused(true)}
              onBlur={() => setSearchFocused(false)}
            />
          </div>

          <button className="hidden items-center gap-1.5 rounded-xl bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition-all hover:brightness-110 md:flex">
            <Crown className="h-3.5 w-3.5" />
            Upgrade
          </button>

          <div className="hidden md:block">
            {user ? (
              <form action="/auth/signout" method="post">
                <button
                  type="submit"
                  className="inline-flex items-center justify-center rounded-xl border border-border bg-secondary px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-secondary/80"
                >
                  Logout
                </button>
              </form>
            ) : (
              <LoginDialog />
            )}
          </div>

          <Link
            href="/account"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-secondary text-foreground transition-colors hover:bg-secondary/80"
            aria-label="Account"
          >
            <div className="h-5 w-5 rounded-full bg-primary/30 text-[10px] font-bold leading-5 text-primary">
              {getAvatarLetter(user)}
            </div>
          </Link>

          {/* Mobile Menu Toggle */}
          <button
            className="flex h-9 w-9 items-center justify-center rounded-lg text-foreground md:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="border-t border-border bg-background px-4 py-4 md:hidden">
          <nav className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className={`rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                  link.active
                    ? "bg-secondary text-foreground"
                    : "text-muted-foreground hover:text-foreground"
                }`}
                onClick={() => setMobileMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}

            {user ? (
              <form
                action="/auth/signout"
                method="post"
                onSubmit={() => setMobileMenuOpen(false)}
              >
                <button
                  type="submit"
                  className="rounded-lg px-3 py-2.5 text-left text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
                >
                  Logout
                </button>
              </form>
            ) : (
              <Link
                href="/login"
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
                onClick={() => setMobileMenuOpen(false)}
              >
                Login
              </Link>
            )}

            <Link
              href="/account"
              className="rounded-lg px-3 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
              onClick={() => setMobileMenuOpen(false)}
            >
              Account
            </Link>
          </nav>

          <div className="mt-3 flex items-center gap-2 rounded-xl border border-border bg-secondary/50 px-3 py-2">
            <Search className="h-4 w-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search characters..."
              className="w-full bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
            />
          </div>

          <button className="mt-3 flex w-full items-center justify-center gap-1.5 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition-all hover:brightness-110">
            <Crown className="h-3.5 w-3.5" />
            Upgrade to Pro
          </button>
        </div>
      )}
    </header>
  )
}

