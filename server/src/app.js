import express, { urlencoded } from "express";
import cors from "cors";
import cookieparser from "cookie-parser";

const app = express();

app.use(
  cors({
    origin: process.env.CORS_ORIGIN,
    credentials: true,
  })
);

app.use(express.json({ limit: "30mb" }));
app.use(urlencoded({ extended: true, limit: "30mb" }));
app.use(express.static("public"));
app.use(cookieparser());

import userRouter from "./routes/user.routes.js";

app.use("/api/v1/users", userRouter);

export { app };
