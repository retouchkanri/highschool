import { getSupabaseAdminClient } from "@/lib/supabase";
import { verifyPassword } from "@/lib/password";

/**
 * Checks a submitted email/password pair against the `admins` table. Server-only.
 * Returns false for unknown email / wrong password; throws if the lookup itself
 * fails (Supabase unreachable, table missing, ...), so callers don't report an
 * infrastructure problem as "wrong password".
 */
export async function verifyAdminCredentials(email: string, password: string): Promise<boolean> {
  const { data, error } = await getSupabaseAdminClient()
    .from("admins")
    .select("password_hash")
    .eq("email", email.toLowerCase())
    .maybeSingle();

  if (error) throw new Error(`failed to look up admin: ${error.message}`);
  if (!data) return false;
  return verifyPassword(password, data.password_hash);
}
