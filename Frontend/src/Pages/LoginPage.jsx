import { useEffect, useState } from "react";
import { Mail, Lock, X } from "lucide-react";
import { useAuthStore } from "../../store/authStore";

export default function LoginModal({ isOpen, onClose }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});
  const { sendLoginRequest, loading, authState } = useAuthStore();

  // useEffect(() => {
  //   if (authState) onClose();
  // }, [authState]);

  const handleSubmit = (e) => {
    e.preventDefault();
    let validationErrors = {};

    if (!email) validationErrors.email = "Email is required";
    else if (!/^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/.test(email))
      validationErrors.email = "Enter a valid email";

    if (!password) validationErrors.password = "Password is required";

    if (Object.keys(validationErrors).length === 0) {
      sendLoginRequest({ email, password });
    }
    setErrors(validationErrors);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center bg-black/40">
      <div
        className="relative mt-20 w-full max-w-md bg-white rounded-3xl shadow-lg p-8
        transform transition-transform duration-800 ease-out
        animate-slideDown
      "
      >
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 w-8 h-8 flex items-center justify-center"
        >
          <X></X>
        </button>

        <h2 className="text-3xl font-bold text-gray-900 mb-2 text-center">
          Welcome Back
        </h2>
        <p className="text-gray-500 text-center mb-6">
          Enter your credentials to access your account
        </p>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label
              htmlFor="email"
              className="block text-sm font-medium text-gray-700 mb-2"
            >
              Email
            </label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="email"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className={`w-full pl-10 pr-4 py-3 rounded-xl border ${
                  errors.email ? "border-red-500" : "border-gray-300"
                } focus:outline-none focus:ring-2 focus:ring-blue-500`}
              />
            </div>
            {errors.email && (
              <p className="text-red-500 text-sm mt-1">{errors.email}</p>
            )}
          </div>

          <div>
            <label
              htmlFor="password"
              className="block text-sm font-medium text-gray-700 mb-2"
            >
              Password
            </label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="password"
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className={`w-full pl-10 pr-4 py-3 rounded-xl border ${
                  errors.password ? "border-red-500" : "border-gray-300"
                } focus:outline-none focus:ring-2 focus:ring-blue-500`}
              />
            </div>
            {errors.password && (
              <p className="text-red-500 text-sm mt-1">{errors.password}</p>
            )}
          </div>

          <div className="text-right">
            <a href="#" className="text-blue-600 hover:text-blue-800 text-sm">
              Forgot Password?
            </a>
          </div>

          <button
            type="submit"
            disabled={loading}
            className={`w-full flex items-center justify-center bg-gradient-to-r from-blue-600 to-blue-700 text-white font-semibold rounded-xl py-3 text-lg shadow-lg transition-all ${
              loading
                ? "opacity-70 cursor-not-allowed"
                : "hover:from-blue-700 hover:to-blue-800"
            }`}
          >
            {loading ? "Loading..." : "Login"}
          </button>
        </form>
      </div>

      {/* Tailwind animation */}
      <style>
        {`
          @keyframes slideDown {
            0% { transform: translateY(-100%) scale(0.9); opacity: 0; }
            100% { transform: translateY(0) scale(1); opacity: 1; }
          }
          .animate-slideDown {
            animation: slideDown 0.5s ease-out forwards;
          }
        `}
      </style>
    </div>
  );
}
