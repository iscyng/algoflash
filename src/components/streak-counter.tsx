"use client";

import React from "react";
import { motion } from "framer-motion";
import { Flame } from "lucide-react";
import { cn } from "@/lib/utils";

interface StreakCounterProps {
  count: number;
  className?: string;
}

export function StreakCounter({ count, className }: StreakCounterProps) {
  const isActive = count > 0;

  return (
    <motion.div
      className={cn(
        "flex items-center gap-2 px-4 py-2 rounded-xl",
        isActive 
          ? "bg-gradient-to-r from-orange-500/20 to-amber-500/20 border border-orange-500/30" 
          : "bg-muted",
        className
      )}
      initial={{ scale: 0.9, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
    >
      <motion.div
        animate={isActive ? {
          scale: [1, 1.2, 1],
        } : {}}
        transition={{
          duration: 1.5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        <Flame
          className={cn(
            "w-6 h-6",
            isActive ? "text-orange-400 drop-shadow-[0_0_8px_rgba(251,146,60,0.5)]" : "text-muted-foreground"
          )}
        />
      </motion.div>
      <div className="flex flex-col">
        <span className={cn(
          "text-2xl font-bold leading-none",
          isActive ? "text-orange-400" : "text-muted-foreground"
        )}>
          {count}
        </span>
        <span className="text-[10px] text-muted-foreground uppercase tracking-wider">
          day streak
        </span>
      </div>
    </motion.div>
  );
}

