-- Database Triggers
-- Automatic user profile creation and timestamp updates

-- Trigger to create profile when new user signs up
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- Trigger to update updated_at timestamp on profile changes  
CREATE TRIGGER update_profiles_updated_at 
  BEFORE UPDATE ON public.profiles 
  FOR EACH ROW 
  EXECUTE FUNCTION public.handle_updated_at();

-- Optional: Profile validation trigger
CREATE OR REPLACE FUNCTION validate_profile_data()
RETURNS TRIGGER 
LANGUAGE plpgsql
AS $$
BEGIN
  -- Validate username format (alphanumeric and underscores only)
  IF NEW.username IS NOT NULL AND NEW.username !~ '^[a-zA-Z0-9_]+$' THEN
    RAISE EXCEPTION 'Username can only contain letters, numbers, and underscores';
  END IF;
  
  -- Ensure username is unique (case insensitive)
  IF NEW.username IS NOT NULL AND EXISTS (
    SELECT 1 FROM public.profiles 
    WHERE LOWER(username) = LOWER(NEW.username) 
    AND id != NEW.id
  ) THEN
    RAISE EXCEPTION 'Username already exists (case insensitive)';
  END IF;
  
  RETURN NEW;
END;
$$;

CREATE TRIGGER validate_profile_before_insert_update 
  BEFORE INSERT OR UPDATE ON public.profiles 
  FOR EACH ROW 
  EXECUTE FUNCTION validate_profile_data();

-- Add trigger comments  
COMMENT ON FUNCTION validate_profile_data() IS 'Validates profile data before insert/update operations';
