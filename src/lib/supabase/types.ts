export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export type Difficulty = "Easy" | "Medium" | "Hard";
export type ProgressStatus = "New" | "Learning" | "Review";
export type PreferredLanguage = "python" | "typescript" | "java" | "cpp";

export interface SolutionCode {
  python?: string;
  typescript?: string;
  java?: string;
  cpp?: string;
}

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          username: string | null;
          avatar_url: string | null;
          preferred_language: PreferredLanguage;
          streak_count: number;
          last_active: string;
          created_at: string;
        };
        Insert: {
          id: string;
          username?: string | null;
          avatar_url?: string | null;
          preferred_language?: PreferredLanguage;
          streak_count?: number;
          last_active?: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          username?: string | null;
          avatar_url?: string | null;
          preferred_language?: PreferredLanguage;
          streak_count?: number;
          last_active?: string;
          created_at?: string;
        };
      };
      problems: {
        Row: {
          id: string;
          title: string;
          slug: string;
          difficulty: Difficulty;
          description_markdown: string;
          intuition_text: string;
          solution_code: SolutionCode;
          time_complexity: string;
          space_complexity: string;
          tags: string[];
          example_input: string;
          example_output: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          title: string;
          slug: string;
          difficulty: Difficulty;
          description_markdown: string;
          intuition_text: string;
          solution_code: SolutionCode;
          time_complexity: string;
          space_complexity: string;
          tags: string[];
          example_input: string;
          example_output: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          title?: string;
          slug?: string;
          difficulty?: Difficulty;
          description_markdown?: string;
          intuition_text?: string;
          solution_code?: SolutionCode;
          time_complexity?: string;
          space_complexity?: string;
          tags?: string[];
          example_input?: string;
          example_output?: string;
          created_at?: string;
        };
      };
      user_progress: {
        Row: {
          id: string;
          user_id: string;
          problem_id: string;
          status: ProgressStatus;
          easiness_factor: number;
          interval: number;
          next_review_date: string;
          repetitions: number;
          last_reviewed: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          problem_id: string;
          status?: ProgressStatus;
          easiness_factor?: number;
          interval?: number;
          next_review_date?: string;
          repetitions?: number;
          last_reviewed?: string | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          problem_id?: string;
          status?: ProgressStatus;
          easiness_factor?: number;
          interval?: number;
          next_review_date?: string;
          repetitions?: number;
          last_reviewed?: string | null;
          created_at?: string;
        };
      };
    };
    Views: {
      [_ in never]: never;
    };
    Functions: {
      [_ in never]: never;
    };
    Enums: {
      difficulty: Difficulty;
      progress_status: ProgressStatus;
      preferred_language: PreferredLanguage;
    };
  };
}

// Helper types
export type Profile = Database["public"]["Tables"]["profiles"]["Row"];
export type Problem = Database["public"]["Tables"]["problems"]["Row"];
export type UserProgress = Database["public"]["Tables"]["user_progress"]["Row"];

export type ProblemWithProgress = Problem & {
  user_progress?: UserProgress | null;
};

