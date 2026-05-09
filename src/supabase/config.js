import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://khhueqfspllcqrywycxb.supabase.co";

// Publishable key ki jagah Legacy anon key use karo
const supabaseKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImtoaHVlcWZzcGxsY3FyeXd5Y3hiIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzgyOTk3NTUsImV4cCI6MjA5Mzg3NTc1NX0.y2081f_eqBlVV5EIKSoHmVGxNcLYc-HueJHzar8MkQI"; // Legacy anon key paste karo

export const supabase = createClient(supabaseUrl, supabaseKey);