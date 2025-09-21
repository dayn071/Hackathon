import React from "react";
import { useAppContext } from "../../context/AppContext";
import toast from "react-hot-toast";

const CampaignList = () => {
  const { campaigns, axios, fetchDonations } = useAppContext();

  const toggleStatus = async (id, newStatus) => {
    try {
      const { data } = await axios.post("http://localhost:4001/api/campaign/status", {
        id,
        status: newStatus,
      });

      if (data.success) {
        fetchDonations(); // refresh campaigns after update
        toast.success(data.message);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  return (
    <div className="no-scrollbar flex-1 h-[95vh] overflow-y-scroll flex flex-col justify-start p-4 md:p-10">
      <h2 className="text-2xl font-semibold text-primary mb-6">All Campaigns</h2>
      <div className="overflow-x-auto">
        <table className="min-w-full bg-white border border-gray-300 rounded-md">
          <thead className="bg-gray-100 text-gray-800">
            <tr>
              <th className="px-4 py-3 text-left">Campaign</th>
              <th className="px-4 py-3 text-left">Category</th>
              <th className="px-4 py-3 text-left">Status</th>
            </tr>
          </thead>
          <tbody>
            {campaigns.length > 0 ? (
              campaigns.map((campaign) => (
                <tr
                  key={campaign._id}
                  className={`border-t border-gray-200 hover:bg-gray-50 transition ${
                    campaign.status === "closed" ? "opacity-60" : ""
                  }`}
                >
                  {/* Campaign Image + Title */}
                  <td className="px-4 py-3 flex items-center gap-3">
                    <div className="w-16 h-16 border border-gray-300 rounded overflow-hidden flex-shrink-0">
                      {campaign.images && campaign.images[0] ? (
                        <img
                          src={campaign.images[0]}
                          alt={campaign.title}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full bg-gray-200 flex items-center justify-center text-gray-400">
                          No Image
                        </div>
                      )}
                    </div>
                    <span className="truncate">{campaign.title}</span>
                  </td>

                  {/* Category */}
                  <td className="px-4 py-3">{campaign.category}</td>

                  {/* Status Toggle */}
                  <td className="px-4 py-3">
                    <label className="relative inline-flex items-center cursor-pointer gap-3">
                      <input
                        type="checkbox"
                        className="sr-only peer"
                        checked={campaign.status === "active"}
                        onChange={() =>
                          toggleStatus(
                            campaign._id,
                            campaign.status === "active" ? "closed" : "active"
                          )
                        }
                      />
                      <div className="w-12 h-7 bg-gray-300 rounded-full peer-checked:bg-primary transition-colors duration-200"></div>
                      <span className="dot absolute left-1 top-1 w-5 h-5 bg-white rounded-full transition-transform duration-200 ease-in-out peer-checked:translate-x-5"></span>
                    </label>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan={3}
                  className="text-center py-6 text-gray-500"
                >
                  No campaigns found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default CampaignList;
