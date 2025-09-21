import mongoose from "mongoose";

const campaignSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  description: { type: [String], required: true }, // array of strings
  category: { 
    type: String, 
    enum: ["health", "education", "disaster", "others"], 
    required: true 
  },
  goalAmount: { type: Number, required: true },
  raisedAmount: { type: Number, default: 0 },
  images: { type: [String], default: [] },
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  createdAt: { type: Date, default: Date.now },
  status: { type: String, enum: ["active", "closed"], default: "active" }
});

const Campaign = mongoose.models.Campaign || mongoose.model("Campaign", campaignSchema);
export default Campaign;
