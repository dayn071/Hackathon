import React from "react";
import { useNavigate } from "react-router-dom";

const CampaignCard = ({ campaign }) => {
  const navigate = useNavigate();

  // Calculate days left
  const daysLeft = campaign.status === "active"
    ? Math.max(
        0,
        Math.ceil(
          (new Date(campaign.endDate || Date.now()) - new Date(campaign.createdAt)) /
            (1000 * 60 * 60 * 24)
        )
      )
    : 0;

  const handleClick = () => {
    navigate(`/campaign/${campaign._id}`);
  };

  return (
    <div
      onClick={handleClick}
      className="cursor-pointer bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-200"
    >
      <img
        src={campaign.images?.[0] || "https://via.placeholder.com/300x200"}
        alt={campaign.title}
        className="w-full h-40 object-cover"
      />

      <div className="p-4 flex flex-col gap-2">
        <h3 className="text-lg font-semibold text-primary">{campaign.title}</h3>
        <p className="text-gray-600 text-sm">{campaign.category}</p>
        
        <div className="flex justify-between text-sm text-gray-700">
          <span>Raised: {campaign.raisedAmount}/{campaign.goalAmount}</span>
          <span>{daysLeft > 0 ? `${daysLeft} days left` : "Completed"}</span>
        </div>

        <div className="w-full bg-gray-200 h-2 rounded-full mt-2">
          <div
            className="bg-primary h-2 rounded-full"
            style={{
              width: `${Math.min(
                100,
                (campaign.raisedAmount / campaign.goalAmount) * 100
              )}%`,
            }}
          ></div>
        </div>
      </div>
    </div>
  );
};

export default CampaignCard;
