-- Run this in your Supabase SQL Editor to create the 'analyses' table

CREATE TABLE public.analyses (
    id TEXT PRIMARY KEY,
    location TEXT NOT NULL,
    lat NUMERIC,
    lng NUMERIC,
    purpose TEXT,
    specificConcern TEXT,
    priScore NUMERIC,
    domainScores JSONB,
    recommendations TEXT,
    incidents JSONB,
    createdAt TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now())
);

-- Enable Row Level Security (RLS)
ALTER TABLE public.analyses ENABLE ROW LEVEL SECURITY;

-- Create a policy to allow anyone to insert (since we are not doing user auth yet)
CREATE POLICY "Allow anonymous inserts" ON public.analyses
    FOR INSERT
    TO public
    WITH CHECK (true);

-- Create a policy to allow anyone to read
CREATE POLICY "Allow anonymous read" ON public.analyses
    FOR SELECT
    TO public
    USING (true);
