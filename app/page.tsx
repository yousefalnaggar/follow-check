"use client";

import { useState, useCallback } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { UploadBox } from "./components/UploadBox";
import { ResultsTable } from "./components/ResultsTable";
import { SummaryCard } from "./components/SummaryCard";
import { ThemeToggle } from "./components/ThemeToggle";
import { parseFollowers, parseFollowing } from "@/lib/parser";
import { compareFollows } from "@/lib/compare";
import { ComparisonResult } from "@/types";
import { AlertCircle, ArrowLeft } from "lucide-react";

const HOW_IT_WORKS = [
  <>
    Go to{" "}
    <strong className="text-foreground">
      Instagram → Settings → Accounts Center
    </strong>
  </>,
  <>
    Tap{" "}
    <strong className="text-foreground">
      Your information &amp; permissions → Export your information
    </strong>
  </>,
  <>
    Select your Instagram account, then choose{" "}
    <strong className="text-foreground">
      Some of your information → Followers and Following
    </strong>
  </>,
  <>
    Tap <strong className="text-foreground">Export to Device</strong>, choose{" "}
    <strong className="text-foreground">JSON</strong> and{" "}
    <strong className="text-foreground">All time</strong>
  </>,
  <>
    Download the ZIP, extract it, and upload{" "}
    <strong className="text-foreground">followers_1.json</strong> and{" "}
    <strong className="text-foreground">following.json</strong> below
  </>,
];

