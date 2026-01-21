import { createClient } from '@supabase/supabase-js';
const supabaseUrl = process.env.REACT_APP_SUPABASE_URL || 'https://qafxesssubitqctmmudt.supabase.co'
const supabaseKey = process.env.REACT_APP_SUPABASE_ANON_KEY ||'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InFhZnhlc3NzdWJpdHFjdG1tdWR0Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3Njg4OTQ0MzgsImV4cCI6MjA4NDQ3MDQzOH0.PDJY3vxP81XVQG1fA-FBG9Mjp3lSvBSqvPvieB77i_4';
const supabase = createClient(supabaseUrl, supabaseKey);

export { supabase };