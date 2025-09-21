import React, { useEffect, useState } from "react";
import { useAppContext } from "../context/AppContext";
import CampaignCard from "../components/CampaignCard";

const AllCampaigns = () => {
  const { campaigns, searchQuery, setSearchQuery } = useAppContext();
  const [filteredCampaigns, setFilteredCampaigns] = useState([]);

  useEffect(() => {
    if (searchQuery?.length > 0) {
      setFilteredCampaigns(
        campaigns.filter((c) =>
          c.title.toLowerCase().includes(searchQuery.toLowerCase())
        )
      );
    } else {
      setFilteredCampaigns(campaigns);
    }
  }, [campaigns, searchQuery]);

  return (
    <div className="mt-16 px-4 md:px-16 flex flex-col gap-6">
      {/* Page Title */}
      <div className="flex flex-col items-center md:items-start">
        <h1 className="text-3xl md:text-4xl font-bold text">All Campaigns</h1>
        <div className="w-20 h-1 bg-primary rounded-full mt-2"></div>
      </div>

      {/* Search */}
      <div className="mt-4 max-w-md">
        <input
          type="text"
          placeholder="Search campaigns..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full px-4 py-2 border border-gray-300 rounded-md outline-none focus:border-primary"
        />
      </div>

      {/* Campaign Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mt-6">
        {filteredCampaigns.length > 0 ? (
          filteredCampaigns.map((campaign) => (
            <CampaignCard key={campaign._id} campaign={campaign} />
          ))
        ) : (
          <p className="text-center col-span-full text-gray-500">
            No campaigns found.
          </p>
        )}
      </div>
    </div>
  );
};

export default AllCampaigns;
