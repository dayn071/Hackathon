import express from "express";
import { sendMessage } from "../controllers/contactController.js";

const contactRouter = express.Router();

// POST /api/contact
contactRouter.post("/api/contact", sendMessage);

export default contactRouter;
