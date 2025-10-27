import React, { useState, useEffect } from "react";
import {
  Search,
  Eye,
  EyeOff, // New icon for hiding password
  Edit,
  Trash2,
  X,
  Save,
  Users,
  Phone,
  Mail,
  Home,
  Briefcase,
  Calendar,
  Loader2,
  LayoutGrid,
  Table as TableIcon,
} from "lucide-react";
import { useAdminStore } from "../../../store/adminStore";

const UserManagement = () => {
  const [users, setUsers] = useState([]);

  const [searchTerm, setSearchTerm] = useState("");
  const [filteredUsers, setFilteredUsers] = useState(users);

  const [selectedUser, setSelectedUser] = useState(null);
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);

  const [editingUser, setEditingUser] = useState(null);
  const [originalUser, setOriginalUser] = useState(null);
  const [loading, setLoading] = useState(false);
  const [viewMode, setViewMode] = useState("card");

  // New states for validation and password visibility
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);

  const {
    userRecords,
    getUserRecords,
    hasMore: more,
    deleteUser,
    updateUser,
  } = useAdminStore();
  const [lastUserId, setLastUserId] = useState(null);
  const [hasMore, setHasMore] = useState(true);

  useEffect(() => {
    const filtered = users.filter(
      (user) =>
        user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.designation.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.houseNumber.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredUsers(filtered);
  }, [searchTerm, users]);

  useEffect(() => {
    fetchUsers();
  }, []);

  useEffect(() => {
    setUsers(userRecords);
    setHasMore(more);
  }, [userRecords]);

  const fetchUsers = async (lastId = null) => {
    setLoading(true);
    await getUserRecords(lastId);
    setLoading(false);
  };

  const handleLoadMore = () => {
    const lastId = users.length > 0 ? users[users.length - 1]._id : null;
    if (lastId) {
      setLastUserId(lastId);
      fetchUsers(lastId);
    }
  };

  const formatDate = (dateString) =>
    new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });

  const handleView = (user) => {
    setSelectedUser(user);
    setIsViewModalOpen(true);
  };

  const handleEdit = (user) => {
    setOriginalUser(user);
    setEditingUser({ ...user, password: "" });
    setIsEditModalOpen(true);
  };

  const validateForm = () => {
    const newErrors = {};

    // Email validation
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(editingUser.email)) {
      newErrors.email = "Please enter a valid email address.";
    }

    // Mobile number validation
    if (!/^\d{11}$/.test(editingUser.mobileNumber)) {
      newErrors.mobileNumber = "Mobile number must be exactly 11 digits.";
    }

    // Password validation (only if password is being changed)
    if (editingUser.password) {
      if (editingUser.password.length < 8) {
        newErrors.password = "Password must be at least 8 characters long.";
      } else if (!/[A-Z]/.test(editingUser.password)) {
        newErrors.password =
          "Password must contain at least one uppercase letter.";
      } else if (!/[a-z]/.test(editingUser.password)) {
        newErrors.password =
          "Password must contain at least one lowercase letter.";
      } else if (!/\d/.test(editingUser.password)) {
        newErrors.password = "Password must contain at least one number.";
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0; // Return true if valid
  };

  const handleSaveEdit = async () => {
    if (!validateForm()) {
      return; // Stop if validation fails
    }

    const payload = {};

    Object.keys(editingUser).forEach((key) => {
      if (key !== "password" && editingUser[key] !== originalUser[key]) {
        payload[key] = editingUser[key];
      }
    });

    if (editingUser.password) {
      payload.password = editingUser.password;
    }

    if (Object.keys(payload).length === 0) {
      closeModal();
      return;
    }

    setLoading(true);
    const success = await updateUser(editingUser._id, payload);
    if (!success) {
      setLoading(false);
      return;
    }
    setUsers((prev) =>
      prev.map((u) =>
        u._id === editingUser._id ? { ...originalUser, ...payload } : u
      )
    );
    closeModal();
  };

  const confirmDelete = (user) => {
    setSelectedUser(user);
    setIsDeleteModalOpen(true);
  };

  const handleDelete = async (id) => {
    setLoading(true);
    const success = await deleteUser(id);
    if (!success) {
      setLoading(false);
      return;
    }
    setUsers((prev) => prev.filter((u) => u._id !== id));
    closeModal();
  };

  const closeModal = () => {
    setIsViewModalOpen(false);
    setIsEditModalOpen(false);
    setIsDeleteModalOpen(false);
    setSelectedUser(null);
    setEditingUser(null);
    setOriginalUser(null);
    setLoading(false);
    setErrors({});
    setShowPassword(false);
  };

  return (
    <div className="min-h-screen ">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-10">
          <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">
            User Management
          </h1>
          <div className="flex space-x-3">
            <button
              onClick={() => setViewMode("card")}
              className={`p-2 rounded-lg border shadow-sm transition-all ${
                viewMode === "card"
                  ? "bg-blue-600 text-white border-blue-600"
                  : "bg-white text-gray-600 hover:bg-gray-100"
              }`}
            >
              <LayoutGrid className="w-5 h-5" />
            </button>
            <button
              onClick={() => setViewMode("table")}
              className={`p-2 rounded-lg border shadow-sm transition-all ${
                viewMode === "table"
                  ? "bg-blue-600 text-white border-blue-600"
                  : "bg-white text-gray-600 hover:bg-gray-100"
              }`}
            >
              <TableIcon className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Search */}
        <div className="mb-6 max-w-md">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search users..."
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>
        <>
          {/* Card View */}
          {viewMode === "card" && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
              {filteredUsers.map((user) => (
                <div
                  key={user._id}
                  className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all border border-gray-100 overflow-hidden"
                >
                  <div className="p-6">
                    <div className="flex items-center space-x-4 mb-5">
                      <img
                        src={user.profilePic?.url}
                        alt={user.name}
                        className="w-16 h-16 rounded-full object-cover border-4 border-blue-100"
                      />
                      <div>
                        <h3 className="text-lg font-bold text-gray-900">
                          {user.name}
                        </h3>
                        <p className="text-sm text-blue-600 font-medium">
                          {user.designation}
                        </p>
                      </div>
                    </div>

                    <div className="space-y-2 text-sm text-gray-600 mb-6">
                      <div className="flex items-center gap-2">
                        <Mail className="w-4 h-4 text-blue-500" />
                        <span>{user.email}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Phone className="w-4 h-4 text-green-500" />
                        <span>{user.mobileNumber}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Home className="w-4 h-4 text-purple-500" />
                        <span>{user.houseNumber}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4 text-indigo-500" />
                        <span>{formatDate(user.createdAt)}</span>
                      </div>
                    </div>

                    <div className="flex space-x-2">
                      <button
                        onClick={() => handleView(user)}
                        className="flex-1 bg-blue-50 text-blue-600 px-3 py-2 rounded-lg hover:bg-blue-100 transition flex items-center justify-center gap-1"
                      >
                        <Eye className="w-4 h-4" /> View
                      </button>
                      <button
                        onClick={() => handleEdit(user)}
                        className="flex-1 bg-green-50 text-green-600 px-3 py-2 rounded-lg hover:bg-green-100 transition flex items-center justify-center gap-1"
                      >
                        <Edit className="w-4 h-4" /> Edit
                      </button>
                      <button
                        onClick={() => confirmDelete(user)}
                        className="bg-red-50 text-red-600 px-3 py-2 rounded-lg hover:bg-red-100 transition flex items-center justify-center"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Table View */}
          {viewMode === "table" && (
            <div className="overflow-x-auto bg-white shadow-lg rounded-2xl border border-gray-200">
              <table className="w-full text-sm text-left text-gray-700">
                <thead className="bg-blue-50 text-gray-800 uppercase text-xs font-semibold sticky top-0">
                  <tr>
                    <th className="px-6 py-3">Name</th>
                    <th className="px-6 py-3">Email</th>
                    <th className="px-6 py-3">Mobile</th>
                    <th className="px-6 py-3">House</th>
                    <th className="px-6 py-3">Designation</th>
                    <th className="px-6 py-3">Joined</th>
                    <th className="px-6 py-3 text-center">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredUsers.map((user, index) => (
                    <tr
                      key={user._id}
                      className={`border-t transition hover:bg-blue-50 ${
                        index % 2 === 0 ? "bg-white" : "bg-gray-50"
                      }`}
                    >
                      <td className="px-6 py-4 font-medium text-gray-900">
                        {user.name}
                      </td>
                      <td className="px-6 py-4">{user.email}</td>
                      <td className="px-6 py-4">{user.mobileNumber}</td>
                      <td className="px-6 py-4">{user.houseNumber}</td>
                      <td className="px-6 py-4">{user.designation}</td>
                      <td className="px-6 py-4">
                        {formatDate(user.createdAt)}
                      </td>
                      <td className="px-6 py-4 flex justify-center space-x-3">
                        <button
                          onClick={() => handleView(user)}
                          className="p-2 rounded-full bg-blue-100 text-blue-600 hover:bg-blue-200 hover:text-blue-800 transition"
                        >
                          <Eye className="w-5 h-5" />
                        </button>
                        <button
                          onClick={() => handleEdit(user)}
                          className="p-2 rounded-full bg-green-100 text-green-600 hover:bg-green-200 hover:text-green-800 transition"
                        >
                          <Edit className="w-5 h-5" />
                        </button>
                        <button
                          onClick={() => confirmDelete(user)}
                          className="p-2 rounded-full bg-red-100 text-red-600 hover:bg-red-200 hover:text-red-800 transition"
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {filteredUsers.length === 0 && !loading && (
            <div className="text-center py-12">
              <Users className="mx-auto h-16 w-16 text-gray-300 mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">
                No users found
              </h3>
              <p className="text-gray-500">Try adjusting your search.</p>
            </div>
          )}
          {hasMore && (
            <div className="mt-8 text-center">
              <button
                onClick={handleLoadMore}
                disabled={loading}
                className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 disabled:bg-blue-300 flex items-center justify-center mx-auto"
              >
                {loading ? (
                  <>
                    <Loader2 className="animate-spin w-5 h-5 mr-2" />
                    Loading...
                  </>
                ) : (
                  "Load More"
                )}
              </button>
            </div>
          )}
        </>
      </div>

      {/* Delete Modal */}
      {isDeleteModalOpen && selectedUser && (
        <div className="fixed inset-0 bg-black/50 bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl shadow-xl max-w-sm w-full p-6">
            <h2 className="text-lg font-bold text-gray-900 mb-4">
              Confirm Delete
            </h2>
            <p className="text-gray-600 mb-6">
              Are you sure you want to delete{" "}
              <span className="font-semibold">{selectedUser.name}</span>?
            </p>
            <div className="flex space-x-3">
              <button
                onClick={() => handleDelete(selectedUser._id)}
                disabled={loading}
                className="flex-1 bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 flex items-center justify-center"
              >
                {loading ? (
                  <Loader2 className="animate-spin w-4 h-4" />
                ) : (
                  "Delete"
                )}
              </button>
              <button
                onClick={closeModal}
                disabled={loading}
                className="flex-1 bg-gray-200 text-gray-800 px-4 py-2 rounded-lg hover:bg-gray-300"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Edit Modal */}
      {isEditModalOpen && editingUser && (
        <div className="fixed inset-0 bg-black/50 bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl shadow-2xl max-w-md w-full max-h-screen overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-gray-900">Edit User</h2>
                <button
                  onClick={closeModal}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              <div className="space-y-4">
                {[
                  "name",
                  "email",
                  "mobileNumber",
                  "houseNumber",
                  "designation",
                ].map((field) => (
                  <div key={field}>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      {field.charAt(0).toUpperCase() +
                        field.slice(1).replace(/([A-Z])/g, " $1")}
                    </label>
                    <input
                      type="text"
                      value={editingUser[field]}
                      onChange={(e) =>
                        setEditingUser({
                          ...editingUser,
                          [field]: e.target.value,
                        })
                      }
                      className={`w-full px-3 py-2 border rounded-lg focus:ring-2  ${
                        errors[field]
                          ? "border-red-500 focus:ring-red-500"
                          : "border-gray-300 focus:ring-blue-500"
                      }`}
                    />
                    {errors[field] && (
                      <p className="text-red-600 text-xs mt-1">
                        {errors[field]}
                      </p>
                    )}
                  </div>
                ))}
                {/* New Password Field */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    New Password
                  </label>
                  <div className="relative">
                    <input
                      type={showPassword ? "text" : "password"}
                      placeholder="Leave empty to keep current password"
                      autoComplete="new-password"
                      value={editingUser.password || ""}
                      onChange={(e) =>
                        setEditingUser({
                          ...editingUser,
                          password: e.target.value,
                        })
                      }
                      className={`w-full px-3 py-2 pr-10 border rounded-lg focus:ring-2 ${
                        errors.password
                          ? "border-red-500 focus:ring-red-500"
                          : "border-gray-300 focus:ring-blue-500"
                      }`}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute inset-y-0 right-0 flex items-center pr-3 text-gray-500"
                    >
                      {showPassword ? (
                        <EyeOff className="w-5 h-5" />
                      ) : (
                        <Eye className="w-5 h-5" />
                      )}
                    </button>
                  </div>
                  {errors.password && (
                    <p className="text-red-600 text-xs mt-1">
                      {errors.password}
                    </p>
                  )}
                </div>
              </div>

              <div className="flex space-x-3 mt-8">
                <button
                  onClick={handleSaveEdit}
                  disabled={loading}
                  className="flex-1 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 flex items-center justify-center"
                >
                  {loading ? (
                    <Loader2 className="animate-spin w-5 h-5" />
                  ) : (
                    <>
                      <Save className="w-4 h-4 mr-2" /> Save Changes
                    </>
                  )}
                </button>
                <button
                  onClick={closeModal}
                  disabled={loading}
                  className="flex-1 bg-gray-200 text-gray-800 px-4 py-2 rounded-lg hover:bg-gray-300"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* View Modal */}
      {isViewModalOpen && selectedUser && (
        <div className="fixed inset-0 bg-black/50 bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl shadow-2xl max-w-md w-full max-h-screen overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-gray-900">
                  User Details
                </h2>
                <button
                  onClick={closeModal}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              <div className="text-center mb-6">
                <img
                  src={selectedUser.profilePic.url}
                  alt={selectedUser.name}
                  className="w-24 h-24 rounded-full mx-auto mb-4"
                />
                <h3 className="text-xl font-semibold">{selectedUser.name}</h3>
                <p className="text-blue-600">{selectedUser.designation}</p>
              </div>

              <div className="space-y-4">
                <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                  <Mail className="w-5 h-5 text-blue-500" />
                  <div>
                    <p className="text-sm text-gray-500">Email</p>
                    <p className="font-medium">{selectedUser.email}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                  <Phone className="w-5 h-5 text-green-500" />
                  <div>
                    <p className="text-sm text-gray-500">Mobile Number</p>
                    <p className="font-medium">{selectedUser.mobileNumber}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                  <Home className="w-5 h-5 text-purple-500" />
                  <div>
                    <p className="text-sm text-gray-500">House Number</p>
                    <p className="font-medium">{selectedUser.houseNumber}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                  <Briefcase className="w-5 h-5 text-orange-500" />
                  <div>
                    <p className="text-sm text-gray-500">Designation</p>
                    <p className="font-medium">{selectedUser.designation}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                  <Calendar className="w-5 h-5 text-indigo-500" />
                  <div>
                    <p className="text-sm text-gray-500">Member Since</p>
                    <p className="font-medium">
                      {formatDate(selectedUser.createdAt)}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default UserManagement;
