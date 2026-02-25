"use client"

import { useMemo } from "react"
import { usePathname } from "next/navigation"
import * as Dialog from "@radix-ui/react-dialog"

import { GoogleSignInButton } from "@/components/auth/google-sign-in-button"
import { GitHubSignInButton } from "@/components/auth/github-sign-in-button"

export function LoginDialog() {
  const pathname = usePathname()

  // Only allow relative paths we control.
  const nextPath = useMemo(() => {
    if (!pathname || !pathname.startsWith("/")) return "/"
    return pathname
  }, [pathname])

  return (
    <Dialog.Root>
      <Dialog.Trigger asChild>
        <button
          type="button"
          className="inline-flex items-center justify-center rounded-xl border border-border bg-secondary px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-secondary/80"
        >
          Login
        </button>
      </Dialog.Trigger>

      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm" />
        <Dialog.Content className="fixed left-1/2 top-1/2 z-50 w-[calc(100%-2rem)] max-w-md -translate-x-1/2 -translate-y-1/2 rounded-2xl border border-border bg-background p-6 shadow-xl">
          <Dialog.Title className="text-lg font-semibold">Sign in</Dialog.Title>
          <Dialog.Description className="mt-2 text-sm text-muted-foreground">
            Continue with Google to sign in securely.
          </Dialog.Description>

          <div className="mt-5 space-y-3">
            <GoogleSignInButton nextPath={nextPath} />
            <GitHubSignInButton nextPath={nextPath} />
          </div>

          <div className="mt-4 flex justify-end">
            <Dialog.Close asChild>
              <button
                type="button"
                className="rounded-xl px-3 py-2 text-sm text-muted-foreground hover:text-foreground"
              >
                Close
              </button>
            </Dialog.Close>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
