import express from "express";
import send from "../controllers/message.controllers.js";

const router = express.Router();

router.get("/send", send);
// router("/login");
// router("/logout");

export default router;
