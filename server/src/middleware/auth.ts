import type { NextFunction, Request, Response } from "express";
import { supabaseAdmin } from "../supabase.js";

export type Role = "student" | "instructor";
export interface AuthUser {
  id: string;
  email: string | undefined;
  role: Role;
}

declare global {
  namespace Express {
    interface Request {
      user?: AuthUser;
    }
  }
}

// Authentication: "who are you?" — verify the Supabase JWT, then load the role from OUR table.
export async function requireAuth(req: Request, res: Response, next: NextFunction) {
  const header = req.headers.authorization;
  const token = header?.startsWith("Bearer ") ? header.slice(7) : undefined;
  if (!token) return res.status(401).json({ error: "Missing bearer token" });

  // getUser() asks Supabase Auth to validate the token (signature + expiry + not revoked).
  const { data, error } = await supabaseAdmin.auth.getUser(token);
  if (error || !data.user) return res.status(401).json({ error: "Invalid or expired token" });

  // Role comes from public.users (not user_metadata), so the user can't grant themselves "instructor".
  const { data: profile, error: dbError } = await supabaseAdmin
    .from("users")
    .select("u_role")
    .eq("id", data.user.id)
    .single();
  if (dbError || !profile) return res.status(401).json({ error: "No profile for this user" });

  req.user = { id: data.user.id, email: data.user.email, role: profile.u_role as Role };
  next();
}

// Authorization: "are you allowed?" — runs after requireAuth on every role-gated route.
export function requireRole(role: Role) {
  return (req: Request, res: Response, next: NextFunction) => {
    if (req.user?.role !== role) return res.status(403).json({ error: `Requires role: ${role}` });
    next();
  };
}
