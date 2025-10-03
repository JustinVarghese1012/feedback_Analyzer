import cors from "cors";
import express from "express";
import dotenv from "dotenv";
import morgan from "morgan";

import cookies from "cookie-parser";

import dbConnect from "./dbConnect.js";

import authRoutes from "./routes/authRoute.js"
import adminRoutes from './routes/adminRoutes.js'
import feedbacRoutes from './routes/feedbackRoutes.js'

dotenv.config();
const app = express();

/* middelwares */
app.use(
  cors({
    origin: process.env.CORS_ORIGIN,
    credentials: true,
  })
);
app.use(morgan("dev"));
app.use(express.json());
app.use(cookies());

dbConnect();

/*routes */
app.use('/api/auth', authRoutes)
app.use('/api/admin', adminRoutes)
app.use('/api/feedback', feedbacRoutes)

const port = process.env.PORT || 5000;
app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
