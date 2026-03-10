import { supabase } from "@/integrations/supabase/client";

export async function submitWaitlist(email: string, source: string, name?: string) {
  const { data, error } = await supabase.functions.invoke("notify-waitlist", {
    body: { email, name, source },
  });

  if (error) throw error;
  return data;
}
