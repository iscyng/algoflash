-- AlgoFlash Database Schema
-- Run this in your Supabase SQL Editor to set up the database

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Enum types
CREATE TYPE difficulty AS ENUM ('Easy', 'Medium', 'Hard');
CREATE TYPE progress_status AS ENUM ('New', 'Learning', 'Review');
CREATE TYPE preferred_language AS ENUM ('python', 'typescript', 'java', 'cpp');

-- Profiles table (extends Supabase Auth)
CREATE TABLE profiles (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    username TEXT UNIQUE,
    avatar_url TEXT,
    preferred_language preferred_language DEFAULT 'python',
    streak_count INTEGER DEFAULT 0,
    last_active TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Problems table
CREATE TABLE problems (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    title TEXT NOT NULL,
    slug TEXT UNIQUE NOT NULL,
    difficulty difficulty NOT NULL,
    description_markdown TEXT NOT NULL,
    intuition_text TEXT NOT NULL,
    solution_code JSONB NOT NULL, -- { python: "...", typescript: "...", java: "...", cpp: "..." }
    time_complexity TEXT NOT NULL,
    space_complexity TEXT NOT NULL,
    tags TEXT[] NOT NULL DEFAULT '{}',
    example_input TEXT NOT NULL,
    example_output TEXT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- User progress table (SRS data)
CREATE TABLE user_progress (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
    problem_id UUID NOT NULL REFERENCES problems(id) ON DELETE CASCADE,
    status progress_status DEFAULT 'New',
    easiness_factor REAL DEFAULT 2.5,
    interval INTEGER DEFAULT 0,
    next_review_date TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    repetitions INTEGER DEFAULT 0,
    last_reviewed TIMESTAMP WITH TIME ZONE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    UNIQUE(user_id, problem_id)
);

-- Activity log for heatmap
CREATE TABLE activity_log (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
    date DATE NOT NULL DEFAULT CURRENT_DATE,
    cards_reviewed INTEGER DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    UNIQUE(user_id, date)
);

-- Indexes for performance
CREATE INDEX idx_problems_slug ON problems(slug);
CREATE INDEX idx_problems_difficulty ON problems(difficulty);
CREATE INDEX idx_problems_tags ON problems USING GIN(tags);
CREATE INDEX idx_user_progress_user_id ON user_progress(user_id);
CREATE INDEX idx_user_progress_next_review ON user_progress(next_review_date);
CREATE INDEX idx_activity_log_user_date ON activity_log(user_id, date);

-- Row Level Security (RLS)
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_progress ENABLE ROW LEVEL SECURITY;
ALTER TABLE activity_log ENABLE ROW LEVEL SECURITY;

-- Profiles policies
CREATE POLICY "Users can view their own profile"
    ON profiles FOR SELECT
    USING (auth.uid() = id);

CREATE POLICY "Users can update their own profile"
    ON profiles FOR UPDATE
    USING (auth.uid() = id);

-- User progress policies
CREATE POLICY "Users can view their own progress"
    ON user_progress FOR SELECT
    USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own progress"
    ON user_progress FOR INSERT
    WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own progress"
    ON user_progress FOR UPDATE
    USING (auth.uid() = user_id);

-- Activity log policies
CREATE POLICY "Users can view their own activity"
    ON activity_log FOR SELECT
    USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own activity"
    ON activity_log FOR INSERT
    WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own activity"
    ON activity_log FOR UPDATE
    USING (auth.uid() = user_id);

-- Problems are public read
CREATE POLICY "Problems are viewable by everyone"
    ON problems FOR SELECT
    TO authenticated
    USING (true);

-- Function to handle new user signup
CREATE OR REPLACE FUNCTION handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
    INSERT INTO profiles (id, username, avatar_url)
    VALUES (
        NEW.id,
        NEW.raw_user_meta_data->>'username',
        NEW.raw_user_meta_data->>'avatar_url'
    );
    RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger for new user signup
CREATE OR REPLACE TRIGGER on_auth_user_created
    AFTER INSERT ON auth.users
    FOR EACH ROW EXECUTE FUNCTION handle_new_user();

-- Function to update streak
CREATE OR REPLACE FUNCTION update_streak()
RETURNS TRIGGER AS $$
DECLARE
    last_activity_date DATE;
    current_streak INTEGER;
BEGIN
    -- Get the user's last activity date and current streak
    SELECT last_active::DATE, streak_count
    INTO last_activity_date, current_streak
    FROM profiles
    WHERE id = NEW.user_id;
    
    -- If last activity was yesterday, increment streak
    IF last_activity_date = CURRENT_DATE - INTERVAL '1 day' THEN
        UPDATE profiles
        SET streak_count = current_streak + 1,
            last_active = NOW()
        WHERE id = NEW.user_id;
    -- If last activity was before yesterday, reset streak
    ELSIF last_activity_date < CURRENT_DATE - INTERVAL '1 day' THEN
        UPDATE profiles
        SET streak_count = 1,
            last_active = NOW()
        WHERE id = NEW.user_id;
    -- If same day, just update last_active
    ELSE
        UPDATE profiles
        SET last_active = NOW()
        WHERE id = NEW.user_id;
    END IF;
    
    RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger for streak update
CREATE OR REPLACE TRIGGER on_activity_logged
    AFTER INSERT OR UPDATE ON activity_log
    FOR EACH ROW EXECUTE FUNCTION update_streak();

-- Sample data for problems (uncomment to add)
/*
INSERT INTO problems (title, slug, difficulty, description_markdown, intuition_text, solution_code, time_complexity, space_complexity, tags, example_input, example_output)
VALUES 
(
    'Two Sum',
    'two-sum',
    'Easy',
    'Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target.',
    'Use a Hash Map to store each number''s complement as you iterate. For each number, check if its complement exists in the map.',
    '{"python": "def twoSum(nums, target):\n    seen = {}\n    for i, num in enumerate(nums):\n        if target - num in seen:\n            return [seen[target - num], i]\n        seen[num] = i", "typescript": "function twoSum(nums: number[], target: number): number[] {\n    const seen = new Map();\n    for (let i = 0; i < nums.length; i++) {\n        if (seen.has(target - nums[i])) {\n            return [seen.get(target - nums[i]), i];\n        }\n        seen.set(nums[i], i);\n    }\n    return [];\n}"}',
    'O(n)',
    'O(n)',
    ARRAY['Array', 'Hash Table'],
    'nums = [2,7,11,15], target = 9',
    '[0,1]'
);
*/

