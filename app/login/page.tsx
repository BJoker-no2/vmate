import Link from "next/link"
import { Navbar } from "@/components/navbar"
import { GoogleSignInButton } from "@/components/auth/google-sign-in-button"

export default function LoginPage({
  searchParams,
}: {
  searchParams: { next?: string }
}) {
  const nextPath = typeof searchParams.next === "string" ? searchParams.next : "/"

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="mx-auto w-full max-w-md flex-1 px-4 py-10 lg:px-8">
        <h1 className="text-2xl font-semibold">Sign in</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Use Google to sign in securely.
        </p>

        <div className="mt-6">
          <GoogleSignInButton nextPath={nextPath} />
        </div>

        <p className="mt-6 text-xs text-muted-foreground">
          By continuing, you agree to our{" "}
          <Link href="#" className="underline underline-offset-4">
            Terms
          </Link>{" "}
          and{" "}
          <Link href="#" className="underline underline-offset-4">
            Privacy Policy
          </Link>
          .
        </p>
      </main>
    </div>
  )
}
