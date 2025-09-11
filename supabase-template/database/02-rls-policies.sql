-- Row Level Security (RLS) Policies
-- Enables secure access to data based on user authentication

-- Enable RLS on profiles table
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

-- Profiles policies
-- Users can read and update their own profile
CREATE POLICY "Users can view their own profile" ON public.profiles
  FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can update their own profile" ON public.profiles
  FOR UPDATE USING (auth.uid() = id);

CREATE POLICY "Users can insert their own profile" ON public.profiles
  FOR INSERT WITH CHECK (auth.uid() = id);

-- Optional: Allow public profile viewing (uncomment if needed)
-- CREATE POLICY "Anyone can view public profiles" ON public.profiles
--   FOR SELECT USING (true);

-- Grant necessary permissions
GRANT USAGE ON SCHEMA public TO anon, authenticated;

-- Profiles table permissions
GRANT SELECT, INSERT, UPDATE ON public.profiles TO authenticated;
-- GRANT SELECT ON public.profiles TO anon; -- Uncomment for public profile features

-- Sequence permissions
GRANT USAGE ON ALL SEQUENCES IN SCHEMA public TO anon, authenticated;
