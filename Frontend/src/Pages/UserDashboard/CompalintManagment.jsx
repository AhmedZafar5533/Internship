import React, { useState, useEffect } from "react";
import {
  Search,
  Eye,
  Filter,
  ChevronDown,
  X,
  MessageSquare,
  User,
  AlertCircle,
  Calendar,
  Phone,
  Mail,
  Home,
  FileText,
  Clock,
  LayoutGrid,
  Table as TableIcon,
  Loader2,
  Edit,
  Trash2,
} from "lucide-react";
import { useComplaintStore } from "../../../store/complaintStore";

const UserComplaintManagement = () => {
  const [complaints, setComplaints] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [typeFilter, setTypeFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [filteredComplaints, setFilteredComplaints] = useState([]);
  const [showViewModal, setShowViewModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedComplaint, setSelectedComplaint] = useState(null);
  const [complaintToDelete, setComplaintToDelete] = useState(null);
  const [editedComplaint, setEditedComplaint] = useState(null);
  const [viewMode, setViewMode] = useState("card");
  const [loading, setLoading] = useState(false);

  const complaintTypes = ["general", "special"];
  const statuses = ["pending", "in-progress", "resolved"];
  const {
    getUserComplaints,
    complaints: fetchedComplaints,
    updateComplaint,
    deleteComplaint,
  } = useComplaintStore();

  useEffect(() => {
    getUserComplaints();
  }, [getUserComplaints]);

  useEffect(() => {
    if (fetchedComplaints) {
      setComplaints(fetchedComplaints);
      setFilteredComplaints(fetchedComplaints);
    }
  }, [fetchedComplaints]);

  useEffect(() => {
    if (!complaints) {
      setFilteredComplaints([]);
      return;
    }
    const filtered = complaints.filter((complaint) => {
      // Safety check for complaint object and its nested properties
      if (!complaint || !complaint.userId) {
        return false;
      }

      const lowercasedSearchTerm = searchTerm.toLowerCase();

      const matchesSearch =
        (complaint.userId.name?.toLowerCase() || "").includes(
          lowercasedSearchTerm
        ) ||
        (complaint.userId.email?.toLowerCase() || "").includes(
          lowercasedSearchTerm
        ) ||
        (complaint.userId.houseNumber?.toLowerCase() || "").includes(
          lowercasedSearchTerm
        ) ||
        (complaint.userId.mobileNumber?.toLowerCase() || "").includes(
          lowercasedSearchTerm
        ) ||
        (complaint.message?.toLowerCase() || "").includes(
          lowercasedSearchTerm
        ) ||
        (complaint.reason?.toLowerCase() || "").includes(lowercasedSearchTerm);

      const matchesType = !typeFilter || complaint.complaintType === typeFilter;
      const matchesStatus = !statusFilter || complaint.status === statusFilter;

      return matchesSearch && matchesType && matchesStatus;
    });
    setFilteredComplaints(filtered);
  }, [searchTerm, typeFilter, statusFilter, complaints]);

  const handleView = (complaint) => {
    setSelectedComplaint(complaint);
    setShowViewModal(true);
  };

  const handleEdit = (complaint) => {
    setEditedComplaint({ ...complaint });
    setShowEditModal(true);
  };

  const handleDelete = (complaint) => {
    setComplaintToDelete(complaint);
    setShowDeleteModal(true);
  };

  const confirmDelete = async () => {
    if (!complaintToDelete) return;
    await deleteComplaint(complaintToDelete._id);
    setShowDeleteModal(false);
    setComplaintToDelete(null);
  };

  const handleUpdate = async () => {
    if (!editedComplaint) return;
    await updateComplaint(editedComplaint._id, {
      reason: editedComplaint.reason,
      message: editedComplaint.message,
    });
    setShowEditModal(false);
    setEditedComplaint(null);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "pending":
        return "bg-yellow-100 text-yellow-800";
      case "in-progress":
        return "bg-blue-100 text-blue-800";
      case "resolved":
        return "bg-green-100 text-green-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getTypeColor = (type) => {
    switch (type) {
      case "general":
        return "bg-purple-100 text-purple-800";
      case "special":
        return "bg-orange-100 text-orange-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const closeModal = () => {
    setShowViewModal(false);
    setShowEditModal(false);
    setShowDeleteModal(false);
    setSelectedComplaint(null);
    setEditedComplaint(null);
    setComplaintToDelete(null);
    setLoading(false);
  };

  return (
    <div className="min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-10">
          <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">
            Complaint Management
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

        {/* Search and Filters */}
        <div className="mb-6 flex flex-col lg:flex-row gap-4">
          <div className="relative max-w-md flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search complaints..."
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="flex gap-3">
            <div className="relative">
              <Filter className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
              <select
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value)}
                className="pl-10 pr-8 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none bg-white min-w-40"
              >
                <option value="">All Types</option>
                {complaintTypes.map((type) => (
                  <option key={type} value={type}>
                    {type.charAt(0).toUpperCase() + type.slice(1)}
                  </option>
                ))}
              </select>
              <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5 pointer-events-none" />
            </div>

            <div className="relative">
              <Filter className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="pl-10 pr-8 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none bg-white min-w-40"
              >
                <option value="">All Status</option>
                {statuses.map((status) => (
                  <option key={status} value={status}>
                    {status.charAt(0).toUpperCase() +
                      status.slice(1).replace("-", " ")}
                  </option>
                ))}
              </select>
              <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5 pointer-events-none" />
            </div>
          </div>
        </div>

        {/* Card View */}
        {viewMode === "card" && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {filteredComplaints.map((complaint) => (
              <div
                key={complaint._id}
                className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all border border-gray-100 flex flex-col h-full overflow-hidden"
              >
                <div className="p-6 flex-1 flex flex-col">
                  {/* Complaint Info */}
                  <div className="space-y-2 text-sm text-gray-600 mb-4">
                    <div className="flex items-center gap-2">
                      <Mail className="w-4 h-4 text-blue-500" />
                      <span>{complaint.userId?.email || "N/A"}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Phone className="w-4 h-4 text-green-500" />
                      <span>{complaint.userId?.mobileNumber || "N/A"}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <AlertCircle className="w-4 h-4 text-purple-500" />
                      <span
                        className={`px-2 py-1 text-xs font-semibold rounded-full ${getTypeColor(
                          complaint.complaintType
                        )}`}
                      >
                        {complaint.complaintType.charAt(0).toUpperCase() +
                          complaint.complaintType.slice(1)}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-orange-500" />
                      <span
                        className={`px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(
                          complaint.status
                        )}`}
                      >
                        {complaint.status.charAt(0).toUpperCase() +
                          complaint.status.slice(1).replace("-", " ")}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-indigo-500" />
                      <span>{formatDate(complaint.createdAt)}</span>
                    </div>
                  </div>

                  {complaint.reason && (
                    <div className="mb-4">
                      <span className="text-xs font-medium text-gray-500">
                        REASON:
                      </span>
                      <p className="text-sm font-medium text-gray-900">
                        {complaint.reason}
                      </p>
                    </div>
                  )}

                  {/* Buttons */}
                  <div className="flex space-x-2 mt-auto justify-center items-center flex-wrap gap-2">
                    <button
                      onClick={() => handleView(complaint)}
                      className="flex-1 bg-blue-50 text-blue-600 px-3 py-2 rounded-lg hover:bg-blue-100 transition flex items-center justify-center gap-1"
                    >
                      <Eye className="w-4 h-4" /> View
                    </button>

                    {complaint.status === "pending" && (
                      <>
                        <button
                          onClick={() => handleEdit(complaint)}
                          className="flex-1 bg-yellow-50 text-yellow-600 px-3 py-2 rounded-lg hover:bg-yellow-100 transition flex items-center justify-center gap-1"
                        >
                          <Edit className="w-4 h-4" /> Edit
                        </button>
                        <button
                          onClick={() => handleDelete(complaint)}
                          className="flex-1 bg-red-50 text-red-600 px-3 py-2 rounded-lg hover:bg-red-100 transition flex items-center justify-center gap-1"
                        >
                          <Trash2 className="w-4 h-4" /> Delete
                        </button>
                      </>
                    )}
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
                  <th className="px-6 py-3">User</th>
                  <th className="px-6 py-3">Contact</th>
                  <th className="px-6 py-3">Type</th>
                  <th className="px-6 py-3">Reason</th>
                  <th className="px-6 py-3">Status</th>
                  <th className="px-6 py-3">Submitted</th>
                  <th className="px-6 py-3 text-center">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredComplaints.map((complaint, index) => (
                  <tr
                    key={complaint._id}
                    className={`border-t transition hover:bg-blue-50 ${
                      index % 2 === 0 ? "bg-white" : "bg-gray-50"
                    }`}
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-center space-x-3">
                        <img
                          src={complaint.userId?.profilePic.url}
                          alt={complaint.userId?.name || "User"}
                          className="w-10 h-10 rounded-full object-cover"
                        />
                        <div>
                          <div className="font-medium text-gray-900">
                            {complaint.userId?.name || "N/A"}
                          </div>
                          <div className="text-sm text-gray-500">
                            {complaint.userId?.houseNumber || "N/A"}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm text-gray-900">
                        {complaint.userId?.email || "N/A"}
                      </div>
                      <div className="text-sm text-gray-500">
                        {complaint.userId?.mobileNumber || "N/A"}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getTypeColor(
                          complaint.complaintType
                        )}`}
                      >
                        {complaint.complaintType.charAt(0).toUpperCase() +
                          complaint.complaintType.slice(1)}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm text-gray-900 max-w-32 truncate">
                        {complaint.reason || "N/A"}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(
                          complaint.status
                        )}`}
                      >
                        {complaint.status.charAt(0).toUpperCase() +
                          complaint.status.slice(1).replace("-", " ")}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      {formatDate(complaint.createdAt)}
                    </td>
                    <td className="px-6 py-4 flex justify-center space-x-3">
                      <button
                        onClick={() => handleView(complaint)}
                        className="p-2 rounded-full bg-blue-100 text-blue-600 hover:bg-blue-200 hover:text-blue-800 transition"
                      >
                        <Eye className="w-5 h-5" />
                      </button>
                      {complaint.status === "pending" && (
                        <>
                          <button
                            onClick={() => handleEdit(complaint)}
                            className="p-2 rounded-full bg-yellow-100 text-yellow-600 hover:bg-yellow-200 hover:text-yellow-800 transition"
                          >
                            <Edit className="w-5 h-5" />
                          </button>
                          <button
                            onClick={() => handleDelete(complaint)}
                            className="p-2 rounded-full bg-red-100 text-red-600 hover:bg-red-200 hover:text-red-800 transition"
                          >
                            <Trash2 className="w-5 h-5" />
                          </button>
                        </>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {filteredComplaints.length === 0 && !loading && (
          <div className="text-center py-12">
            <MessageSquare className="mx-auto h-16 w-16 text-gray-300 mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              No complaints found
            </h3>
            <p className="text-gray-500">
              Try adjusting your search or filters.
            </p>
          </div>
        )}
      </div>

      {/* View Modal */}
      {showViewModal && selectedComplaint && (
        <div className="fixed inset-0 bg-black/50 bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full max-h-full overflow-y-auto ">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-gray-900">
                  Complaint Details
                </h2>
                <button
                  onClick={closeModal}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              {/* User Information */}
              <div className="bg-gray-50 rounded-lg p-4 mb-6">
                <h4 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                  <User className="h-5 w-5 mr-2" />
                  User Information
                </h4>
                <div className="flex items-start space-x-4">
                  <img
                    src={selectedComplaint.userId?.profilePic.url}
                    alt={selectedComplaint.userId?.name || "User"}
                    className="h-16 w-16 rounded-full object-cover border-4 border-white shadow-md"
                  />
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 flex-1">
                    <div className="flex items-center space-x-3 p-3 bg-white rounded-lg">
                      <User className="w-5 h-5 text-blue-500" />
                      <div>
                        <p className="text-sm text-gray-500">Name</p>
                        <p className="font-medium">
                          {selectedComplaint.userId?.name || "N/A"}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3 p-3 bg-white rounded-lg">
                      <Mail className="w-5 h-5 text-green-500" />
                      <div>
                        <p className="text-sm text-gray-500">Email</p>
                        <p className="font-medium">
                          {selectedComplaint.userId?.email || "N/A"}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3 p-3 bg-white rounded-lg">
                      <Phone className="w-5 h-5 text-purple-500" />
                      <div>
                        <p className="text-sm text-gray-500">Mobile</p>
                        <p className="font-medium">
                          {selectedComplaint.userId?.mobileNumber || "N/A"}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3 p-3 bg-white rounded-lg">
                      <Home className="w-5 h-5 text-orange-500" />
                      <div>
                        <p className="text-sm text-gray-500">House</p>
                        <p className="font-medium">
                          {selectedComplaint.userId?.houseNumber || "N/A"}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Complaint Information */}
              <div className="space-y-4">
                <h4 className="text-lg font-semibold text-gray-900 flex items-center">
                  <FileText className="h-5 w-5 mr-2" />
                  Complaint Information
                </h4>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                    <AlertCircle className="w-5 h-5 text-blue-500" />
                    <div>
                      <p className="text-sm text-gray-500">Type</p>
                      <span
                        className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getTypeColor(
                          selectedComplaint.complaintType
                        )}`}
                      >
                        {selectedComplaint.complaintType
                          .charAt(0)
                          .toUpperCase() +
                          selectedComplaint.complaintType.slice(1)}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                    <Clock className="w-5 h-5 text-green-500" />
                    <div>
                      <p className="text-sm text-gray-500 mb-1">Status</p>
                      <span
                        className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(
                          selectedComplaint.status
                        )}`}
                      >
                        {selectedComplaint.status.charAt(0).toUpperCase() +
                          selectedComplaint.status.slice(1).replace("-", " ")}
                      </span>
                    </div>
                  </div>
                </div>

                {selectedComplaint.reason && (
                  <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                    <FileText className="w-5 h-5 text-purple-500" />
                    <div>
                      <p className="text-sm text-gray-500">Reason</p>
                      <p className="font-medium">{selectedComplaint.reason}</p>
                    </div>
                  </div>
                )}

                <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                  <Calendar className="w-5 h-5 text-indigo-500" />
                  <div>
                    <p className="text-sm text-gray-500">Submitted</p>
                    <p className="font-medium">
                      {formatDate(selectedComplaint.createdAt)}
                    </p>
                  </div>
                </div>

                <div className="p-3 bg-gray-50 rounded-lg">
                  <p className="text-sm text-gray-500 mb-2">Message</p>
                  <div className="bg-white rounded-lg p-4 border-l-4 border-blue-500">
                    <p className="text-gray-900 leading-relaxed whitespace-pre-wrap">
                      {selectedComplaint.message}
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex space-x-3 mt-8">
                <button
                  onClick={closeModal}
                  disabled={loading}
                  className="flex-1 bg-gray-200 text-gray-800 px-4 py-2 rounded-lg hover:bg-gray-300"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Edit Modal */}
      {showEditModal && editedComplaint && (
        <div className="fixed inset-0 bg-black/50 bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full max-h-full overflow-y-auto ">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-gray-900">
                  Edit Complaint
                </h2>
                <button
                  onClick={closeModal}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
              <div className="space-y-4">
                <div>
                  <label
                    htmlFor="edit-reason"
                    className="block text-sm font-medium text-gray-700"
                  >
                    Reason
                  </label>
                  <input
                    type="text"
                    id="edit-reason"
                    value={editedComplaint.reason}
                    onChange={(e) =>
                      setEditedComplaint({
                        ...editedComplaint,
                        reason: e.target.value,
                      })
                    }
                    className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                  />
                </div>
                <div>
                  <label
                    htmlFor="edit-message"
                    className="block text-sm font-medium text-gray-700"
                  >
                    Message
                  </label>
                  <textarea
                    id="edit-message"
                    rows="4"
                    value={editedComplaint.message}
                    onChange={(e) =>
                      setEditedComplaint({
                        ...editedComplaint,
                        message: e.target.value,
                      })
                    }
                    className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                  ></textarea>
                </div>
              </div>
              <div className="flex space-x-3 mt-8">
                <button
                  onClick={closeModal}
                  className="flex-1 bg-gray-200 text-gray-800 px-4 py-2 rounded-lg hover:bg-gray-300"
                >
                  Cancel
                </button>
                <button
                  onClick={handleUpdate}
                  className="flex-1 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
                >
                  Save Changes
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {showDeleteModal && complaintToDelete && (
        <div className="fixed inset-0 bg-black/50 bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl shadow-2xl max-w-md w-full">
            <div className="p-6">
              <div className="text-center">
                <AlertCircle className="h-12 w-12 text-red-500 mx-auto" />
                <h3 className="mt-2 text-lg font-medium text-gray-900">
                  Delete Complaint
                </h3>
                <div className="mt-2 px-7 py-3">
                  <p className="text-sm text-gray-500">
                    Are you sure you want to delete this complaint? This action
                    cannot be undone.
                  </p>
                </div>
              </div>
              <div className="flex space-x-3 mt-8">
                <button
                  onClick={closeModal}
                  className="flex-1 bg-gray-200 text-gray-800 px-4 py-2 rounded-lg hover:bg-gray-300"
                >
                  Cancel
                </button>
                <button
                  onClick={confirmDelete}
                  className="flex-1 bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700"
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default UserComplaintManagement;
