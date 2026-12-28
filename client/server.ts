import "dotenv/config";
import express, { type ErrorRequestHandler } from "express";
import cors from "cors";
import contactRoutes from "./routes/contact.js";

const app = express();
app.set("trust proxy", 1);

const PORT = Number(process.env.PORT) || 5000;

const allowedOrigins = (process.env.CORS_ORIGIN || "http://localhost:5173")
  .split(",")
  .map((s) => s.trim())
  .filter(Boolean);

app.use(
  cors({
    origin(origin, callback) {
      // allow tools like curl/Postman (no origin) and any configured origin
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true);
        return;
      }
      callback(new Error("Not allowed by CORS"));
    },
  }),
);
app.use(express.json({ limit: "20kb" }));

app.get("/", (_req, res) => {
  res.json({ status: "ok", service: "portfolio-backend" });
});

app.use("/api/contact", contactRoutes);

// fallback error handler (e.g. CORS rejection)
const errorHandler: ErrorRequestHandler = (err: unknown, _req, res, _next) => {
  if (err instanceof Error && err.message === "Not allowed by CORS") {
    res.status(403).json({ error: err.message });
    return;
  }
  const errMsg = err instanceof Error ? err.message : "Unknown error";
  console.error(errMsg);
  res.status(500).json({ error: "Server error." });
};

app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Portfolio backend running on http://localhost:${PORT}`);
});
