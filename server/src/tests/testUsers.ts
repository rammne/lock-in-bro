import { createClient } from "@supabase/supabase-js";
import { supabaseAdmin } from "../supabase.js";
import type { Role } from "../middleware/auth.js";

export interface TestUser {
  id: string;
  token: string;
}

const created: string[] = [];

// Admin-creates a confirmed user, sets the role, signs in for a REAL access token (D-078).
export async function makeUser(role: Role): Promise<TestUser> {
  const email = `test-${role}-${crypto.randomUUID()}@example.test`;
  const password = crypto.randomUUID();
  const { data, error } = await supabaseAdmin.auth.admin.createUser({ email, password, email_confirm: true });
  if (error) throw error;
  created.push(data.user.id);

  if (role === "instructor") {
    const { error: e } = await supabaseAdmin.from("users").update({ u_role: "instructor" }).eq("id", data.user.id);
    if (e) throw e;
  }

  const anon = createClient(process.env.SUPABASE_URL!, process.env.SUPABASE_PUBLISHABLE_KEY!, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
  const { data: session, error: signInError } = await anon.auth.signInWithPassword({ email, password });
  if (signInError) throw signInError;
  return { id: data.user.id, token: session.session.access_token };
}

// Deleting the auth user cascades to users -> courses -> enrollments.
export async function cleanupUsers() {
  for (const id of created.splice(0)) await supabaseAdmin.auth.admin.deleteUser(id);
}
