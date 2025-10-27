import { useState } from "react";
import { UploadCloud } from "lucide-react";
import { useComplaintStore } from "../../../store/complaintStore";
import { useAuthStore } from "../../../store/authStore";

export default function ComplaintUploadForm({ onSubmit }) {
  const [email, setEmail] = useState("");
  const [category, setCategory] = useState("");
  const [details, setDetails] = useState("");
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const categories = [
    "Electrician",
    "Plumber",
    "Masonry",
    "Janitorial Services",
    "Carpenter",
    "Painter",
  ];

  const { addComplaint } = useComplaintStore();
  const { user, checkAuth } = useAuthStore();





  const validate = () => {
    const newErrors = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!email) newErrors.email = "Email is required";
    else if (!emailRegex.test(email)) newErrors.email = "Invalid email format";

    if (!category) newErrors.category = "Category is required";

    if (!details) newErrors.details = "Details are required";
    else if (details.length < 20)
      newErrors.details = "Details must be at least 20 characters";
    else if (details.length > 1000)
      newErrors.details = "Details cannot exceed 1000 characters";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);

    const success = await addComplaint({
      email,
      reason: category,
      message: details,
    });
    if (!success) {
      setLoading(false);
      return;
    }
    setLoading(false);
    setEmail("");
    setCategory("");
    setDetails("");
    setErrors({});
    if (onSubmit) onSubmit({ email, category, details });
  };

  return (
    <div className="max-w-3xl mx-auto bg-white shadow-md rounded-3xl p-8 sm:p-12 my-8 border border-gray-200">
      <div className="flex items-center space-x-3 mb-6">
        <div className="bg-blue-600/10 p-4 rounded-2xl flex items-center justify-center">
          <UploadCloud className="h-8 w-8 text-blue-600" />
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-800 tracking-tight">
          Submit a Complaint
        </h1>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Email */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Email <span className="text-red-500">*</span>
          </label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            className={`w-full border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-600 ${
              errors.email ? "border-red-500" : "border-gray-300"
            }`}
          />
          {errors.email && (
            <p className="text-red-500 text-sm mt-1">{errors.email}</p>
          )}
        </div>

        {/* Category */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Category <span className="text-red-500">*</span>
          </label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className={`w-full border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-600 ${
              errors.category ? "border-red-500" : "border-gray-300"
            }`}
          >
            <option value="">Select a category</option>
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
          {errors.category && (
            <p className="text-red-500 text-sm mt-1">{errors.category}</p>
          )}
        </div>

        {/* Details */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Details <span className="text-red-500">*</span>
          </label>
          <textarea
            value={details}
            onChange={(e) => setDetails(e.target.value)}
            placeholder="Provide detailed description of the complaint"
            className={`w-full border rounded-xl px-4 py-3 h-32 focus:outline-none focus:ring-2 focus:ring-blue-600 resize-none ${
              errors.details ? "border-red-500" : "border-gray-300"
            }`}
          />
          <div className="flex justify-between text-sm text-gray-500 mt-1">
            {errors.details && (
              <span className="text-red-500">{errors.details}</span>
            )}
            <span>{details.length}/1000</span>
          </div>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white font-semibold rounded-xl px-6 py-3 text-lg hover:from-blue-700 hover:to-blue-800 transition-all shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? "Submitting..." : "Submit Complaint"}
        </button>
      </form>
    </div>
  );
}
