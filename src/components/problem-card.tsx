"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import type { Problem, Difficulty } from "@/lib/supabase/types";
import { ChevronRight, Clock, CheckCircle, Circle, RefreshCw } from "lucide-react";
import { cn } from "@/lib/utils";

interface ProblemCardProps {
  problem: Problem;
  status?: "New" | "Learning" | "Review" | null;
  index?: number;
}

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

const getStatusIcon = (status?: "New" | "Learning" | "Review" | null) => {
  switch (status) {
    case "Review":
      return <CheckCircle className="w-4 h-4 text-emerald-400" />;
    case "Learning":
      return <RefreshCw className="w-4 h-4 text-amber-400" />;
    default:
      return <Circle className="w-4 h-4 text-muted-foreground" />;
  }
};

export function ProblemCard({ problem, status, index = 0 }: ProblemCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.3 }}
    >
      <Link href={`/library/${problem.slug}`}>
        <div className="group relative flex items-center gap-4 p-4 rounded-xl border border-border bg-card hover:bg-card/80 hover:border-primary/30 transition-all duration-300">
          {/* Status indicator */}
          <div className="flex-shrink-0">
            {getStatusIcon(status)}
          </div>

          {/* Content */}
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <h3 className="font-medium truncate group-hover:text-primary transition-colors">
                {problem.title}
              </h3>
            </div>
            <div className="flex items-center gap-2 flex-wrap">
              <Badge variant={getDifficultyVariant(problem.difficulty)} className="text-[10px]">
                {problem.difficulty}
              </Badge>
              {problem.tags.slice(0, 2).map((tag) => (
                <span key={tag} className="text-[10px] text-muted-foreground">
                  #{tag}
                </span>
              ))}
            </div>
          </div>

          {/* Complexity preview */}
          <div className="hidden sm:flex items-center gap-2 text-xs text-muted-foreground">
            <Clock className="w-3 h-3" />
            <span className="font-mono">{problem.time_complexity}</span>
          </div>

          {/* Arrow */}
          <ChevronRight className="w-4 h-4 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" />
        </div>
      </Link>
    </motion.div>
  );
}

