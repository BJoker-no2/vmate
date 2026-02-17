"use client"

import { SlidersHorizontal, ArrowUpDown } from "lucide-react"

interface SortFilterProps {
  totalCount: number
  sortBy: string
  onSortChange: (sort: string) => void
}

export function SortFilter({ totalCount, sortBy, onSortChange }: SortFilterProps) {
  return (
    <div className="flex items-center justify-between gap-4">
      <p className="text-sm text-muted-foreground">
        <span className="font-semibold text-foreground">{totalCount}</span> characters found
      </p>
      <div className="flex items-center gap-2">
        <button
          onClick={() =>
            onSortChange(sortBy === "popular" ? "newest" : "popular")
          }
          className="flex items-center gap-1.5 rounded-lg border border-border bg-secondary px-3 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowUpDown className="h-3.5 w-3.5" />
          {sortBy === "popular" ? "Popular" : "Newest"}
        </button>
        <button className="flex items-center gap-1.5 rounded-lg border border-border bg-secondary px-3 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground">
          <SlidersHorizontal className="h-3.5 w-3.5" />
          Filter
        </button>
      </div>
    </div>
  )
}
