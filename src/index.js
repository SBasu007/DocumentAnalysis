import express from "express";
import dotenv from "dotenv";
import routes from "./routes/route.js";

dotenv.config({path:"../.env"});

const app = express();

app.use(express.json({ limit: "10mb" }));

app.use("/api", routes);
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});