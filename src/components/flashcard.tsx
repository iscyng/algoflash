"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CodeBlock } from "@/components/code-block";
import type { Problem, PreferredLanguage, Difficulty } from "@/lib/supabase/types";
import { Lightbulb, Clock, Database, RotateCcw, Sparkles } from "lucide-react";

interface FlashcardProps {
  problem: Problem;
  preferredLanguage: PreferredLanguage;
  onExplain?: () => void;
}

export function Flashcard({ problem, preferredLanguage, onExplain }: FlashcardProps) {
  const [isFlipped, setIsFlipped] = useState(false);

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

  const code = problem.solution_code[preferredLanguage] || 
    problem.solution_code.python || 
    "// Solution not available";

  return (
    <div className="w-full h-full perspective-1000">
      <motion.div
        className="relative w-full h-full cursor-pointer"
        onClick={() => setIsFlipped(!isFlipped)}
        style={{ transformStyle: "preserve-3d" }}
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{ duration: 0.6, type: "spring", stiffness: 100 }}
      >
        {/* Front of card */}
        <div
          className="absolute inset-0 w-full h-full backface-hidden"
          style={{ backfaceVisibility: "hidden" }}
        >
          <div className="h-full rounded-2xl border border-border bg-gradient-to-br from-card via-card to-card/80 p-6 flex flex-col shadow-2xl">
            {/* Header */}
            <div className="flex items-start justify-between mb-4">
              <Badge variant={getDifficultyVariant(problem.difficulty)}>
                {problem.difficulty}
              </Badge>
              <div className="flex gap-2 flex-wrap justify-end">
                {problem.tags.slice(0, 2).map((tag) => (
                  <Badge key={tag} variant="outline" className="text-xs">
                    {tag}
                  </Badge>
                ))}
              </div>
            </div>

            {/* Title */}
            <h2 className="text-2xl font-bold mb-4 gradient-text">
              {problem.title}
            </h2>

            {/* Description */}
            <div className="flex-1 overflow-auto mb-4">
              <p className="text-muted-foreground leading-relaxed text-sm">
                {problem.description_markdown}
              </p>
            </div>

            {/* Example */}
            <div className="space-y-3 bg-black/20 rounded-xl p-4">
              <div>
                <span className="text-xs font-medium text-muted-foreground">Input:</span>
                <pre className="text-sm text-emerald-400 font-mono mt-1">
                  {problem.example_input}
                </pre>
              </div>
              <div>
                <span className="text-xs font-medium text-muted-foreground">Output:</span>
                <pre className="text-sm text-cyan-400 font-mono mt-1">
                  {problem.example_output}
                </pre>
              </div>
            </div>

            {/* Tap hint */}
            <div className="mt-4 flex justify-center">
              <span className="text-xs text-muted-foreground flex items-center gap-2">
                <RotateCcw className="w-3 h-3" />
                Tap to reveal solution
              </span>
            </div>
          </div>
        </div>

        {/* Back of card */}
        <div
          className="absolute inset-0 w-full h-full backface-hidden"
          style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}
        >
          <div className="h-full rounded-2xl border border-border bg-gradient-to-br from-card via-card to-purple-900/10 p-6 flex flex-col shadow-2xl">
            {/* Header */}
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold flex items-center gap-2">
                <Lightbulb className="w-5 h-5 text-amber-400" />
                Key Intuition
              </h3>
              <Button
                size="sm"
                variant="ghost"
                onClick={(e) => {
                  e.stopPropagation();
                  onExplain?.();
                }}
                className="text-xs"
              >
                <Sparkles className="w-4 h-4 mr-1" />
                ELI5
              </Button>
            </div>

            {/* Intuition */}
            <div className="bg-amber-500/10 border border-amber-500/20 rounded-xl p-4 mb-4">
              <p className="text-amber-200/90 text-sm">
                {problem.intuition_text}
              </p>
            </div>

            {/* Complexity */}
            <div className="flex gap-4 mb-4">
              <div className="flex items-center gap-2 text-sm">
                <Clock className="w-4 h-4 text-emerald-400" />
                <span className="text-muted-foreground">Time:</span>
                <code className="text-emerald-400 font-mono">
                  {problem.time_complexity}
                </code>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Database className="w-4 h-4 text-cyan-400" />
                <span className="text-muted-foreground">Space:</span>
                <code className="text-cyan-400 font-mono">
                  {problem.space_complexity}
                </code>
              </div>
            </div>

            {/* Code */}
            <div className="flex-1 overflow-auto">
              <CodeBlock
                code={code}
                language={preferredLanguage}
              />
            </div>

            {/* Tap hint */}
            <div className="mt-4 flex justify-center">
              <span className="text-xs text-muted-foreground flex items-center gap-2">
                <RotateCcw className="w-3 h-3" />
                Tap to see problem
              </span>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

