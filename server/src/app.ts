import express, { type NextFunction, type Request, type Response } from "express";
import cors from "cors";
import { requireAuth } from "./middleware/auth.js";
import { coursesRouter } from "./routes/courses.js";
import { topicsRouter } from "./routes/topics.js";

// CORS allow-list. CLIENT_ORIGIN may hold several origins, comma-separated, exact match only
// (scheme + host + port, no trailing slash). Production refuses to boot without it.
function allowedOrigins(): string[] {
  const raw = process.env.CLIENT_ORIGIN?.trim();
  if (!raw) {
    if (process.env.NODE_ENV === "production") {
      throw new Error("CLIENT_ORIGIN must be set in production (e.g. https://app.example.com)");
    }
    return ["http://localhost:5173"];
  }
  return raw.split(",").map((o) => o.trim().replace(/\/$/, "")).filter(Boolean);
}

export const app = express();
app.disable("x-powered-by");
app.use(cors({ origin: allowedOrigins() }));
app.use(express.json());

app.get("/health", (_req, res) => {
  res.json({ ok: true });
});

app.get("/me", requireAuth, (req, res) => {
  const { id, email, role } = req.user!;
  res.json({ id, email, u_role: role }); // D-079 contract
});

// topicsRouter first: it has no router-wide middleware, so unmatched paths fall through untouched,
// and /courses/:id/topics doesn't run coursesRouter's requireAuth a second time.
app.use(topicsRouter); // /courses/:id/topics and /topics/:id/* (auth applied per route)
app.use("/courses", coursesRouter);

// Express 5 forwards rejected async handlers here automatically.
app.use((err: unknown, _req: Request, res: Response, _next: NextFunction) => {
  console.error(err);
  res.status(500).json({ error: "Internal server error" });
});
