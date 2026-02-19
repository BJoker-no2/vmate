import { redirect } from "next/navigation"
import { Navbar } from "@/components/navbar"
import { createClient } from "@/lib/supabase/server"

export const dynamic = "force-dynamic"

export default async function AccountPage() {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) redirect("/login?next=/account")

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-10 lg:px-8">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-semibold">Account</h1>
            <p className="mt-1 text-sm text-muted-foreground">
              Signed in as {user.email ?? user.id}
            </p>
          </div>

          <form action="/auth/signout" method="post">
            <button
              type="submit"
              className="rounded-xl border border-border bg-secondary px-4 py-2 text-sm font-medium text-foreground hover:bg-secondary/80"
            >
              Sign out
            </button>
          </form>
        </div>

        <pre className="mt-6 overflow-auto rounded-xl border border-border bg-secondary/50 p-4 text-xs text-foreground">
          {JSON.stringify(user, null, 2)}
        </pre>
      </main>
    </div>
  )
}
