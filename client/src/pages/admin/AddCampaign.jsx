import React, { useState } from "react";
import { useAppContext } from "../../context/AppContext";
import toast from "react-hot-toast";

const AddCampaign = () => {
  const { axios } = useAppContext();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [goalAmount, setGoalAmount] = useState("");
  const [files, setFiles] = useState([]);

  const categories = ["health", "education", "disaster", "others"];

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title || !description || !category || !goalAmount) {
      toast.error("Please fill all fields");
      return;
    }

    const campaignData = {
      title,
      description: description.split("\n"),
      category,
      goalAmount: Number(goalAmount),
    };

    const formData = new FormData();
    formData.append("campaignData", JSON.stringify(campaignData));
    files.forEach((file) => formData.append("images", file));

    try {
      const { data } = await axios.post("http://localhost:4001/api/campaign/add", formData);
      if (data.success) {
        toast.success(data.message);
        setTitle("");
        setDescription("");
        setCategory("");
        setGoalAmount("");
        setFiles([]);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  return (
    <div className="flex flex-col justify-center items-center p-4 md:p-16 bg-gray-50 min-h-screen">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 md:p-10 rounded-xl shadow-md w-full max-w-lg flex flex-col gap-6"
      >
        <h2 className="text-3xl font-bold text-primary text-center mb-4">
          Add New Campaign
        </h2>

        {/* Images */}
        <div className="flex flex-wrap gap-3">
          {Array(4)
            .fill("")
            .map((_, idx) => (
              <label key={idx} className="cursor-pointer">
                <input
                  type="file"
                  accept="image/*"
                  hidden
                  onChange={(e) => {
                    const updatedFiles = [...files];
                    updatedFiles[idx] = e.target.files[0];
                    setFiles(updatedFiles);
                  }}
                />
                <div className="w-24 h-24 border border-gray-300 rounded-md flex items-center justify-center">
                  {files[idx] ? (
                    <img
                      src={URL.createObjectURL(files[idx])}
                      alt={`campaign-${idx}`}
                      className="w-full h-full object-cover rounded-md"
                    />
                  ) : (
                    <span className="text-gray-400">Upload</span>
                  )}
                </div>
              </label>
            ))}
        </div>

        {/* Title */}
        <input
          type="text"
          placeholder="Campaign Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="outline-none border border-gray-300 rounded-md px-4 py-2 focus:border-primary"
          required
        />

        {/* Description */}
        <textarea
          placeholder="Campaign Description"
          rows={4}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="outline-none border border-gray-300 rounded-md px-4 py-2 resize-none focus:border-primary"
          required
        />

        {/* Category */}
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="outline-none border border-gray-300 rounded-md px-4 py-2 focus:border-primary"
          required
        >
          <option value="">Select Category</option>
          {categories.map((cat, idx) => (
            <option key={idx} value={cat}>
              {cat.charAt(0).toUpperCase() + cat.slice(1)}
            </option>
          ))}
        </select>

        {/* Goal Amount */}
        <input
          type="number"
          placeholder="Goal Amount"
          value={goalAmount}
          onChange={(e) => setGoalAmount(e.target.value)}
          className="outline-none border border-gray-300 rounded-md px-4 py-2 focus:border-primary"
          required
        />

        {/* Submit */}
        <button
          type="submit"
          className="bg-primary text-white font-medium px-6 py-2.5 rounded-md hover:opacity-90 transition"
        >
          Add Campaign
        </button>
      </form>
    </div>
  );
};

export default AddCampaign;
