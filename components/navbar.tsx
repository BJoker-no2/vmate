import { createClient } from "@/lib/supabase/server"
import { NavbarClient } from "@/components/navbar-client"

export async function Navbar() {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  return <NavbarClient user={user} />
}

