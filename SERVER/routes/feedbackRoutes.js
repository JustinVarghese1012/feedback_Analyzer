import express from "express";
import { feedbackSubmit } from "../controller/feedbackController.js";

const router = express.Router();
router.post("/", feedbackSubmit);

export default router;
