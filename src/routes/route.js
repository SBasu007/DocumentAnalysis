import express from "express";
import { analyzeDocument } from "../controllers/analyzeController.js";
import { authenticate } from "../middleware/auth.js";

const router = express.Router();

router.post("/document-analyze", authenticate, analyzeDocument);

export default router;