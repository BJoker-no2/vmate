"use client"

import Image from "next/image"
import { Sparkles, ArrowRight } from "lucide-react"

export function FeaturedBanner() {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-border bg-card">
      <div className="absolute inset-0 bg-gradient-to-r from-primary/15 via-primary/5 to-transparent" />
      <div className="relative flex flex-col items-center gap-6 px-6 py-8 md:flex-row md:px-10 md:py-10">
        {/* Left content */}
        <div className="flex flex-1 flex-col gap-4">
          <div className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-primary" />
            <span className="text-xs font-semibold uppercase tracking-widest text-primary">
              Featured Today
            </span>
          </div>
          <h2 className="text-balance text-2xl font-bold leading-tight text-foreground md:text-3xl">
            Discover Your Perfect AI Companion
          </h2>
          <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
            Explore over 1,000 unique anime and fantasy characters. Each with their own personality, 
            story, and conversation style. Find the one that resonates with you.
          </p>
          <button className="mt-1 flex w-fit items-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-all hover:brightness-110 hover:shadow-lg hover:shadow-primary/25">
            Start Chatting
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        {/* Right - Character previews */}
        <div className="flex shrink-0 gap-3">
          {["/characters/char-01.jpg", "/characters/char-05.jpg", "/characters/char-08.jpg"].map(
            (img, i) => (
              <div
                key={i}
                className={`relative h-32 w-24 overflow-hidden rounded-xl border border-border/50 shadow-lg md:h-44 md:w-32 ${
                  i === 1 ? "-mt-4 md:-mt-6" : ""
                }`}
              >
                <Image
                  src={img}
                  alt="Featured character"
                  fill
                  className="object-cover"
                  sizes="128px"
                />
              </div>
            )
          )}
        </div>
      </div>
    </div>
  )
}
