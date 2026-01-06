/**
 * SM-2 Spaced Repetition Algorithm Implementation
 * 
 * Quality ratings:
 * 0 - Again (complete blackout, no recall)
 * 1 - Hard (incorrect response, upon seeing the answer, remembered)
 * 2 - Good (correct response with difficulty)
 * 3 - Easy (perfect response with no hesitation)
 */

export type Quality = 0 | 1 | 2 | 3;

export interface SM2Result {
  easinessFactor: number;
  interval: number;
  repetitions: number;
  nextReviewDate: Date;
}

export interface SM2Input {
  quality: Quality;
  easinessFactor: number;
  interval: number;
  repetitions: number;
}

/**
 * Calculate the next review parameters using SM-2 algorithm
 */
export function calculateSM2(input: SM2Input): SM2Result {
  const { quality, easinessFactor: ef, interval, repetitions } = input;
  
  // Map our 0-3 quality to SM-2's 0-5 scale
  // 0 (Again) -> 0, 1 (Hard) -> 2, 2 (Good) -> 4, 3 (Easy) -> 5
  const sm2Quality = quality === 0 ? 0 : quality === 1 ? 2 : quality === 2 ? 4 : 5;
  
  let newEF = ef;
  let newInterval = interval;
  let newRepetitions = repetitions;
  
  // Calculate new easiness factor
  newEF = ef + (0.1 - (5 - sm2Quality) * (0.08 + (5 - sm2Quality) * 0.02));
  
  // EF should not go below 1.3
  if (newEF < 1.3) newEF = 1.3;
  
  // If quality < 3 (in SM-2 terms), reset repetitions
  if (sm2Quality < 3) {
    newRepetitions = 0;
    newInterval = 1;
  } else {
    // Calculate new interval based on repetitions
    if (repetitions === 0) {
      newInterval = 1;
    } else if (repetitions === 1) {
      newInterval = 6;
    } else {
      newInterval = Math.round(interval * newEF);
    }
    newRepetitions = repetitions + 1;
  }
  
  // Calculate next review date
  const nextReviewDate = new Date();
  nextReviewDate.setDate(nextReviewDate.getDate() + newInterval);
  
  return {
    easinessFactor: Math.round(newEF * 100) / 100,
    interval: newInterval,
    repetitions: newRepetitions,
    nextReviewDate,
  };
}

/**
 * Get the label for a quality rating
 */
export function getQualityLabel(quality: Quality): string {
  switch (quality) {
    case 0:
      return "Again";
    case 1:
      return "Hard";
    case 2:
      return "Good";
    case 3:
      return "Easy";
  }
}

/**
 * Get the color for a quality rating
 */
export function getQualityColor(quality: Quality): string {
  switch (quality) {
    case 0:
      return "text-red-500 bg-red-500/10 border-red-500/30";
    case 1:
      return "text-orange-500 bg-orange-500/10 border-orange-500/30";
    case 2:
      return "text-emerald-500 bg-emerald-500/10 border-emerald-500/30";
    case 3:
      return "text-cyan-500 bg-cyan-500/10 border-cyan-500/30";
  }
}

/**
 * Get estimated next review time description
 */
export function getNextReviewText(quality: Quality, interval: number, ef: number): string {
  const result = calculateSM2({ quality, easinessFactor: ef, interval, repetitions: 1 });
  const days = result.interval;
  
  if (days === 1) return "Tomorrow";
  if (days < 7) return `${days} days`;
  if (days < 30) return `${Math.round(days / 7)} weeks`;
  if (days < 365) return `${Math.round(days / 30)} months`;
  return `${Math.round(days / 365)} years`;
}

/**
 * Default values for a new card
 */
export const SM2_DEFAULTS = {
  easinessFactor: 2.5,
  interval: 0,
  repetitions: 0,
};

