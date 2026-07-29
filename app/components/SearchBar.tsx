"use client"

import { Search, X } from "lucide-react"
import { Input } from "@/components/ui/input"

interface SearchBarProps {
  value: string
  onChange: (v: string) => void
  placeholder?: string
}

export function SearchBar({ value, onChange, placeholder = "Search username…" }: SearchBarProps) {
  return (
    <div className="relative flex items-center w-full max-w-[240px]">
      <Search size={14} className="absolute left-3 text-muted-foreground pointer-events-none" />
      <Input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="pl-8 pr-7 h-8 text-sm bg-muted border-0 focus-visible:ring-1"
      />
      {value && (
        <button
          className="absolute right-2 text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
          onClick={() => onChange("")}
          aria-label="Clear search"
        >
          <X size={13} />
        </button>
      )}
    </div>
  )
}
