import express from "express";
import { config } from "dotenv";
import path from "path";

import { ENV } from "./lib/env.js";

//routes
import authRoutes from "./routes/auth.routes.js";
import messageRoutes from "./routes/message.routes.js";

import { connectDB } from "./lib/connectDB.js";

config();
const app = express();
const __dirname = path.resolve();

const PORT = ENV.PORT || 3000;

app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/message", messageRoutes);
if (ENV.NODE_ENV /*  === "production" */) {
  app.use(express.static(path.join(__dirname, "../client/dist")));

  app.use((req, res) => {
    return res.sendFile(path.join(__dirname, "../client/dist", "index.html"));
  });
}

app.listen(PORT, () => {
  console.log(`server is running at : http://localhost:${PORT}`);
  connectDB();
});
