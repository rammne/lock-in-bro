import express, { type NextFunction, type Request, type Response } from "express";
import cors from "cors";
import { requireAuth } from "./middleware/auth.js";
import { coursesRouter } from "./routes/courses.js";
import { topicsRouter } from "./routes/topics.js";

export const app = express();
app.use(cors({ origin: process.env.CLIENT_ORIGIN ?? "http://localhost:5173" }));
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
