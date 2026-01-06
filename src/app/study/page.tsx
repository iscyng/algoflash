"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { SwipeDeck } from "@/components/swipe-deck";
import { TopNav } from "@/components/navigation";
import { Button } from "@/components/ui/button";
import { getProblemsForReview, mockProfile } from "@/lib/mock-data";
import type { Quality } from "@/lib/sm2";
import { ArrowLeft, Sparkles, Settings } from "lucide-react";
import Link from "next/link";

export default function StudyPage() {
  const router = useRouter();
  const [problems] = useState(() => getProblemsForReview());
  const [isComplete, setIsComplete] = useState(false);
  const [ratings, setRatings] = useState<Record<string, Quality>>({});

  const handleRate = (problemId: string, quality: Quality) => {
    setRatings((prev) => ({ ...prev, [problemId]: quality }));
    // In real app: update Supabase with new SM-2 values
  };

  const handleComplete = () => {
    setIsComplete(true);
  };

  if (problems.length === 0) {
    return (
      <div className="min-h-screen flex flex-col">
        <header className="sticky top-0 z-40 border-b border-border bg-background/80 backdrop-blur-xl safe-top">
          <div className="flex items-center justify-between h-14 px-4 max-w-md mx-auto">
            <Link href="/" className="p-2 -ml-2">
              <ArrowLeft className="w-5 h-5" />
            </Link>
            <h1 className="font-semibold">Daily Deck</h1>
            <div className="w-9" />
          </div>
        </header>

        <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="space-y-4"
          >
            <div className="w-20 h-20 mx-auto rounded-full bg-gradient-to-br from-emerald-500/20 to-cyan-500/20 flex items-center justify-center">
              <Sparkles className="w-10 h-10 text-emerald-400" />
            </div>
            <h2 className="text-xl font-bold">All caught up!</h2>
            <p className="text-muted-foreground max-w-xs">
              No cards due for review right now. Check back later or add new
              problems from the library.
            </p>
            <div className="flex gap-3 justify-center pt-4">
              <Link href="/library">
                <Button variant="outline">Browse Library</Button>
              </Link>
              <Link href="/">
                <Button variant="glow">Go Home</Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    );
  }

  if (isComplete) {
    const totalCards = Object.keys(ratings).length;
    const easyCount = Object.values(ratings).filter((r) => r === 3).length;
    const goodCount = Object.values(ratings).filter((r) => r === 2).length;
    const hardCount = Object.values(ratings).filter((r) => r === 1).length;
    const againCount = Object.values(ratings).filter((r) => r === 0).length;

    return (
      <div className="min-h-screen flex flex-col">
        <header className="sticky top-0 z-40 border-b border-border bg-background/80 backdrop-blur-xl safe-top">
          <div className="flex items-center justify-between h-14 px-4 max-w-md mx-auto">
            <Link href="/" className="p-2 -ml-2">
              <ArrowLeft className="w-5 h-5" />
            </Link>
            <h1 className="font-semibold">Session Complete</h1>
            <div className="w-9" />
          </div>
        </header>

        <div className="flex-1 flex flex-col items-center justify-center p-8">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="space-y-6 text-center w-full max-w-sm"
          >
            <div className="w-24 h-24 mx-auto rounded-full bg-gradient-to-br from-emerald-500 to-cyan-500 flex items-center justify-center shadow-lg shadow-emerald-500/30">
              <span className="text-4xl">🎉</span>
            </div>

            <div>
              <h2 className="text-2xl font-bold gradient-text mb-2">
                Great session!
              </h2>
              <p className="text-muted-foreground">
                You reviewed {totalCards} cards today
              </p>
            </div>

            {/* Stats breakdown */}
            <div className="grid grid-cols-4 gap-2">
              <div className="rounded-lg bg-cyan-500/10 border border-cyan-500/20 p-3">
                <div className="text-lg font-bold text-cyan-400">{easyCount}</div>
                <div className="text-[10px] text-cyan-400/70">Easy</div>
              </div>
              <div className="rounded-lg bg-emerald-500/10 border border-emerald-500/20 p-3">
                <div className="text-lg font-bold text-emerald-400">{goodCount}</div>
                <div className="text-[10px] text-emerald-400/70">Good</div>
              </div>
              <div className="rounded-lg bg-orange-500/10 border border-orange-500/20 p-3">
                <div className="text-lg font-bold text-orange-400">{hardCount}</div>
                <div className="text-[10px] text-orange-400/70">Hard</div>
              </div>
              <div className="rounded-lg bg-red-500/10 border border-red-500/20 p-3">
                <div className="text-lg font-bold text-red-400">{againCount}</div>
                <div className="text-[10px] text-red-400/70">Again</div>
              </div>
            </div>

            <div className="pt-4 space-y-3">
              <Link href="/" className="block">
                <Button variant="glow" size="lg" className="w-full">
                  Back to Home
                </Button>
              </Link>
              <Link href="/library" className="block">
                <Button variant="outline" size="lg" className="w-full">
                  Browse More Problems
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    );
  }

  return (
    <div className="h-screen flex flex-col overflow-hidden">
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-border bg-background/80 backdrop-blur-xl safe-top">
        <div className="flex items-center justify-between h-14 px-4 max-w-md mx-auto">
          <Link href="/" className="p-2 -ml-2">
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <h1 className="font-semibold">Daily Deck</h1>
          <button className="p-2 -mr-2">
            <Settings className="w-5 h-5 text-muted-foreground" />
          </button>
        </div>
      </header>

      {/* Swipe Deck */}
      <div className="flex-1 overflow-hidden">
        <SwipeDeck
          problems={problems}
          preferredLanguage={mockProfile.preferred_language}
          onRate={handleRate}
          onComplete={handleComplete}
        />
      </div>
    </div>
  );
}

