import { useState } from "react";
import { LifeBuoy } from "lucide-react";

export default function HelpForm({ onSubmit }) {
  const [email, setEmail] = useState("");
  const [reason, setReason] = useState("");
  const [customReason, setCustomReason] = useState("");
  const [detail, setDetail] = useState("");
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const predefinedReasons = [
    "Technical Issue",
    "Account Support",
    "Feedback",
    "Other",
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();

    const tempErrors = {};
    let hasError = false;

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.trim()) {
      tempErrors.email = "Email is required";
      hasError = true;
    } else if (!emailRegex.test(email)) {
      tempErrors.email = "Enter a valid email";
      hasError = true;
    }

    // Reason validation
    if (!reason) {
      tempErrors.reason = "Reason is required";
      hasError = true;
    }
    if (reason === "Other" && !customReason.trim()) {
      tempErrors.customReason = "Custom reason is required";
      hasError = true;
    }

    // Detail validation
    if (!detail.trim()) {
      tempErrors.detail = "Detail is required";
      hasError = true;
    } else if (detail.length < 50) {
      tempErrors.detail = "Detail must be at least 50 characters";
      hasError = true;
    } else if (detail.length > 1000) {
      tempErrors.detail = "Detail must not exceed 1000 characters";
      hasError = true;
    }

    setErrors(tempErrors);
    if (hasError) return;

    setLoading(true);
    // Simulate API call
    await new Promise((res) => setTimeout(res, 1000));
    setLoading(false);

    alert("Help request submitted successfully!");
    setEmail("");
    setReason("");
    setCustomReason("");
    setDetail("");
    setErrors({});
  };

  return (
    <div className="max-w-3xl mx-auto bg-white shadow-2xl rounded-3xl p-8 sm:p-12 border border-gray-200 my-8">
      {/* Header */}
      <div className="flex items-center space-x-4 mb-6">
        <div className="bg-blue-600/10 p-4 rounded-2xl flex items-center justify-center">
          <LifeBuoy className="h-8 w-8 text-blue-600" />
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-800 tracking-tight">
          Submit a Help Request
        </h1>
      </div>
      <p className="text-gray-600 mb-8">
        Fill out the form below to submit your help request. Fields marked with
        <span className="text-red-500"> *</span> are required.
      </p>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Email */}
        <div>
          <label
            htmlFor="email"
            className="block text-sm font-medium text-gray-700 mb-2"
          >
            Email <span className="text-red-500">*</span>
          </label>
          <input
            type="email"
            id="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setErrors((prev) => ({ ...prev, email: null }));
            }}
            placeholder="Enter your email"
            className={`w-full border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-600 shadow-sm hover:shadow-md transition-shadow ${
              errors.email ? "border-red-500 ring-red-400" : "border-gray-300"
            }`}
          />
          {errors.email && (
            <p className="text-red-500 text-sm mt-1">{errors.email}</p>
          )}
        </div>

        {/* Reason */}
        <div>
          <label
            htmlFor="reason"
            className="block text-sm font-medium text-gray-700 mb-2"
          >
            Reason <span className="text-red-500">*</span>
          </label>
          <select
            id="reason"
            value={reason}
            onChange={(e) => {
              setReason(e.target.value);
              setErrors((prev) => ({ ...prev, reason: null }));
            }}
            className={`w-full border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-600 shadow-sm hover:shadow-md transition-shadow ${
              errors.reason ? "border-red-500 ring-red-400" : "border-gray-300"
            }`}
          >
            <option value="">Select a reason</option>
            {predefinedReasons.map((r) => (
              <option key={r} value={r}>
                {r}
              </option>
            ))}
          </select>
          {errors.reason && (
            <p className="text-red-500 text-sm mt-1">{errors.reason}</p>
          )}
        </div>

        {/* Custom Reason */}
        {reason === "Other" && (
          <div>
            <label
              htmlFor="customReason"
              className="block text-sm font-medium text-gray-700 mb-2"
            >
              Custom Reason <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              id="customReason"
              value={customReason}
              onChange={(e) => {
                setCustomReason(e.target.value);
                setErrors((prev) => ({ ...prev, customReason: null }));
              }}
              placeholder="Enter custom reason"
              className={`w-full border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-600 shadow-sm hover:shadow-md transition-shadow ${
                errors.customReason
                  ? "border-red-500 ring-red-400"
                  : "border-gray-300"
              }`}
            />
            {errors.customReason && (
              <p className="text-red-500 text-sm mt-1">{errors.customReason}</p>
            )}
          </div>
        )}

        {/* Detail */}
        <div>
          <label
            htmlFor="detail"
            className="block text-sm font-medium text-gray-700 mb-2"
          >
            Detail <span className="text-red-500">*</span>
          </label>
          <textarea
            id="detail"
            value={detail}
            onChange={(e) => {
              setDetail(e.target.value);
              setErrors((prev) => ({ ...prev, detail: null }));
            }}
            placeholder="Provide detailed description (50-1000 characters)"
            className={`w-full border rounded-xl px-4 py-3 h-32 focus:outline-none focus:ring-2 focus:ring-blue-600 shadow-sm hover:shadow-md transition-shadow resize-none ${
              errors.detail ? "border-red-500 ring-red-400" : "border-gray-300"
            }`}
          />
          <p className="text-gray-500 text-sm mt-1">
            {detail.length} / 1000 characters
          </p>
          {errors.detail && (
            <p className="text-red-500 text-sm mt-1">{errors.detail}</p>
          )}
        </div>

        {/* Submit */}
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white font-semibold rounded-xl px-6 py-3 text-lg hover:from-blue-700 hover:to-blue-800 transition-all shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? "Submitting..." : "Submit Request"}
        </button>
      </form>
    </div>
  );
}
