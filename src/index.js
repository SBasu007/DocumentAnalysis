import dotenv from "dotenv";
dotenv.config();

import express from "express";
import routes from "./routes/route.js";
import job from "./config/cron.js";



const app = express();

app.use(express.json({ limit: "10mb" }));

if (process.env.NODE_ENV === "production") job.start();

app.get("/api/health", (req, res) => {
  res.status(200).json({ status: "ok" });
});

app.use("/api", routes);
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});