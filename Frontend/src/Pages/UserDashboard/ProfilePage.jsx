import { useState } from "react";
import { Camera, X } from "lucide-react";
import AnnouncementCarousel from "../../Componennts/Annouincement";
import { useAuthStore } from "../../../store/authStore";
import LoadingSpinner from "../../Componennts/LoadingSpinner";

export default function UserProfilePage({ announcementComponent }) {
  const [profilePic, setProfilePic] = useState(null);
  const [tempProfilePic, setTempProfilePic] = useState(null);
  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const [prevPassword, setPrevPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [errors, setErrors] = useState({});
  const { user: userInfo, loading } = useAuthStore();

  const handleProfileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setTempProfilePic(URL.createObjectURL(file));
    }
  };

  const cancelProfileChange = () => setTempProfilePic(null);
  const uploadProfileChange = () => {
    setProfilePic(tempProfilePic);
    setTempProfilePic(null);
  };

  // const userInfo = {
  //   name: "John Doe",
  //   email: "user@example.com",
  //   mobile: "+1 (555) 123-4567",
  //   houseNumber: "1234",
  //   designation: "Citizen Service Officer",
  // };

  const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{6}$/;

  const handlePasswordSubmit = (e) => {
    e.preventDefault();
    let tempErrors = {};

    if (!passwordRegex.test(prevPassword))
      tempErrors.prevPassword = "Invalid previous password.";
    if (!passwordRegex.test(newPassword))
      tempErrors.newPassword =
        "Password must have 6 chars, upper, lower & digit.";
    if (newPassword !== confirmPassword)
      tempErrors.confirmPassword = "Passwords do not match.";

    setErrors(tempErrors);

    if (Object.keys(tempErrors).length === 0) {
      alert("Password changed successfully!");
      setPrevPassword("");
      setNewPassword("");
      setConfirmPassword("");
      setShowPasswordModal(false);
    }
  };
  if (loading) return <LoadingSpinner />;

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
        <div>
          <AnnouncementCarousel></AnnouncementCarousel>
        </div>
        <div className="bg-white shadow-lg rounded-3xl p-6 sm:p-12">
          <div className="flex flex-col lg:flex-row items-center lg:items-start space-y-6 lg:space-y-0 lg:space-x-12">
            {/* Profile Picture */}
            <div className="flex flex-col items-center sm:items-start space-y-2">
              <div className="relative">
                <div className="w-32 h-32 sm:w-36 sm:h-36 lg:w-40 lg:h-40 rounded-full border-4 border-blue-600 overflow-hidden shadow-md">
                  <img
                    src={
                      tempProfilePic ||
                      profilePic ||
                      "https://www.gravatar.com/avatar/?d=mp&s=200"
                    }
                    alt="Profile"
                    className="w-full h-full object-cover"
                  />
                </div>
                <label className="absolute bottom-0 right-0 bg-blue-600 hover:bg-blue-700 rounded-full p-2 cursor-pointer shadow-md">
                  <Camera className="text-white w-5 h-5" />
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleProfileChange}
                    className="hidden"
                  />
                </label>
              </div>

              {tempProfilePic && (
                <div className="flex space-x-2 mt-2">
                  <button
                    onClick={uploadProfileChange}
                    className="px-4 py-2 bg-blue-600 text-white rounded-xl shadow hover:bg-blue-700 transition"
                  >
                    Upload
                  </button>
                  <button
                    onClick={cancelProfileChange}
                    className="px-4 py-2 bg-gray-300 text-gray-700 rounded-xl shadow hover:bg-gray-400 transition"
                  >
                    Cancel
                  </button>
                </div>
              )}
            </div>

            {/* User Info */}
            <div className="flex-1 space-y-4 w-full">
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-800">
                User Profile
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 w-full">
                <div className="bg-gray-50 rounded-xl p-4 shadow-sm border border-gray-200">
                  <p className="text-sm text-gray-500">Name</p>
                  <p className="mt-1 text-gray-800 font-medium">
                    {userInfo?.name}
                  </p>
                </div>
                <div className="bg-gray-50 rounded-xl p-4 shadow-sm border border-gray-200">
                  <p className="text-sm text-gray-500">Email</p>
                  <p className="mt-1 text-gray-800 font-medium">
                    {userInfo?.email}
                  </p>
                </div>
                <div className="bg-gray-50 rounded-xl p-4 shadow-sm border border-gray-200">
                  <p className="text-sm text-gray-500">Mobile Number</p>
                  <p className="mt-1 text-gray-800 font-medium">
                    {userInfo?.mobileNumber}
                  </p>
                </div>
                <div className="bg-gray-50 rounded-xl p-4 shadow-sm border border-gray-200">
                  <p className="text-sm text-gray-500">House Number</p>
                  <p className="mt-1 text-gray-800 font-medium">
                    {userInfo?.houseNumber}
                  </p>
                </div>
                <div className="bg-gray-50 rounded-xl p-4 shadow-sm border border-gray-200 sm:col-span-2">
                  <p className="text-sm text-gray-500">Designation</p>
                  <p className="mt-1 text-gray-800 font-medium">
                    {userInfo?.designation}
                  </p>
                </div>
              </div>

              <button
                onClick={() => setShowPasswordModal(true)}
                className="mt-6 w-full sm:w-auto px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl shadow-md font-medium transition"
              >
                Change Password
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Change Password Modal */}
      {showPasswordModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm animate-fadeIn">
          <div className="bg-white rounded-3xl shadow-2xl w-full max-w-md p-8 relative transform transition-transform duration-300 scale-95 animate-scaleUp">
            <button
              onClick={() => setShowPasswordModal(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-700 transition"
            >
              <X size={24} />
            </button>

            <div className="text-center mb-6">
              <h3 className="text-2xl font-bold text-gray-900 mb-2">
                Change Password
              </h3>
              <p className="text-gray-500 text-sm">
                Ensure your new password has at least 6 characters, an
                uppercase, lowercase, and a digit.
              </p>
            </div>

            <form className="space-y-5" onSubmit={handlePasswordSubmit}>
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">
                  Previous Password
                </label>
                <input
                  type="password"
                  value={prevPassword}
                  onChange={(e) => setPrevPassword(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                />
                {errors.prevPassword && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.prevPassword}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">
                  New Password
                </label>
                <input
                  type="password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                />
                {errors.newPassword && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.newPassword}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">
                  Confirm New Password
                </label>
                <input
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                />
                {errors.confirmPassword && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.confirmPassword}
                  </p>
                )}
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white rounded-2xl font-semibold shadow-lg transition-all"
              >
                Save Password
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
