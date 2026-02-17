import { Navbar } from "@/components/navbar"
import { ExplorePage } from "@/components/explore-page"
import { Footer } from "@/components/footer"

export default function Page() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 lg:px-8">
        <ExplorePage />
      </main>
      <Footer />
    </div>
  )
}
