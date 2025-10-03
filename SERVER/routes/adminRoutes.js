import express from "express";
import { verifyRole, verifyToken } from "../middleware/authMiddleware.js";
import { getFeedbacks } from "../controller/adminController.js";

const router = express.Router();
router.get("/feedbacks", verifyToken, verifyRole("admin"), getFeedbacks);
export default router;
