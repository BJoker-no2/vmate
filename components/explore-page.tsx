"use client"

import { useState, useMemo } from "react"
import { CategoryTabs } from "@/components/category-tabs"
import { CharacterCard } from "@/components/character-card"
import { FeaturedBanner } from "@/components/featured-banner"
import { SortFilter } from "@/components/sort-filter"
import { characters } from "@/lib/characters"

const categoryMapping: Record<string, string[]> = {
  trending: [],
  romance: ["Romance", "Warm", "Sweet"],
  adventure: ["Adventure", "Fearless", "Adventurous"],
  fantasy: ["Fantasy", "Dreamy", "Nature"],
  school: ["School", "Academic", "Cheerful"],
  cute: ["Cute", "Sweet", "Cozy"],
  dark: ["Dark", "Gothic", "Fierce"],
  celestial: ["Celestial", "Angelic", "Curious"],
}

export function ExplorePage() {
  const [activeCategory, setActiveCategory] = useState("trending")
  const [sortBy, setSortBy] = useState("popular")

  const filteredCharacters = useMemo(() => {
    let filtered = [...characters]

    if (activeCategory !== "trending") {
      const tags = categoryMapping[activeCategory] || []
      filtered = filtered.filter((char) =>
        char.tags.some((tag) => tags.includes(tag))
      )
    }

    if (sortBy === "newest") {
      filtered = filtered.filter((c) => c.isNew).concat(filtered.filter((c) => !c.isNew))
    }

    return filtered
  }, [activeCategory, sortBy])

  return (
    <div className="flex flex-col gap-6">
      {/* Featured Banner */}
      <FeaturedBanner />

      {/* Category Tabs */}
      <CategoryTabs
        activeCategory={activeCategory}
        onCategoryChange={setActiveCategory}
      />

      {/* Sort & Filter */}
      <SortFilter
        totalCount={filteredCharacters.length}
        sortBy={sortBy}
        onSortChange={setSortBy}
      />

      {/* Character Grid */}
      {filteredCharacters.length > 0 ? (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:gap-5">
          {filteredCharacters.map((character) => (
            <CharacterCard key={character.id} character={character} />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-border bg-card py-20">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-secondary">
            <span className="text-2xl text-muted-foreground">?</span>
          </div>
          <p className="text-sm font-medium text-foreground">No characters found</p>
          <p className="text-xs text-muted-foreground">
            Try selecting a different category
          </p>
          <button
            onClick={() => setActiveCategory("trending")}
            className="mt-2 rounded-lg bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground transition-all hover:brightness-110"
          >
            View All
          </button>
        </div>
      )}

      {/* Load More */}
      {filteredCharacters.length > 0 && (
        <div className="flex justify-center pb-4">
          <button className="rounded-xl border border-border bg-secondary px-8 py-3 text-sm font-medium text-muted-foreground transition-all hover:border-primary/30 hover:text-foreground">
            Load More Characters
          </button>
        </div>
      )}
    </div>
  )
}
