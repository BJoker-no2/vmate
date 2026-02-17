"use client"

import Image from "next/image"
import { Heart, MessageCircle } from "lucide-react"
import { useState } from "react"

export interface Character {
  id: number
  name: string
  tagline: string
  image: string
  likes: string
  messages: string
  tags: string[]
  isNew?: boolean
  isHot?: boolean
}

interface CharacterCardProps {
  character: Character
}

export function CharacterCard({ character }: CharacterCardProps) {
  const [liked, setLiked] = useState(false)

  return (
    <div className="group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-card transition-all duration-300 hover:border-primary/30 hover:shadow-xl hover:shadow-primary/5 hover:-translate-y-1">
      {/* Image */}
      <div className="relative aspect-[3/4] overflow-hidden">
        <Image
          src={character.image}
          alt={character.name}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
        />

        {/* Overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-card via-card/20 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

        {/* Badges */}
        <div className="absolute left-2.5 top-2.5 flex flex-col gap-1.5">
          {character.isNew && (
            <span className="rounded-lg bg-emerald-500/90 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-foreground backdrop-blur-sm">
              New
            </span>
          )}
          {character.isHot && (
            <span className="rounded-lg bg-primary/90 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-primary-foreground backdrop-blur-sm">
              Hot
            </span>
          )}
        </div>

        {/* Like button */}
        <button
          onClick={(e) => {
            e.stopPropagation()
            setLiked(!liked)
          }}
          className="absolute right-2.5 top-2.5 flex h-8 w-8 items-center justify-center rounded-full bg-background/60 backdrop-blur-sm transition-all hover:bg-background/80"
          aria-label={liked ? "Unlike character" : "Like character"}
        >
          <Heart
            className={`h-4 w-4 transition-colors ${
              liked ? "fill-primary text-primary" : "text-foreground/70"
            }`}
          />
        </button>

        {/* Tags - show on hover */}
        <div className="absolute bottom-2.5 left-2.5 right-2.5 flex flex-wrap gap-1 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          {character.tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="rounded-md bg-background/60 px-2 py-0.5 text-[10px] font-medium text-foreground backdrop-blur-sm"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Info */}
      <div className="flex flex-1 flex-col gap-1.5 p-3">
        <h3 className="truncate text-sm font-semibold text-foreground">{character.name}</h3>
        <p className="line-clamp-2 text-xs leading-relaxed text-muted-foreground">
          {character.tagline}
        </p>
        <div className="mt-auto flex items-center gap-3 pt-2">
          <span className="flex items-center gap-1 text-[11px] text-muted-foreground">
            <Heart className="h-3 w-3" />
            {character.likes}
          </span>
          <span className="flex items-center gap-1 text-[11px] text-muted-foreground">
            <MessageCircle className="h-3 w-3" />
            {character.messages}
          </span>
        </div>
      </div>
    </div>
  )
}
