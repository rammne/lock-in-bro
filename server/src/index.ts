import "dotenv/config";
import { app } from "./app.js";

const port = Number(process.env.PORT ?? 3001);
// 127.0.0.1, not 0.0.0.0: only processes on this PC (cloudflared) can reach the API,
// so nobody on the same Wi-Fi can bypass the tunnel. Override with HOST if ever needed.
const host = process.env.HOST ?? "127.0.0.1";
app.listen(port, host, () => console.log(`API on http://${host}:${port}`));
