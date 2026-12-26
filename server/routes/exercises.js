import { Router } from "express";
import exercises from "../data/exercises.js";

const router = Router();

router.get("/", (req, res) => res.json({ exercises }));

export default router;
