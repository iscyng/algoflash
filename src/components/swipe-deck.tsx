"use client";

import React, { useState } from "react";
import { motion, useMotionValue, useTransform, AnimatePresence, PanInfo } from "framer-motion";
import { Flashcard } from "@/components/flashcard";
import { Button } from "@/components/ui/button";
import type { Problem, PreferredLanguage } from "@/lib/supabase/types";
import { Quality, getQualityLabel, getQualityColor, getNextReviewText } from "@/lib/sm2";
import { X, RotateCcw, Check, Zap } from "lucide-react";

interface SwipeDeckProps {
  problems: Problem[];
  preferredLanguage: PreferredLanguage;
  onRate: (problemId: string, quality: Quality) => void;
  onComplete: () => void;
}

export function SwipeDeck({ 
  problems, 
  preferredLanguage, 
  onRate, 
  onComplete 
}: SwipeDeckProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [exitDirection, setExitDirection] = useState<"left" | "right" | null>(null);

  const currentProblem = problems[currentIndex];
  const cardsRemaining = problems.length - currentIndex;

  const handleRate = (quality: Quality) => {
    if (!currentProblem) return;
    
    onRate(currentProblem.id, quality);
    
    if (currentIndex >= problems.length - 1) {
      onComplete();
    } else {
      setExitDirection(quality >= 2 ? "right" : "left");
      setTimeout(() => {
        setCurrentIndex((prev) => prev + 1);
        setExitDirection(null);
      }, 300);
    }
  };

  if (!currentProblem) {
    return (
      <div className="flex flex-col items-center justify-center h-full gap-6 p-8 text-center">
        <div className="w-24 h-24 rounded-full bg-gradient-to-br from-emerald-500 to-cyan-500 flex items-center justify-center animate-bounce-in">
          <Check className="w-12 h-12 text-white" />
        </div>
        <h2 className="text-2xl font-bold gradient-text">
          Daily Deck Complete! 🎉
        </h2>
        <p className="text-muted-foreground max-w-sm">
          Great job! You&apos;ve reviewed all cards due for today. Come back tomorrow for more!
        </p>
        <Button onClick={onComplete} variant="glow" size="lg">
          Back to Home
        </Button>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full">
      {/* Progress indicator */}
      <div className="px-4 py-2 flex items-center justify-between">
        <span className="text-sm text-muted-foreground">
          {currentIndex + 1} / {problems.length}
        </span>
        <span className="text-sm text-muted-foreground">
          {cardsRemaining} cards remaining
        </span>
      </div>

      {/* Progress bar */}
      <div className="px-4 mb-4">
        <div className="h-1 bg-secondary rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-emerald-500 to-cyan-500"
            initial={{ width: 0 }}
            animate={{ width: `${((currentIndex + 1) / problems.length) * 100}%` }}
            transition={{ duration: 0.3 }}
          />
        </div>
      </div>

      {/* Card stack */}
      <div className="flex-1 relative px-4 overflow-hidden">
        <AnimatePresence mode="popLayout">
          {/* Stack preview cards */}
          {problems.slice(currentIndex + 1, currentIndex + 3).reverse().map((problem, idx) => {
            const stackIdx = 2 - idx;
            return (
              <motion.div
                key={problem.id}
                className="absolute inset-x-4 top-0 bottom-24"
                style={{
                  zIndex: stackIdx,
                }}
                initial={{ scale: 0.9 - stackIdx * 0.05, y: stackIdx * 8 }}
                animate={{ scale: 0.95 - stackIdx * 0.05, y: stackIdx * 8 }}
              >
                <div className="w-full h-full rounded-2xl border border-border bg-card/50 blur-[1px]" />
              </motion.div>
            );
          })}

          {/* Current card */}
          <SwipeCard
            key={currentProblem.id}
            problem={currentProblem}
            preferredLanguage={preferredLanguage}
            onSwipe={handleRate}
            exitDirection={exitDirection}
          />
        </AnimatePresence>
      </div>

      {/* Rating buttons */}
      <div className="p-4 safe-bottom">
        <div className="grid grid-cols-4 gap-2">
          {([0, 1, 2, 3] as Quality[]).map((quality) => (
            <Button
              key={quality}
              variant="outline"
              className={`flex flex-col h-auto py-3 ${getQualityColor(quality)} border`}
              onClick={() => handleRate(quality)}
            >
              <span className="font-semibold">{getQualityLabel(quality)}</span>
              <span className="text-[10px] opacity-70 mt-0.5">
                {getNextReviewText(quality, 1, 2.5)}
              </span>
            </Button>
          ))}
        </div>
      </div>
    </div>
  );
}

interface SwipeCardProps {
  problem: Problem;
  preferredLanguage: PreferredLanguage;
  onSwipe: (quality: Quality) => void;
  exitDirection: "left" | "right" | null;
}

function SwipeCard({ 
  problem, 
  preferredLanguage, 
  onSwipe, 
  exitDirection 
}: SwipeCardProps) {
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-200, 200], [-15, 15]);
  const opacity = useTransform(x, [-200, -100, 0, 100, 200], [0.5, 1, 1, 1, 0.5]);

  // Swipe indicators
  const leftIndicatorOpacity = useTransform(x, [-100, -50, 0], [1, 0.5, 0]);
  const rightIndicatorOpacity = useTransform(x, [0, 50, 100], [0, 0.5, 1]);

  const handleDragEnd = (e: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    const threshold = 100;
    if (info.offset.x > threshold) {
      // Swiped right - Good/Easy
      onSwipe(2);
    } else if (info.offset.x < -threshold) {
      // Swiped left - Again/Hard
      onSwipe(0);
    }
  };

  return (
    <motion.div
      className="absolute inset-x-0 top-0 bottom-24 swipe-card"
      style={{ x, rotate, opacity, zIndex: 10 }}
      drag="x"
      dragConstraints={{ left: 0, right: 0 }}
      dragElastic={0.7}
      onDragEnd={handleDragEnd}
      initial={{ scale: 0.95, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      exit={{
        x: exitDirection === "left" ? -300 : exitDirection === "right" ? 300 : 0,
        opacity: 0,
        transition: { duration: 0.3 },
      }}
    >
      {/* Swipe indicators */}
      <motion.div
        className="absolute -left-2 top-1/2 -translate-y-1/2 z-20 bg-red-500 text-white rounded-full p-3"
        style={{ opacity: leftIndicatorOpacity }}
      >
        <X className="w-6 h-6" />
      </motion.div>
      <motion.div
        className="absolute -right-2 top-1/2 -translate-y-1/2 z-20 bg-emerald-500 text-white rounded-full p-3"
        style={{ opacity: rightIndicatorOpacity }}
      >
        <Check className="w-6 h-6" />
      </motion.div>

      <Flashcard
        problem={problem}
        preferredLanguage={preferredLanguage}
      />
    </motion.div>
  );
}

