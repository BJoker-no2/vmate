export default function AuthCodeErrorPage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-xl flex-col justify-center px-6 py-16">
      <h1 className="text-2xl font-semibold">Login failed</h1>
      <p className="mt-3 text-sm text-muted-foreground">
        We couldn't complete the sign-in flow. Please try again.
      </p>
    </main>
  )
}

