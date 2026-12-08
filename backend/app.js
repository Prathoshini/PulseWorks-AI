import express from "express";
import helmet from "helmet";
import cors from "cors";
import cookieParser from "cookie-parser";
import errorHandler from "./middleware/errorHandler.js";
import studentRouter from "./route/studentRouter.js";
import aiRouter from "./route/aiRouter.js";
// Allow React frontend


const app = express();

app.use(cors({
  origin:  process.env.CLIENT_URL,
  credentials: true
}));

app.use(express.json());
app.use(cookieParser());
app.use(helmet());

// Routes
app.use("/api/students", studentRouter);
app.use("/api/ai", aiRouter);

app.get("/api/student", (req, res) => {
  res.json({
    message: "student api"
  });
});

app.get("/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Backend is running"
  });
});

app.use(errorHandler);

export default app;


