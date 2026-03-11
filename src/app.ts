// src/app.ts
import express from "express";
import helmet from "helmet";
import cors from "cors";
import hpp from "hpp";
import morgan from "morgan";
import rateLimit from "express-rate-limit";

const app = express();

// middleware
app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(hpp());
app.use(morgan("dev"));
app.use(
  rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 100,
  })
);

// test route
app.get("/", (req, res) => {
  res.send("Server running");
});

export default app;