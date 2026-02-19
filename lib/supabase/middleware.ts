import { createServerClient } from "@supabase/ssr"
import { NextResponse, type NextRequest } from "next/server"

export async function updateSession(request: NextRequest) {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

  if (!supabaseUrl || !supabaseAnonKey) {
    // Don't break the entire app if env isn't set yet (common during local setup).
    return NextResponse.next({ request })
  }

  let response = NextResponse.next({ request })

  const supabase = createServerClient(supabaseUrl, supabaseAnonKey, {
    cookies: {
      getAll() {
        return request.cookies.getAll()
      },
      setAll(cookiesToSet) {
        // Ensure downstream handlers see the updated cookies.
        cookiesToSet.forEach(({ name, value }) => {
          try {
            request.cookies.set(name, value)
          } catch {
            // Some Next.js versions expose immutable request cookies.
          }
        })

        response = NextResponse.next({ request })
        cookiesToSet.forEach(({ name, value, options }) => {
          response.cookies.set(name, value, options)
        })
      },
    },
  })

  // Refresh the auth session if needed.
  // (Supabase recommends calling getClaims() in middleware for SSR.)
  await supabase.auth.getClaims()

  return response
}

