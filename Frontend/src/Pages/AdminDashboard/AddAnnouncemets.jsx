import { useState } from "react";
import { Megaphone, UploadCloud } from "lucide-react";
import { useAnnouncementStore } from "../../../store/announcementStore";

export default function AnnouncementUploadForm({ onSubmit }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const { addAnnouncement } = useAnnouncementStore();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title || !description) {
      alert("Please fill in all required fields.");
      return;
    }

    setLoading(true);

    const success = await addAnnouncement({ title, description });
    if (!success) {
      setLoading(false);
      return;
    }

    setLoading(false);
   
    setTitle("");
    setDescription("");
    setFile(null);
  };

  return (
    <div className="max-w-3xl mx-auto bg-white shadow-md rounded-3xl p-8 sm:p-12 ">
      {/* Header */}
      <div className="flex items-center space-x-4 mb-6">
        <div className="bg-blue-600/10 p-4 rounded-2xl flex items-center justify-center">
          <Megaphone className="h-8 w-8 text-blue-600" />
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-800 tracking-tight">
          Create New Announcement
        </h1>
      </div>
      <p className="text-gray-600 mb-8">
        Enter the details for the official announcement. All fields marked with
        <span className="text-red-500"> *</span> are required.
      </p>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Title */}
        <div>
          <label
            htmlFor="title"
            className="block text-sm font-medium text-gray-700 mb-2"
          >
            Title <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            id="title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Enter announcement title"
            className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent shadow-sm hover:shadow-md transition-shadow"
          />
        </div>

        {/* Description */}
        <div>
          <label
            htmlFor="description"
            className="block text-sm font-medium text-gray-700 mb-2"
          >
            Description <span className="text-red-500">*</span>
          </label>
          <textarea
            id="description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Enter announcement description"
            className="w-full border border-gray-300 rounded-xl px-4 py-3 h-32 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent shadow-sm hover:shadow-md transition-shadow resize-none"
          />
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white font-semibold rounded-xl px-6 py-3 text-lg hover:from-blue-700 hover:to-blue-800 transition-all shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? "Uploading..." : "Submit Announcement"}
        </button>
      </form>
    </div>
  );
}
