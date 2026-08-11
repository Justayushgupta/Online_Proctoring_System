import express from "express";
import cors from "cors";
import helmet from "helmet";
import compression from "compression";
import cookieParser from "cookie-parser";
import morgan from "morgan";
import rateLimit from "express-rate-limit";

import { env } from "./config/env.js";
import { notFoundMiddleware } from "./middleware/notFoundMiddleware.js";
import { errorMiddleware } from "./middleware/errorMiddleware.js";

import authRoutes from "./routes/authRoutes.js";
import examRoutes from "./routes/examRoutes.js";
import candidateRoutes from "./routes/candidateRoutes.js";
import attemptRoutes from "./routes/attemptRoutes.js";
import violationRoutes from "./routes/violationRoutes.js";
import reportRoutes from "./routes/reportRoutes.js";

const app = express();

app.set("trust proxy", 1);

app.use(
  helmet({
    crossOriginResourcePolicy: {
      policy: "cross-origin"
    }
  })
);

app.use(
  cors({
    origin: env.clientUrl,
    credentials: true
  })
);

app.use(
  rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 200,
    standardHeaders: "draft-8",
    legacyHeaders: false
  })
);

app.use(compression());

app.use(
  express.json({
    limit: "1mb"
  })
);

app.use(
  express.urlencoded({
    extended: true,
    limit: "1mb"
  })
);

app.use(cookieParser());

app.use(morgan("dev"));

app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Online Proctoring API is running",
    environment: env.nodeEnv,
    timestamp: new Date().toISOString()
  });
});

app.use("/api/auth", authRoutes);

app.use("/api/exams", examRoutes);

app.use(
  "/api/candidates",
  candidateRoutes
);

app.use(
  "/api/attempts",
  attemptRoutes
);

app.use(
  "/api/violations",
  violationRoutes
);

app.use(
  "/api/reports",
  reportRoutes
);

app.use(notFoundMiddleware);

app.use(errorMiddleware);

export default app;