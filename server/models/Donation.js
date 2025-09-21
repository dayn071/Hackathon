import mongoose from "mongoose";


const donationSchema = new mongoose.Schema({
_id: ObjectId,
title: String,
description: String,
category: { type: String, enum: ["health", "education", "disaster", "others"] },
goalAmount: Number,
raisedAmount: { type: Number, default: 0 },
createdBy: { type: ObjectId, ref: "User" },
createdAt: Date,
status: { type: String, enum: ["active", "closed"], default: "active" }
})

const Donation = mongoose.models.donation || mongoose.model('donation', donationSchema)

export default Donation;