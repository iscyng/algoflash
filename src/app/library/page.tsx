"use client";

import React, { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ProblemCard } from "@/components/problem-card";
import { TopNav } from "@/components/navigation";
import { mockProblems, mockUserProgress } from "@/lib/mock-data";
import { Search, Filter, X } from "lucide-react";
import type { Difficulty } from "@/lib/supabase/types";

const allTags = Array.from(
  new Set(mockProblems.flatMap((p) => p.tags))
).sort();

export default function LibraryPage() {
  const [search, setSearch] = useState("");
  const [difficulty, setDifficulty] = useState<Difficulty | "All">("All");
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [showFilters, setShowFilters] = useState(false);

  const filteredProblems = useMemo(() => {
    return mockProblems.filter((problem) => {
      // Search filter
      if (
        search &&
        !problem.title.toLowerCase().includes(search.toLowerCase()) &&
        !problem.description_markdown.toLowerCase().includes(search.toLowerCase())
      ) {
        return false;
      }

      // Difficulty filter
      if (difficulty !== "All" && problem.difficulty !== difficulty) {
        return false;
      }

      // Tags filter
      if (
        selectedTags.length > 0 &&
        !selectedTags.some((tag) => problem.tags.includes(tag))
      ) {
        return false;
      }

      return true;
    });
  }, [search, difficulty, selectedTags]);

  const getStatus = (problemId: string) => {
    const progress = mockUserProgress.find((p) => p.problem_id === problemId);
    return progress?.status || null;
  };

  const toggleTag = (tag: string) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  };

  return (
    <div className="min-h-screen pb-20">
      <TopNav title="Problem Library" />

      <main className="px-4 py-4 max-w-md mx-auto">
        {/* Search bar */}
        <div className="relative mb-4">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            type="text"
            placeholder="Search problems..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-10 pr-10"
          />
          {search && (
            <button
              onClick={() => setSearch("")}
              className="absolute right-3 top-1/2 -translate-y-1/2"
            >
              <X className="w-4 h-4 text-muted-foreground hover:text-foreground" />
            </button>
          )}
        </div>

        {/* Difficulty tabs */}
        <Tabs
          value={difficulty}
          onValueChange={(v) => setDifficulty(v as Difficulty | "All")}
          className="mb-4"
        >
          <TabsList className="w-full grid grid-cols-4">
            <TabsTrigger value="All">All</TabsTrigger>
            <TabsTrigger value="Easy" className="data-[state=active]:text-emerald-400">
              Easy
            </TabsTrigger>
            <TabsTrigger value="Medium" className="data-[state=active]:text-amber-400">
              Medium
            </TabsTrigger>
            <TabsTrigger value="Hard" className="data-[state=active]:text-red-400">
              Hard
            </TabsTrigger>
          </TabsList>
        </Tabs>

        {/* Filter toggle */}
        <button
          onClick={() => setShowFilters(!showFilters)}
          className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-3"
        >
          <Filter className="w-4 h-4" />
          {showFilters ? "Hide" : "Show"} pattern filters
          {selectedTags.length > 0 && (
            <Badge variant="secondary" className="ml-1 text-xs">
              {selectedTags.length}
            </Badge>
          )}
        </button>

        {/* Tag filters */}
        {showFilters && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="mb-4 overflow-hidden"
          >
            <div className="flex flex-wrap gap-2 py-2">
              {allTags.map((tag) => (
                <button
                  key={tag}
                  onClick={() => toggleTag(tag)}
                  className={`text-xs px-2.5 py-1 rounded-full border transition-colors ${
                    selectedTags.includes(tag)
                      ? "bg-primary text-primary-foreground border-primary"
                      : "border-border hover:border-primary/50"
                  }`}
                >
                  {tag}
                </button>
              ))}
            </div>
            {selectedTags.length > 0 && (
              <button
                onClick={() => setSelectedTags([])}
                className="text-xs text-muted-foreground hover:text-foreground"
              >
                Clear all filters
              </button>
            )}
          </motion.div>
        )}

        {/* Results count */}
        <div className="text-sm text-muted-foreground mb-4">
          {filteredProblems.length} problem{filteredProblems.length !== 1 && "s"}
        </div>

        {/* Problem list */}
        <div className="space-y-3">
          {filteredProblems.length > 0 ? (
            filteredProblems.map((problem, index) => (
              <ProblemCard
                key={problem.id}
                problem={problem}
                status={getStatus(problem.id)}
                index={index}
              />
            ))
          ) : (
            <div className="text-center py-12">
              <p className="text-muted-foreground">No problems found</p>
              <button
                onClick={() => {
                  setSearch("");
                  setDifficulty("All");
                  setSelectedTags([]);
                }}
                className="text-primary hover:underline mt-2 text-sm"
              >
                Clear all filters
              </button>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