export default function Home() {
  const [followersFile, setFollowersFile] = useState<File | null>(null);
  const [followingFile, setFollowingFile] = useState<File | null>(null);
  const [result, setResult] = useState<ComparisonResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const canAnalyze = followersFile && followingFile;

  const handleAnalyze = useCallback(async () => {
    if (!followersFile || !followingFile) return;
    setLoading(true);
    setError(null);
    try {
      const [followers, following] = await Promise.all([
        parseFollowers(followersFile),
        parseFollowing(followingFile),
      ]);
      setResult(compareFollows(followers, following));
    } catch (e) {
      setError(
        e instanceof Error
          ? e.message
          : "Could not parse files. Make sure you uploaded the correct Instagram JSON exports.",
      );
    } finally {
      setLoading(false);
    }
  }, [followersFile, followingFile]);

  const handleReset = () => {
    setFollowersFile(null);
    setFollowingFile(null);
    setResult(null);
    setError(null);
  };

  return (
    <main className="min-h-screen bg-background flex flex-col items-center px-3 min-[400px]:px-4 pb-16">
      {/* Top bar */}
      <div className="w-full max-w-2xl flex items-center justify-between pt-6 pb-2">
        <span className="text-sm font-bold tracking-tight text-primary">
          FollowCheck
        </span>
        <ThemeToggle />
      </div>

      {/* Header */}
      <header className="w-full max-w-2xl pt-6 pb-8 text-center">
        <h1 className="text-3xl font-bold tracking-tight text-foreground">
          Instagram Follow Checker
        </h1>
        <p className="mt-3 text-sm text-muted-foreground max-w-sm mx-auto leading-relaxed">
          See who doesn&apos;t follow you back — no login, no tracking, 100% in
          your browser.
        </p>
      </header>

      {!result ? (
        <div className="w-full max-w-2xl flex flex-col gap-5">
          {/* How it works */}
          <Card className="shadow-none border-border">
            <CardContent className="pt-5 pb-5">
              <p className="text-[11px] font-semibold uppercase tracking-widest text-muted-foreground mb-4">
                How to get your data
              </p>
              <ol className="flex flex-col gap-3">
                {HOW_IT_WORKS.map((step, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-3 text-sm text-muted-foreground"
                  >
                    <span className="flex-shrink-0 w-5 h-5 rounded-full bg-primary/15 text-primary text-[11px] font-bold flex items-center justify-center mt-0.5">
                      {i + 1}
                    </span>
                    <span className="leading-snug">{step}</span>
                  </li>
                ))}
              </ol>
            </CardContent>
          </Card>

          {/* Upload */}
          <div className="grid grid-cols-1 min-[400px]:grid-cols-2 gap-4">
            <UploadBox
              label="Followers"
              hint="followers_1.json from your Instagram export"
              accepted=".json"
              expectedName="followers_1"
              file={followersFile}
              onFile={setFollowersFile}
            />
            <UploadBox
              label="Following"
              hint="following.json from your Instagram export"
              accepted=".json"
              expectedName="following"
              file={followingFile}
              onFile={setFollowingFile}
            />
          </div>

          {error && (
            <div className="flex items-start gap-2 rounded-lg border border-destructive/40 bg-destructive/10 text-destructive px-4 py-3 text-sm">
              <AlertCircle size={15} className="mt-0.5 flex-shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <Button
            size="lg"
            className="w-full font-semibold cursor-pointer disabled:cursor-not-allowed"
            disabled={!canAnalyze || loading}
            onClick={handleAnalyze}
          >
            {loading ? "Analyzing…" : "Analyze"}
          </Button>
        </div>
      ) : (
        <div className="w-full max-w-2xl flex flex-col gap-5">
          {/* Summary */}
          <div className="grid grid-cols-3 min-[280px]:grid-cols-3 gap-2 min-[400px]:gap-3">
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

          {/* Tabs */}
          <Tabs defaultValue="not_following_back">
            <TabsList className="w-full p-1 grid grid-cols-3 bg-muted h-fit">
              <TabsTrigger
                value="not_following_back"
                className="flex flex-col min-[400px]:flex-row items-center gap-0.5 min-[400px]:gap-1.5 text-[10px] min-[400px]:text-xs py-2 cursor-pointer data-[state=active]:bg-background data-[state=active]:shadow-sm"
              >
                <span className="leading-tight text-center">Don&apos;t Follow Back</span>
                <Badge className="bg-red-500/15 text-red-500 border-0 text-[9px] min-[400px]:text-[10px] px-1 min-[400px]:px-1.5 py-0 h-3.5 min-[400px]:h-4 rounded-full font-semibold shrink-0">
                  {result.notFollowingBack.length}
                </Badge>
              </TabsTrigger>
              <TabsTrigger
                value="you_dont_follow"
                className="flex flex-col min-[400px]:flex-row items-center gap-0.5 min-[400px]:gap-1.5 text-[10px] min-[400px]:text-xs py-2 cursor-pointer data-[state=active]:bg-background data-[state=active]:shadow-sm"
              >
                <span className="leading-tight text-center">You Don&apos;t Follow</span>
                <Badge className="bg-amber-500/15 text-amber-500 border-0 text-[9px] min-[400px]:text-[10px] px-1 min-[400px]:px-1.5 py-0 h-3.5 min-[400px]:h-4 rounded-full font-semibold shrink-0">
                  {result.youDontFollow.length}
                </Badge>
              </TabsTrigger>
              <TabsTrigger
                value="mutual"
                className="flex flex-col min-[400px]:flex-row items-center gap-0.5 min-[400px]:gap-1.5 text-[10px] min-[400px]:text-xs py-2 cursor-pointer data-[state=active]:bg-background data-[state=active]:shadow-sm"
              >
                <span className="leading-tight text-center">Mutual</span>
                <Badge className="bg-green-500/15 text-green-500 border-0 text-[9px] min-[400px]:text-[10px] px-1 min-[400px]:px-1.5 py-0 h-3.5 min-[400px]:h-4 rounded-full font-semibold shrink-0">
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

          <Button
            variant="outline"
            size="lg"
            onClick={handleReset}
            className="w-fit border-border cursor-pointer"
          >
            <ArrowLeft size={14} className="mr-1.5" />
            Upload new files
          </Button>
        </div>
      )}

      <footer className="mt-auto pt-14 text-xs text-muted-foreground text-center">
        Your data never leaves your device. All processing happens locally in
        your browser.
      </footer>
    </main>
  );
}
