"use client";

import React from "react";
import { cn } from "@/lib/utils";
import { getActivityLevel } from "@/lib/utils";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";

interface ActivityData {
  date: string;
  count: number;
}

interface ActivityHeatmapProps {
  data: ActivityData[];
  className?: string;
}

const LEVELS = {
  0: "bg-secondary",
  1: "bg-emerald-900/50",
  2: "bg-emerald-700/60",
  3: "bg-emerald-500/70",
  4: "bg-emerald-400",
};

const DAYS = ["", "Mon", "", "Wed", "", "Fri", ""];
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export function ActivityHeatmap({ data, className }: ActivityHeatmapProps) {
  // Group data by weeks
  const weeks: ActivityData[][] = [];
  let currentWeek: ActivityData[] = [];

  // Get the day of week for the first date (0 = Sunday)
  const firstDate = new Date(data[0]?.date || new Date());
  const startDayOfWeek = firstDate.getDay();

  // Add empty cells for days before the start
  for (let i = 0; i < startDayOfWeek; i++) {
    currentWeek.push({ date: "", count: -1 });
  }

  data.forEach((day) => {
    currentWeek.push(day);
    if (currentWeek.length === 7) {
      weeks.push(currentWeek);
      currentWeek = [];
    }
  });

  // Push remaining days
  if (currentWeek.length > 0) {
    weeks.push(currentWeek);
  }

  // Get month labels
  const monthLabels: { month: string; weekIndex: number }[] = [];
  let lastMonth = -1;
  weeks.forEach((week, weekIndex) => {
    const firstDay = week.find((d) => d.date);
    if (firstDay?.date) {
      const month = new Date(firstDay.date).getMonth();
      if (month !== lastMonth) {
        monthLabels.push({ month: MONTHS[month], weekIndex });
        lastMonth = month;
      }
    }
  });

  return (
    <TooltipProvider>
      <div className={cn("overflow-x-auto", className)}>
        <div className="inline-block">
          {/* Month labels */}
          <div className="flex text-xs text-muted-foreground mb-1 ml-8">
            {monthLabels.map(({ month, weekIndex }, i) => (
              <span
                key={i}
                className="absolute"
                style={{ left: `${weekIndex * 14 + 32}px` }}
              >
                {month}
              </span>
            ))}
          </div>

          <div className="flex gap-0.5 relative mt-6">
            {/* Day labels */}
            <div className="flex flex-col gap-0.5 mr-1 text-[10px] text-muted-foreground">
              {DAYS.map((day, i) => (
                <div key={i} className="h-3 flex items-center justify-end pr-1 w-6">
                  {day}
                </div>
              ))}
            </div>

            {/* Heatmap grid */}
            {weeks.map((week, weekIndex) => (
              <div key={weekIndex} className="flex flex-col gap-0.5">
                {week.map((day, dayIndex) => {
                  if (day.count === -1) {
                    return <div key={dayIndex} className="w-3 h-3" />;
                  }

                  const level = getActivityLevel(day.count);

                  return (
                    <Tooltip key={dayIndex}>
                      <TooltipTrigger asChild>
                        <div
                          className={cn(
                            "w-3 h-3 rounded-sm heatmap-cell",
                            LEVELS[level]
                          )}
                        />
                      </TooltipTrigger>
                      <TooltipContent side="top" className="text-xs">
                        <p>
                          <span className="font-semibold">{day.count} cards</span>
                          {" reviewed on "}
                          {new Date(day.date).toLocaleDateString("en-US", {
                            month: "short",
                            day: "numeric",
                          })}
                        </p>
                      </TooltipContent>
                    </Tooltip>
                  );
                })}
              </div>
            ))}
          </div>

          {/* Legend */}
          <div className="flex items-center justify-end gap-1 mt-2 text-xs text-muted-foreground">
            <span>Less</span>
            {[0, 1, 2, 3, 4].map((level) => (
              <div
                key={level}
                className={cn("w-3 h-3 rounded-sm", LEVELS[level as keyof typeof LEVELS])}
              />
            ))}
            <span>More</span>
          </div>
        </div>
      </div>
    </TooltipProvider>
  );
}

