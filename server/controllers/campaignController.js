import Campaign from "../models/Campaign.js";
import { v2 as cloudinary } from "cloudinary";

export const addCampaign = async (req, res) => {
  try {
    const campaignData = JSON.parse(req.body.campaignData);
    const files = req.files || [];

    // Upload images to Cloudinary
    const imagesUrl = await Promise.all(
      files.map(async (file) => {
        const result = await cloudinary.uploader.upload(file.path, { resource_type: "image" });
        return result.secure_url;
      })
    );

    await Campaign.create({ ...campaignData, images: imagesUrl });

    res.json({ success: true, message: "Campaign added successfully" });
  } catch (error) {
    console.error(error.message);
    res.status(400).json({ success: false, message: error.message });
  }
};

export const getCampaigns = async (req, res) => {
  try {
    const campaigns = await Campaign.find({});
    res.json({ success: true, campaigns });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getCampaignById = async (req, res) => {
  try {
    const { id } = req.query;
    const campaign = await Campaign.findById(id);
    if (!campaign) return res.status(404).json({ success: false, message: "Campaign not found" });
    res.json({ success: true, campaign });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
