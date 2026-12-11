import { Router } from "express";
import { supabaseAdmin } from "../supabase.js";
import { requireAuth, requireRole } from "../middleware/auth.js";
import { generateJoinCode, normalizeJoinCode } from "../lib/joinCode.js";

const UNIQUE_VIOLATION = "23505"; // Postgres error code
const MAX_CODE_ATTEMPTS = 5;

export const coursesRouter = Router();
coursesRouter.use(requireAuth); // every route below needs a valid token

// GET /courses — instructor: courses I own · student: courses I'm enrolled in
coursesRouter.get("/", async (req, res) => {
  const user = req.user!;
  if (user.role === "instructor") {
    const { data, error } = await supabaseAdmin
      .from("courses")
      .select("id, name, code, join_code, created_at")
      .eq("instructor_id", user.id)
      .order("created_at", { ascending: false });
    if (error) throw error;
    return res.json(data);
  }
  // Student: join through enrollments; never expose join_code to students.
  const { data, error } = await supabaseAdmin
    .from("enrollments")
    .select("joined_at, courses ( id, name, code )")
    .eq("user_id", user.id)
    .order("joined_at", { ascending: false });
  if (error) throw error;
  res.json(data.map((row) => row.courses));
});

// POST /courses {name, code} — instructor only
coursesRouter.post("/", requireRole("instructor"), async (req, res) => {
  const name = typeof req.body?.name === "string" ? req.body.name.trim() : "";
  const code = typeof req.body?.code === "string" ? req.body.code.trim().toUpperCase() : "";
  if (!name || !code) return res.status(400).json({ error: "name and code are required" });

  // Random codes can collide. Instead of "check then insert" (racy), just insert and
  // let the UNIQUE constraint decide; on a join_code collision, roll a new one.
  for (let attempt = 0; attempt < MAX_CODE_ATTEMPTS; attempt++) {
    const { data, error } = await supabaseAdmin
      .from("courses")
      .insert({ instructor_id: req.user!.id, name, code, join_code: generateJoinCode() })
      .select("id, name, code, join_code, created_at")
      .single();
    if (!error) return res.status(201).json(data);
    if (error.code !== UNIQUE_VIOLATION) throw error;
    if (error.message.includes("courses_code_key")) {
      return res.status(409).json({ error: `Course code ${code} already exists` });
    }
    // else: join_code collision -> loop and retry
  }
  res.status(500).json({ error: "Could not generate a unique join code" });
});

// POST /courses/join {join_code} — student only
coursesRouter.post("/join", requireRole("student"), async (req, res) => {
  const raw = req.body?.join_code;
  if (typeof raw !== "string" || !raw.trim()) {
    return res.status(400).json({ error: "join_code is required" });
  }
  const { data: course, error } = await supabaseAdmin
    .from("courses")
    .select("id, name, code")
    .eq("join_code", normalizeJoinCode(raw))
    .maybeSingle();
  if (error) throw error;
  if (!course) return res.status(404).json({ error: "No class with that code" });

  // Composite PK (course_id, user_id) makes a 2nd insert fail with 23505 -> treat as "already in".
  const { error: insertError } = await supabaseAdmin
    .from("enrollments")
    .insert({ course_id: course.id, user_id: req.user!.id });
  if (insertError && insertError.code !== UNIQUE_VIOLATION) throw insertError;

  res.status(insertError ? 200 : 201).json({ course, alreadyEnrolled: Boolean(insertError) });
});
