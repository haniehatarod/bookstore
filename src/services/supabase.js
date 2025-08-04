import { createClient } from "@supabase/supabase-js";

export const supabaseUrl = "https://heeczxpbnxgncividbwr.supabase.co";
const supabaseKey =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImhlZWN6eHBibnhnbmNpdmlkYndyIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTM4Njk3MDQsImV4cCI6MjA2OTQ0NTcwNH0.cdBG-tL2cw6I_OrbvoZBw5MA8cofThnCIOuLYHHRoXE";
export  const supabaseHeader = {
  apikey: supabaseKey,
  Authorization: `Bearer ${supabaseKey}`,
  "Content-Type": "application/json",
};
export async function supabaseHeaders() {
  const {
    data: { session },
  } = await supabase.auth.getSession();

  return {
    apikey: supabaseKey,
    Authorization: `Bearer ${session?.access_token}`,
    "Content-Type": "application/json",
  };
}
const supabase = createClient(supabaseUrl, supabaseKey);
export default supabase;
