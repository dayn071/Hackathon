import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useAppContext } from "../context/AppContext";
import toast from "react-hot-toast";

const CampaignDetails = () => {
  const { id } = useParams();
  const { axios } = useAppContext();
  const [campaign, setCampaign] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCampaign = async () => {
      try {
        const { data } = await axios.get(`http://localhost:4001/api/campaign/id?id=${id}`);
        if (data.success) {
          setCampaign(data.campaign);
        } else {
          toast.error(data.message);
        }
      } catch (error) {
        toast.error(error.message);
      }
      setLoading(false);
    };

    fetchCampaign();
  }, [id]);

  if (loading) return <p className="text-center mt-10">Loading...</p>;
  if (!campaign) return <p className="text-center mt-10">Campaign not found</p>;

  const daysLeft =
    campaign.status === "active"
      ? Math.max(
          0,
          Math.ceil(
            (new Date(campaign.endDate || Date.now()) -
              new Date(campaign.createdAt)) /
              (1000 * 60 * 60 * 24)
          )
        )
      : 0;

  const progress = Math.min(
    100,
    (campaign.raisedAmount / campaign.goalAmount) * 100
  );

  return (
    <div className="max-w-5xl mx-auto p-4 md:p-16 flex flex-col gap-6">
      {/* Title & Category */}
      <h1 className="text-4xl font-bold text-primary">{campaign.title}</h1>
      <p className="text-gray-600">{campaign.category}</p>

      {/* Images */}
      <div className="flex flex-wrap gap-4 mt-4">
        {campaign.images && campaign.images.length > 0 ? (
          campaign.images.map((img, index) => (
            <img
              key={idx}
              src={img}
              alt={`campaign-${idx}`}
              className="w-full md:w-1/3 h-60 object-cover rounded-lg"
            />
          ))
        ) : (
          <div className="w-full h-60 bg-gray-200 rounded-lg flex items-center justify-center">
            No Image
          </div>
        )}
      </div>

      {/* Description */}
      <div className="text-gray-700 space-y-2 mt-4">
        {campaign.description.map((line, idx) => (
          <p key={idx}>{line}</p>
        ))}
      </div>

      {/* Progress */}
      <div className="mt-6">
        <div className="flex justify-between text-gray-700 mb-2">
          <span>
            Raised: {campaign.raisedAmount} / {campaign.goalAmount}
          </span>
          <span>{daysLeft > 0 ? `${daysLeft} days left` : "Completed"}</span>
        </div>
        <div className="w-full bg-gray-200 h-3 rounded-full">
          <div
            className="bg-primary h-3 rounded-full"
            style={{ width: `${progress}%` }}
          ></div>
        </div>
      </div>

      {/* Donate Button */}
      {campaign.status === "active" ? (
        <button className="mt-6 bg-primary text-white px-6 py-2.5 rounded-md hover:opacity-90 transition">
          Donate Now
        </button>
      ) : (
        <p className="mt-6 text-red-500 font-medium">
          This campaign is completed
        </p>
      )}
    </div>
  );
};

export default CampaignDetails;
