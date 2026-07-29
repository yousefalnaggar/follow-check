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
    <Card>
      <div className="flex items-center justify-between px-4 py-3 border-b">
        <span className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
          {users.length} accounts
        </span>
        <SearchBar value={query} onChange={setQuery} />
      </div>

      {filtered.length === 0 ? (
        <div className="py-10 text-center text-sm text-muted-foreground">
          {query ? `No results for "${query}"` : emptyMessage}
        </div>
      ) : (
        <div className="max-h-[420px] overflow-auto">
          <Table>
            <TableHeader className="sticky top-0 bg-muted/60 backdrop-blur-sm">
              <TableRow>
                <TableHead className="w-12">#</TableHead>
                <TableHead>Username</TableHead>
                <TableHead className="w-16">Profile</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((user, i) => (
                <TableRow key={user.username}>
                  <TableCell className="text-muted-foreground tabular-nums text-xs">
                    {i + 1}
                  </TableCell>
                  <TableCell className="font-medium">@{user.username}</TableCell>
                  <TableCell>
                    <a
                      href={user.href || `https://instagram.com/${user.username}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-muted-foreground hover:text-primary transition-colors"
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
