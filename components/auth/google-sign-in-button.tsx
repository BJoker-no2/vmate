"use client"

import { useState } from "react"
import { createClient } from "@/lib/supabase/client"

export function GoogleSignInButton({ nextPath = "/" }: { nextPath?: string }) {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  return (
    <div className="space-y-2">
      <button
        type="button"
        disabled={loading}
        className="inline-flex w-full items-center justify-center rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition-all hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60"
        onClick={async () => {
          setLoading(true)
          setError(null)
          try {
            const supabase = createClient()

            const redirectTo = `${window.location.origin}/auth/callback?next=${encodeURIComponent(
              nextPath
            )}`

            const { error: signInError } = await supabase.auth.signInWithOAuth({
              provider: "google",
              options: {
                redirectTo,
                // Force Google to show an auth UI again (account chooser / consent),
                // instead of silently reusing an existing Google session.
                queryParams: {
                  prompt: "select_account consent",
                },
              },
            })

            if (signInError) setError(signInError.message)
          } catch (e) {
            setError(e instanceof Error ? e.message : "Unknown error")
          } finally {
            setLoading(false)
          }
        }}
      >
        {loading ? "Redirecting..." : "Continue with Google"}
      </button>

      {error ? (
        <p className="text-sm text-destructive" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  )
}
