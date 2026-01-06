"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Progress } from "@/components/ui/progress";
import { TopNav } from "@/components/navigation";
import { StreakCounter } from "@/components/streak-counter";
import { ActivityHeatmap } from "@/components/activity-heatmap";
import { mockProfile, mockProblems, mockUserProgress } from "@/lib/mock-data";
import { generateActivityData } from "@/lib/utils";
import type { PreferredLanguage } from "@/lib/supabase/types";
import {
  Settings,
  Code2,
  Trophy,
  Target,
  Calendar,
  LogOut,
  ChevronRight,
} from "lucide-react";

const languageOptions: { value: PreferredLanguage; label: string }[] = [
  { value: "python", label: "Python" },
  { value: "typescript", label: "TypeScript" },
  { value: "java", label: "Java" },
  { value: "cpp", label: "C++" },
];

export default function ProfilePage() {
  const [language, setLanguage] = useState<PreferredLanguage>(
    mockProfile.preferred_language
  );

  const activityData = generateActivityData(180);

  // Calculate stats
  const totalProblems = mockProblems.length;
  const completedProblems = mockUserProgress.filter(
    (p) => p.status === "Review"
  ).length;
  const learningProblems = mockUserProgress.filter(
    (p) => p.status === "Learning"
  ).length;

  const easyCompleted = mockProblems.filter(
    (p) =>
      p.difficulty === "Easy" &&
      mockUserProgress.find(
        (up) => up.problem_id === p.id && up.status === "Review"
      )
  ).length;
  const mediumCompleted = mockProblems.filter(
    (p) =>
      p.difficulty === "Medium" &&
      mockUserProgress.find(
        (up) => up.problem_id === p.id && up.status === "Review"
      )
  ).length;
  const hardCompleted = mockProblems.filter(
    (p) =>
      p.difficulty === "Hard" &&
      mockUserProgress.find(
        (up) => up.problem_id === p.id && up.status === "Review"
      )
  ).length;

  const totalEasy = mockProblems.filter((p) => p.difficulty === "Easy").length;
  const totalMedium = mockProblems.filter(
    (p) => p.difficulty === "Medium"
  ).length;
  const totalHard = mockProblems.filter((p) => p.difficulty === "Hard").length;

  return (
    <div className="min-h-screen pb-20">
      <TopNav title="Profile" />

      <main className="px-4 py-6 max-w-md mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          {/* Profile header */}
          <div className="flex items-center gap-4">
            <Avatar className="w-16 h-16 border-2 border-primary">
              <AvatarImage src={mockProfile.avatar_url || undefined} />
              <AvatarFallback className="bg-gradient-to-br from-emerald-500 to-cyan-500 text-white text-xl">
                {mockProfile.username?.[0]?.toUpperCase() || "U"}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <h1 className="text-xl font-bold">{mockProfile.username}</h1>
              <p className="text-sm text-muted-foreground">
                Member since{" "}
                {new Date(mockProfile.created_at).toLocaleDateString("en-US", {
                  month: "short",
                  year: "numeric",
                })}
              </p>
            </div>
            <StreakCounter count={mockProfile.streak_count} />
          </div>

          {/* Stats overview */}
          <div className="grid grid-cols-3 gap-3">
            <div className="rounded-xl border border-border bg-card p-4 text-center">
              <div className="flex items-center justify-center gap-1.5 mb-1">
                <Trophy className="w-4 h-4 text-amber-400" />
              </div>
              <div className="text-2xl font-bold">{completedProblems}</div>
              <div className="text-xs text-muted-foreground">Mastered</div>
            </div>
            <div className="rounded-xl border border-border bg-card p-4 text-center">
              <div className="flex items-center justify-center gap-1.5 mb-1">
                <Target className="w-4 h-4 text-cyan-400" />
              </div>
              <div className="text-2xl font-bold">{learningProblems}</div>
              <div className="text-xs text-muted-foreground">Learning</div>
            </div>
            <div className="rounded-xl border border-border bg-card p-4 text-center">
              <div className="flex items-center justify-center gap-1.5 mb-1">
                <Calendar className="w-4 h-4 text-purple-400" />
              </div>
              <div className="text-2xl font-bold">
                {mockProfile.streak_count}
              </div>
              <div className="text-xs text-muted-foreground">Day Streak</div>
            </div>
          </div>

          {/* Progress by difficulty */}
          <div className="rounded-xl border border-border bg-card p-4 space-y-4">
            <h2 className="font-semibold">Progress by Difficulty</h2>
            <div className="space-y-3">
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-emerald-400">Easy</span>
                  <span className="text-muted-foreground">
                    {easyCompleted}/{totalEasy}
                  </span>
                </div>
                <Progress
                  value={(easyCompleted / totalEasy) * 100}
                  className="h-2 [&>div]:bg-emerald-500"
                />
              </div>
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-amber-400">Medium</span>
                  <span className="text-muted-foreground">
                    {mediumCompleted}/{totalMedium}
                  </span>
                </div>
                <Progress
                  value={(mediumCompleted / totalMedium) * 100}
                  className="h-2 [&>div]:bg-amber-500"
                />
              </div>
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-red-400">Hard</span>
                  <span className="text-muted-foreground">
                    {hardCompleted}/{totalHard}
                  </span>
                </div>
                <Progress
                  value={totalHard > 0 ? (hardCompleted / totalHard) * 100 : 0}
                  className="h-2 [&>div]:bg-red-500"
                />
              </div>
            </div>
          </div>

          {/* Activity heatmap */}
          <div className="rounded-xl border border-border bg-card p-4 space-y-4">
            <h2 className="font-semibold">Activity</h2>
            <ActivityHeatmap data={activityData} />
          </div>

          {/* Settings */}
          <div className="rounded-xl border border-border bg-card overflow-hidden">
            <h2 className="font-semibold px-4 pt-4 pb-2">Settings</h2>

            {/* Language preference */}
            <div className="flex items-center justify-between px-4 py-3 border-b border-border">
              <div className="flex items-center gap-3">
                <Code2 className="w-5 h-5 text-muted-foreground" />
                <div>
                  <div className="font-medium text-sm">Preferred Language</div>
                  <div className="text-xs text-muted-foreground">
                    Default language for solutions
                  </div>
                </div>
              </div>
              <Select
                value={language}
                onValueChange={(v) => setLanguage(v as PreferredLanguage)}
              >
                <SelectTrigger className="w-32">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {languageOptions.map((opt) => (
                    <SelectItem key={opt.value} value={opt.value}>
                      {opt.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* App settings link */}
            <button className="w-full flex items-center justify-between px-4 py-3 border-b border-border hover:bg-muted/50 transition-colors">
              <div className="flex items-center gap-3">
                <Settings className="w-5 h-5 text-muted-foreground" />
                <span className="font-medium text-sm">App Settings</span>
              </div>
              <ChevronRight className="w-4 h-4 text-muted-foreground" />
            </button>

            {/* Logout */}
            <button className="w-full flex items-center justify-between px-4 py-3 hover:bg-muted/50 transition-colors text-red-400">
              <div className="flex items-center gap-3">
                <LogOut className="w-5 h-5" />
                <span className="font-medium text-sm">Log Out</span>
              </div>
            </button>
          </div>

          {/* App version */}
          <div className="text-center text-xs text-muted-foreground">
            AlgoFlash v1.0.0
          </div>
        </motion.div>
      </main>
    </div>
  );
}

