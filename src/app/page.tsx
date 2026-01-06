"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { StreakCounter } from "@/components/streak-counter";
import { mockProfile, getProblemsForReview, mockProblems } from "@/lib/mock-data";
import { 
  Zap, 
  BookOpen, 
  Trophy, 
  ChevronRight, 
  Sparkles,
  Code2,
  Brain,
  Target
} from "lucide-react";

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
};

const stagger = {
  animate: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

export default function HomePage() {
  const problemsDue = getProblemsForReview();
  const isLoggedIn = true; // Mock logged in state

  if (!isLoggedIn) {
    return <LandingPage />;
  }

  return (
    <div className="min-h-screen pb-20">
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-border bg-background/80 backdrop-blur-xl safe-top">
        <div className="flex items-center justify-between h-14 px-4 max-w-md mx-auto">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-emerald-500 to-cyan-500 flex items-center justify-center">
              <Zap className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-lg gradient-text">AlgoFlash</span>
          </div>
          <StreakCounter count={mockProfile.streak_count} />
        </div>
      </header>

      <main className="px-4 py-6 max-w-md mx-auto">
        <motion.div
          initial="initial"
          animate="animate"
          variants={stagger}
          className="space-y-6"
        >
          {/* Welcome section */}
          <motion.div variants={fadeInUp} className="space-y-1">
            <h1 className="text-2xl font-bold">
              Welcome back, <span className="gradient-text">{mockProfile.username}</span>
            </h1>
            <p className="text-muted-foreground">
              Ready to master some algorithms today?
            </p>
          </motion.div>

          {/* Daily Deck Card */}
          <motion.div variants={fadeInUp}>
            <Link href="/study">
              <div className="group relative overflow-hidden rounded-2xl border border-border bg-gradient-to-br from-emerald-500/10 via-card to-cyan-500/10 p-6 hover:border-primary/50 transition-all duration-300">
                {/* Glow effect */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <div className="absolute top-0 left-1/4 w-1/2 h-1/2 bg-emerald-500/20 blur-3xl" />
                  <div className="absolute bottom-0 right-1/4 w-1/2 h-1/2 bg-cyan-500/20 blur-3xl" />
                </div>

                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-500 to-cyan-500 flex items-center justify-center shadow-lg shadow-emerald-500/25">
                        <BookOpen className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h2 className="font-bold text-lg">Daily Deck</h2>
                        <p className="text-sm text-muted-foreground">
                          {problemsDue.length} cards due today
                        </p>
                      </div>
                    </div>
                    <ChevronRight className="w-5 h-5 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" />
                  </div>

                  <div className="flex gap-2">
                    {problemsDue.slice(0, 3).map((problem) => (
                      <Badge
                        key={problem.id}
                        variant={
                          problem.difficulty === "Easy"
                            ? "easy"
                            : problem.difficulty === "Medium"
                            ? "medium"
                            : "hard"
                        }
                        className="text-xs"
                      >
                        {problem.title.split(" ").slice(0, 2).join(" ")}
                      </Badge>
                    ))}
                    {problemsDue.length > 3 && (
                      <Badge variant="outline" className="text-xs">
                        +{problemsDue.length - 3} more
                      </Badge>
                    )}
                  </div>
                </div>
              </div>
            </Link>
          </motion.div>

          {/* Stats Grid */}
          <motion.div variants={fadeInUp} className="grid grid-cols-3 gap-3">
            <div className="rounded-xl border border-border bg-card p-4 text-center">
              <div className="text-2xl font-bold text-emerald-400">
                {mockProblems.filter((p) => p.difficulty === "Easy").length}
              </div>
              <div className="text-xs text-muted-foreground">Easy</div>
            </div>
            <div className="rounded-xl border border-border bg-card p-4 text-center">
              <div className="text-2xl font-bold text-amber-400">
                {mockProblems.filter((p) => p.difficulty === "Medium").length}
              </div>
              <div className="text-xs text-muted-foreground">Medium</div>
            </div>
            <div className="rounded-xl border border-border bg-card p-4 text-center">
              <div className="text-2xl font-bold text-red-400">
                {mockProblems.filter((p) => p.difficulty === "Hard").length}
              </div>
              <div className="text-xs text-muted-foreground">Hard</div>
            </div>
          </motion.div>

          {/* Quick Actions */}
          <motion.div variants={fadeInUp} className="space-y-3">
            <h3 className="text-sm font-medium text-muted-foreground">
              Quick Actions
            </h3>
            <div className="grid grid-cols-2 gap-3">
              <Link href="/library">
                <div className="rounded-xl border border-border bg-card p-4 hover:border-primary/50 transition-colors">
                  <Target className="w-6 h-6 text-purple-400 mb-2" />
                  <div className="font-medium">Browse Library</div>
                  <div className="text-xs text-muted-foreground">
                    {mockProblems.length} problems
                  </div>
                </div>
              </Link>
              <Link href="/profile">
                <div className="rounded-xl border border-border bg-card p-4 hover:border-primary/50 transition-colors">
                  <Trophy className="w-6 h-6 text-amber-400 mb-2" />
                  <div className="font-medium">Your Stats</div>
                  <div className="text-xs text-muted-foreground">
                    View progress
                  </div>
                </div>
              </Link>
            </div>
          </motion.div>

          {/* Pattern Categories */}
          <motion.div variants={fadeInUp} className="space-y-3">
            <h3 className="text-sm font-medium text-muted-foreground">
              Popular Patterns
            </h3>
            <div className="flex flex-wrap gap-2">
              {["Two Pointers", "Sliding Window", "BFS", "Dynamic Programming", "Hash Table", "Stack"].map(
                (tag) => (
                  <Link key={tag} href={`/library?tag=${tag}`}>
                    <Badge
                      variant="outline"
                      className="hover:bg-primary/10 hover:border-primary/50 transition-colors cursor-pointer"
                    >
                      {tag}
                    </Badge>
                  </Link>
                )
              )}
            </div>
          </motion.div>
        </motion.div>
      </main>
    </div>
  );
}

function LandingPage() {
  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-md mx-auto px-4 py-16">
        <motion.div
          initial="initial"
          animate="animate"
          variants={stagger}
          className="space-y-8 text-center"
        >
          {/* Logo */}
          <motion.div variants={fadeInUp} className="flex justify-center">
            <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-emerald-500 to-cyan-500 flex items-center justify-center shadow-2xl shadow-emerald-500/30 animate-float">
              <Zap className="w-10 h-10 text-white" />
            </div>
          </motion.div>

          {/* Title */}
          <motion.div variants={fadeInUp} className="space-y-2">
            <h1 className="text-4xl font-bold gradient-text">AlgoFlash</h1>
            <p className="text-lg text-muted-foreground">
              LeetCode Mastery in Your Pocket
            </p>
          </motion.div>

          {/* Value props */}
          <motion.div variants={fadeInUp} className="space-y-4 py-8">
            <div className="flex items-center gap-4 text-left">
              <div className="w-12 h-12 rounded-xl bg-emerald-500/10 flex items-center justify-center flex-shrink-0">
                <Brain className="w-6 h-6 text-emerald-400" />
              </div>
              <div>
                <div className="font-medium">Spaced Repetition</div>
                <div className="text-sm text-muted-foreground">
                  SM-2 algorithm for long-term retention
                </div>
              </div>
            </div>
            <div className="flex items-center gap-4 text-left">
              <div className="w-12 h-12 rounded-xl bg-purple-500/10 flex items-center justify-center flex-shrink-0">
                <Code2 className="w-6 h-6 text-purple-400" />
              </div>
              <div>
                <div className="font-medium">Pattern Recognition</div>
                <div className="text-sm text-muted-foreground">
                  Focus on core intuitions, not just syntax
                </div>
              </div>
            </div>
            <div className="flex items-center gap-4 text-left">
              <div className="w-12 h-12 rounded-xl bg-cyan-500/10 flex items-center justify-center flex-shrink-0">
                <Sparkles className="w-6 h-6 text-cyan-400" />
              </div>
              <div>
                <div className="font-medium">AI Explanations</div>
                <div className="text-sm text-muted-foreground">
                  Get any code explained like you&apos;re 5
                </div>
              </div>
            </div>
          </motion.div>

          {/* CTAs */}
          <motion.div variants={fadeInUp} className="space-y-3">
            <Link href="/login">
              <Button variant="glow" size="xl" className="w-full">
                Get Started
              </Button>
            </Link>
            <Link href="/study">
              <Button variant="outline" size="lg" className="w-full">
                Try Demo
              </Button>
            </Link>
          </motion.div>

          {/* Install hint */}
          <motion.div
            variants={fadeInUp}
            className="text-sm text-muted-foreground"
          >
            📱 Install as app for the best experience
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
