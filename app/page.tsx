"use client"

import { useState, useCallback } from "react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { UploadBox } from "./components/UploadBox"
import { ResultsTable } from "./components/ResultsTable"
import { SummaryCard } from "./components/SummaryCard"
import { parseFollowers, parseFollowing } from "@/lib/parser"
import { compareFollows } from "@/lib/compare"
import { ComparisonResult } from "@/types"
import { AlertCircle, ArrowLeft } from "lucide-react"

export default function Home() {
  const [followersFile, setFollowersFile] = useState<File | null>(null)
  const [followingFile, setFollowingFile] = useState<File | null>(null)
  const [result, setResult] = useState<ComparisonResult | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  const canAnalyze = followersFile && followingFile

  const handleAnalyze = useCallback(async () => {
    if (!followersFile || !followingFile) return
    setLoading(true)
    setError(null)
    try {
      const [followers, following] = await Promise.all([
        parseFollowers(followersFile),
        parseFollowing(followingFile),
      ])
      setResult(compareFollows(followers, following))
    } catch (e) {
      setError(
        e instanceof Error
          ? e.message
          : "Could not parse files. Make sure you uploaded the correct Instagram JSON exports."
      )
    } finally {
      setLoading(false)
    }
  }, [followersFile, followingFile])

  const handleReset = () => {
    setFollowersFile(null)
    setFollowingFile(null)
    setResult(null)
    setError(null)
  }

  return (
    <main className="min-h-screen bg-background flex flex-col items-center px-4 pb-16">
      {/* Header */}
      <header className="w-full max-w-2xl pt-10 pb-8 text-center">
        <h1 className="text-2xl font-bold tracking-tight">FollowCheck</h1>
        <p className="mt-2 text-sm text-muted-foreground max-w-md mx-auto leading-relaxed">
          Know exactly who&apos;s not following you back — no login, no tracking, 100% in your browser.
        </p>
      </header>

      {!result ? (
        <div className="w-full max-w-2xl flex flex-col gap-6">
          {/* How it works */}
          <Card>
            <CardContent className="pt-5 pb-5">
              <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-3">
                How it works
              </p>
              <ol className="flex flex-col gap-2">
                {[
                  <>Go to Instagram → <strong>Settings → Account → Download your data</strong></>,
                  <>Request your data in <strong>JSON format</strong></>,
                  "Unzip and locate the two files below",
                  "Upload them here — everything stays on your device",
                ].map((step, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm">
                    <span className="flex-shrink-0 w-5 h-5 rounded-full bg-primary/10 text-primary text-[11px] font-bold flex items-center justify-center mt-0.5">
                      {i + 1}
                    </span>
                    <span className="text-foreground leading-snug">{step}</span>
                  </li>
                ))}
              </ol>
            </CardContent>
          </Card>

          {/* Upload boxes */}
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-2">
            <UploadBox
              label="Followers"
              hint="followers_1.json from your Instagram export"
              accepted=".json"
              file={followersFile}
              onFile={setFollowersFile}
            />
            <UploadBox
              label="Following"
              hint="following.json from your Instagram export"
              accepted=".json"
              file={followingFile}
              onFile={setFollowingFile}
            />
          </div>

          {error && (
            <div className="flex items-start gap-2 rounded-lg border border-destructive/50 bg-destructive/10 text-destructive px-4 py-3 text-sm">
              <AlertCircle size={16} className="mt-0.5 flex-shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <Button
            className="w-full"
            size="lg"
            disabled={!canAnalyze || loading}
            onClick={handleAnalyze}
          >
            {loading ? "Analyzing…" : "Analyze"}
          </Button>
        </div>
      ) : (
        <div className="w-full max-w-2xl flex flex-col gap-6">
          {/* Summary cards */}
          <div className="grid grid-cols-3 gap-3">
            <SummaryCard
              value={result.notFollowingBack.length}
              label="Don't follow you back"
              variant="danger"
            />
            <SummaryCard
              value={result.youDontFollow.length}
              label="You don't follow back"
              variant="warning"
            />
            <SummaryCard
              value={result.mutual.length}
              label="Mutual followers"
              variant="success"
            />
          </div>

          {/* Results tabs */}
          <Tabs defaultValue="not_following_back">
            <TabsList className="w-full h-auto p-1 grid grid-cols-3">
              <TabsTrigger value="not_following_back" className="flex items-center gap-2 text-xs sm:text-sm">
                Don&apos;t Follow Back
                <Badge variant="secondary" className="bg-red-100 text-red-600 dark:bg-red-950 dark:text-red-400 text-[10px] px-1.5">
                  {result.notFollowingBack.length}
                </Badge>
              </TabsTrigger>
              <TabsTrigger value="you_dont_follow" className="flex items-center gap-2 text-xs sm:text-sm">
                You Don&apos;t Follow
                <Badge variant="secondary" className="bg-amber-100 text-amber-600 dark:bg-amber-950 dark:text-amber-400 text-[10px] px-1.5">
                  {result.youDontFollow.length}
                </Badge>
              </TabsTrigger>
              <TabsTrigger value="mutual" className="flex items-center gap-2 text-xs sm:text-sm">
                Mutual
                <Badge variant="secondary" className="bg-green-100 text-green-600 dark:bg-green-950 dark:text-green-400 text-[10px] px-1.5">
                  {result.mutual.length}
                </Badge>
              </TabsTrigger>
            </TabsList>

            <TabsContent value="not_following_back" className="mt-4">
              <ResultsTable
                users={result.notFollowingBack}
                emptyMessage="Everyone you follow also follows you back!"
              />
            </TabsContent>
            <TabsContent value="you_dont_follow" className="mt-4">
              <ResultsTable
                users={result.youDontFollow}
                emptyMessage="You follow everyone who follows you."
              />
            </TabsContent>
            <TabsContent value="mutual" className="mt-4">
              <ResultsTable
                users={result.mutual}
                emptyMessage="No mutual followers found."
              />
            </TabsContent>
          </Tabs>

          <Button variant="outline" onClick={handleReset} className="w-fit">
            <ArrowLeft size={15} className="mr-1" />
            Upload new files
          </Button>
        </div>
      )}

      <footer className="mt-auto pt-12 text-xs text-muted-foreground text-center">
        Your data never leaves your device. All processing happens locally in your browser.
      </footer>
    </main>
  )
}
