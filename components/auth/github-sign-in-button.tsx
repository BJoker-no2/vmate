"use client"

import { useState } from "react"
import { createClient } from "@/lib/supabase/client"

export function GitHubSignInButton({ nextPath = "/" }: { nextPath?: string }) {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  return (
    <div className="space-y-2">
      <button
        type="button"
        disabled={loading}
        className="inline-flex w-full items-center justify-center rounded-xl bg-secondary px-4 py-2.5 text-sm font-semibold text-foreground transition-all hover:bg-secondary/80 disabled:cursor-not-allowed disabled:opacity-60"
        onClick={async () => {
          setLoading(true)
          setError(null)
          try {
            const supabase = createClient()

            const redirectTo = `${window.location.origin}/auth/callback?next=${encodeURIComponent(
              nextPath
            )}`

            const { error: signInError } = await supabase.auth.signInWithOAuth({
              provider: "github",
              options: {
                redirectTo,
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
        {loading ? "Redirecting..." : "Continue with GitHub"}
      </button>

      {error ? (
        <p className="text-sm text-destructive" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  )
}

