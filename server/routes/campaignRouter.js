import express from "express";
import { addCampaign, getCampaigns, getCampaignById } from "../controllers/campaignController.js";
import { upload } from "../configs/multer.js"; // multer setup for images

const campaignRouter = express.Router();

// Add new campaign (with multiple images)
campaignRouter.post("/add", upload.array("images"), addCampaign);

// Get all campaigns
campaignRouter.get("/list", getCampaigns);

// Get single campaign by id
campaignRouter.get("/id", getCampaignById);

export default campaignRouter;
