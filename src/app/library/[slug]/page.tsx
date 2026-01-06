"use client";

import React, { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CodeBlock } from "@/components/code-block";
import { mockProblems, mockProfile, mockUserProgress } from "@/lib/mock-data";
import type { Difficulty, PreferredLanguage } from "@/lib/supabase/types";
import {
  ArrowLeft,
  Lightbulb,
  Clock,
  Database,
  BookOpen,
  Sparkles,
  Check,
  Play,
} from "lucide-react";

export default function ProblemPage() {
  const params = useParams();
  const router = useRouter();
  const slug = params.slug as string;

  const problem = mockProblems.find((p) => p.slug === slug);
  const [language, setLanguage] = useState<PreferredLanguage>(
    mockProfile.preferred_language
  );

  if (!problem) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-4">
        <h1 className="text-xl font-bold mb-2">Problem not found</h1>
        <p className="text-muted-foreground mb-4">
          The problem you&apos;re looking for doesn&apos;t exist.
        </p>
        <Link href="/library">
          <Button>Back to Library</Button>
        </Link>
      </div>
    );
  }

  const progress = mockUserProgress.find((p) => p.problem_id === problem.id);

  const getDifficultyVariant = (difficulty: Difficulty) => {
    switch (difficulty) {
      case "Easy":
        return "easy";
      case "Medium":
        return "medium";
      case "Hard":
        return "hard";
    }
  };

  const code =
    problem.solution_code[language] ||
    problem.solution_code.python ||
    "// Solution not available";

  return (
    <div className="min-h-screen pb-24">
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-border bg-background/80 backdrop-blur-xl safe-top">
        <div className="flex items-center justify-between h-14 px-4 max-w-2xl mx-auto">
          <button onClick={() => router.back()} className="p-2 -ml-2">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div className="flex items-center gap-2">
            {progress && (
              <Badge variant="outline" className="text-xs">
                {progress.status}
              </Badge>
            )}
          </div>
        </div>
      </header>

      <main className="px-4 py-6 max-w-2xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          {/* Title section */}
          <div className="space-y-3">
            <div className="flex items-center gap-2 flex-wrap">
              <Badge variant={getDifficultyVariant(problem.difficulty)}>
                {problem.difficulty}
              </Badge>
              {problem.tags.map((tag) => (
                <Badge key={tag} variant="outline" className="text-xs">
                  {tag}
                </Badge>
              ))}
            </div>
            <h1 className="text-2xl font-bold">{problem.title}</h1>
          </div>

          {/* Description */}
          <div className="space-y-4">
            <h2 className="font-semibold flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-primary" />
              Problem Description
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              {problem.description_markdown}
            </p>
          </div>

          {/* Example */}
          <div className="rounded-xl border border-border bg-card p-4 space-y-3">
            <h3 className="text-sm font-medium">Example</h3>
            <div className="space-y-2">
              <div>
                <span className="text-xs text-muted-foreground">Input:</span>
                <pre className="text-sm text-emerald-400 font-mono mt-1">
                  {problem.example_input}
                </pre>
              </div>
              <div>
                <span className="text-xs text-muted-foreground">Output:</span>
                <pre className="text-sm text-cyan-400 font-mono mt-1">
                  {problem.example_output}
                </pre>
              </div>
            </div>
          </div>

          {/* Intuition */}
          <div className="rounded-xl border border-amber-500/20 bg-amber-500/5 p-4 space-y-2">
            <h2 className="font-semibold flex items-center gap-2 text-amber-400">
              <Lightbulb className="w-4 h-4" />
              Key Intuition
            </h2>
            <p className="text-amber-200/90">{problem.intuition_text}</p>
          </div>

          {/* Complexity */}
          <div className="flex gap-4">
            <div className="flex-1 rounded-xl border border-border bg-card p-4">
              <div className="flex items-center gap-2 text-sm text-muted-foreground mb-1">
                <Clock className="w-4 h-4 text-emerald-400" />
                Time Complexity
              </div>
              <code className="text-lg font-mono text-emerald-400">
                {problem.time_complexity}
              </code>
            </div>
            <div className="flex-1 rounded-xl border border-border bg-card p-4">
              <div className="flex items-center gap-2 text-sm text-muted-foreground mb-1">
                <Database className="w-4 h-4 text-cyan-400" />
                Space Complexity
              </div>
              <code className="text-lg font-mono text-cyan-400">
                {problem.space_complexity}
              </code>
            </div>
          </div>

          {/* Solution */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-semibold">Solution</h2>
              <Tabs
                value={language}
                onValueChange={(v) => setLanguage(v as PreferredLanguage)}
              >
                <TabsList className="h-8">
                  <TabsTrigger value="python" className="text-xs px-2">
                    Python
                  </TabsTrigger>
                  <TabsTrigger value="typescript" className="text-xs px-2">
                    TS
                  </TabsTrigger>
                  <TabsTrigger value="java" className="text-xs px-2">
                    Java
                  </TabsTrigger>
                  <TabsTrigger value="cpp" className="text-xs px-2">
                    C++
                  </TabsTrigger>
                </TabsList>
              </Tabs>
            </div>
            <CodeBlock code={code} language={language} />
          </div>

          {/* AI Explain button */}
          <Button variant="outline" size="lg" className="w-full">
            <Sparkles className="w-4 h-4 mr-2" />
            Explain this code like I&apos;m 5
          </Button>
        </motion.div>
      </main>

      {/* Bottom action bar */}
      <div className="fixed bottom-0 left-0 right-0 border-t border-border bg-background/80 backdrop-blur-xl p-4 safe-bottom">
        <div className="max-w-2xl mx-auto flex gap-3">
          <Button
            variant={progress ? "outline" : "glow"}
            size="lg"
            className="flex-1"
          >
            {progress ? (
              <>
                <Check className="w-4 h-4 mr-2" />
                Added to Deck
              </>
            ) : (
              <>
                <Play className="w-4 h-4 mr-2" />
                Add to Deck
              </>
            )}
          </Button>
          <Link href="/study">
            <Button variant="secondary" size="lg">
              Practice Now
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}

