import { supabaseAdmin } from "../supabase.js";
import type { AuthUser } from "../middleware/auth.js";
import type { TopicStatus } from "./weekStatus.js";

// "Can this user see this course?" Instructor: must own it. Student: must be enrolled.
// Returns an HTTP status to send, or null when allowed.
export async function courseAccess(courseId: string, user: AuthUser): Promise<404 | 403 | null> {
  const { data: course, error } = await supabaseAdmin
    .from("courses")
    .select("id, instructor_id")
    .eq("id", courseId)
    .maybeSingle();
  if (error) throw error;
  if (!course) return 404;

  if (user.role === "instructor") return course.instructor_id === user.id ? null : 403;

  const { data: enrollment, error: e2 } = await supabaseAdmin
    .from("enrollments")
    .select("course_id")
    .eq("course_id", courseId)
    .eq("user_id", user.id)
    .maybeSingle();
  if (e2) throw e2;
  return enrollment ? null : 403;
}

export interface TopicRow {
  id: string;
  course_id: string;
  week: number;
  title: string;
  status: TopicStatus;
  opened_at: string | null;
  closed_at: string | null;
}

// Load a topic, then run the course check on its course.
export async function topicAccess(topicId: string, user: AuthUser): Promise<{ status: 404 | 403 } | { topic: TopicRow }> {
  const { data: topic, error } = await supabaseAdmin
    .from("topics")
    .select("id, course_id, week, title, status, opened_at, closed_at")
    .eq("id", topicId)
    .maybeSingle();
  if (error) throw error;
  if (!topic) return { status: 404 };
  const denied = await courseAccess(topic.course_id, user);
  return denied ? { status: denied } : { topic: topic as TopicRow };
}
