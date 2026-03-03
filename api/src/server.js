import express from "express";
import { config } from "dotenv";

//routes
import authRoutes from "./routes/auth.routes.js";
import messageRoutes from "./routes/message.routes.js";
config();
const app = express();

const PORT = process.env.PORT || 3000;
app.use("/api/auth", authRoutes);
app.use("/api/message", messageRoutes);
app.listen(PORT, () =>
  console.log(`server is running at : http://localhost:${PORT}`),
);
