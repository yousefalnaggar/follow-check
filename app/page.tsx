"use client"

import { useState, useCallback } from "react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { UploadBox } from "./components/UploadBox"
import { ResultsTable } from "./components/ResultsTable"
import { SummaryCard } from "./components/SummaryCard"
import { parseFollowers, parseFollowing } from "@/lib/parser"
import { compareFollows } from "@/lib/compare"
import { ComparisonResult } from "@/types"
import { AlertCircle } from "lucide-react"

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
    <main className="page">
      <header className="page-header">
        <div className="page-header__logo">
          <span>FollowCheck</span>
        </div>
        <p className="page-header__sub">
          Know exactly who&apos;s not following you back — no login, no tracking, 100% in your browser.
        </p>
      </header>

      {!result ? (
        <section className="upload-section">
          <div className="upload-section__how">
            <h2 className="how-title">How it works</h2>
            <ol className="how-steps">
              <li>Go to Instagram → <strong>Settings → Account → Download your data</strong></li>
              <li>Request your data in <strong>JSON format</strong></li>
              <li>Unzip and find the two files below</li>
              <li>Upload them here — everything stays on your device</li>
            </ol>
          </div>

          <div className="upload-grid">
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
            <div className="error-banner">
              <AlertCircle size={16} />
              <span>{error}</span>
            </div>
          )}

          <button
            className="analyze-btn"
            disabled={!canAnalyze || loading}
            onClick={handleAnalyze}
          >
            {loading ? "Analyzing…" : "Analyze"}
          </button>
        </section>
      ) : (
        <section className="results-section">
          <div className="summary-row">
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

          <Tabs defaultValue="not_following_back" className="results-tabs">
            <TabsList className="results-tablist">
              <TabsTrigger value="not_following_back">
                Don&apos;t Follow Back
                <span className="tab-badge tab-badge--danger">{result.notFollowingBack.length}</span>
              </TabsTrigger>
              <TabsTrigger value="you_dont_follow">
                You Don&apos;t Follow
                <span className="tab-badge tab-badge--warning">{result.youDontFollow.length}</span>
              </TabsTrigger>
              <TabsTrigger value="mutual">
                Mutual
                <span className="tab-badge tab-badge--success">{result.mutual.length}</span>
              </TabsTrigger>
            </TabsList>
            <TabsContent value="not_following_back">
              <ResultsTable
                users={result.notFollowingBack}
                emptyMessage="Everyone you follow also follows you back!"
              />
            </TabsContent>
            <TabsContent value="you_dont_follow">
              <ResultsTable
                users={result.youDontFollow}
                emptyMessage="You follow everyone who follows you."
              />
            </TabsContent>
            <TabsContent value="mutual">
              <ResultsTable
                users={result.mutual}
                emptyMessage="No mutual followers found."
              />
            </TabsContent>
          </Tabs>

          <button className="reset-btn" onClick={handleReset}>
            ← Upload new files
          </button>
        </section>
      )}

      <footer className="page-footer">
        Your data never leaves your device. All processing happens locally in your browser.
      </footer>
    </main>
  )
}
