"use client"

import { useState } from "react"
import { InstagramUser } from "@/types"
import { SearchBar } from "./SearchBar"
import { ExternalLink } from "lucide-react"
import { Card } from "@/components/ui/card"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

interface ResultsTableProps {
  users: InstagramUser[]
  emptyMessage: string
}

export function ResultsTable({ users, emptyMessage }: ResultsTableProps) {
  const [query, setQuery] = useState("")

  const filtered = query
    ? users.filter((u) => u.username.toLowerCase().includes(query.toLowerCase()))
    : users

  return (
    <Card className="overflow-hidden shadow-none border-border">
      <div className="flex items-center justify-between px-4 py-3 border-b border-border bg-muted/40">
        <span className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
          {users.length} accounts
        </span>
        <SearchBar value={query} onChange={setQuery} />
      </div>

      {filtered.length === 0 ? (
        <div className="py-12 text-center text-sm text-muted-foreground">
          {query ? `No results for "${query}"` : emptyMessage}
        </div>
      ) : (
        <div className="max-h-[420px] overflow-auto">
          <Table>
            <TableHeader className="sticky top-0 z-10 bg-card">
              <TableRow className="border-border hover:bg-transparent">
                <TableHead className="w-12 text-xs">#</TableHead>
                <TableHead className="text-xs">Username</TableHead>
                <TableHead className="w-14 text-xs">Link</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((user, i) => (
                <TableRow key={user.username} className="border-border">
                  <TableCell className="text-muted-foreground tabular-nums text-xs py-2.5">
                    {i + 1}
                  </TableCell>
                  <TableCell className="font-medium text-sm py-2.5">
                    @{user.username}
                  </TableCell>
                  <TableCell className="py-2.5">
                    <a
                      href={user.href || `https://instagram.com/${user.username}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-muted-foreground hover:text-primary transition-colors inline-flex cursor-pointer"
                      aria-label={`Open ${user.username} on Instagram`}
                    >
                      <ExternalLink size={14} />
                    </a>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}
    </Card>
  )
}
