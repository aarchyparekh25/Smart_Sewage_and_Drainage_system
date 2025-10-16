import dotenv from "dotenv";
dotenv.config();

import express from "express";
import cors from "cors";
import sensorRoutes from "./routes/sensor.Routes.js";
import userRoutes from "./routes/user.route.js";
import mongoose from "mongoose";

const app = express();
app.use(cors());
app.use(express.json());

const MONGODB_URI = process.env.MONGODB_URI ;
mongoose.connect(MONGODB_URI).then(() => console.log("Mongo connected")).catch(() => console.error("Mongo connection failed"));

app.use("/", sensorRoutes);
app.use("/", userRoutes);

const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
