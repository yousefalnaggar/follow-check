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
    <div className="relative flex items-center max-w-xs w-full">
      <Search size={15} className="absolute left-3 text-muted-foreground pointer-events-none" />
      <Input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="pl-8 pr-8 h-8 text-sm"
      />
      {value && (
        <button
          className="absolute right-2 text-muted-foreground hover:text-foreground"
          onClick={() => onChange("")}
          aria-label="Clear"
        >
          <X size={14} />
        </button>
      )}
    </div>
  )
}
