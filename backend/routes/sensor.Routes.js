import express from "express";
import { updateSensorData, getSensorData } from "../controller/sensor.Controller.js";

const router = express.Router();

router.post("/sensor", updateSensorData);
router.get("/sensor", getSensorData);

export default router;
