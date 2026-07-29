"use client"

import { useState } from "react"
import { InstagramUser } from "@/types"
import { SearchBar } from "./SearchBar"
import { ExternalLink } from "lucide-react"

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
    <div className="results-table-wrap">
      <div className="results-table-header">
        <span className="results-count">{users.length} accounts</span>
        <SearchBar value={query} onChange={setQuery} />
      </div>

      {filtered.length === 0 ? (
        <div className="results-empty">
          {query ? `No results for "${query}"` : emptyMessage}
        </div>
      ) : (
        <div className="results-scroll">
          <table className="results-table">
            <thead>
              <tr>
                <th>#</th>
                <th>Username</th>
                <th>Profile</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((user, i) => (
                <tr key={user.username}>
                  <td className="results-table__num">{i + 1}</td>
                  <td className="results-table__username">
                    <span>@{user.username}</span>
                  </td>
                  <td className="results-table__link">
                    <a
                      href={user.href || `https://instagram.com/${user.username}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open ${user.username} on Instagram`}
                    >
                      <ExternalLink size={14} />
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
