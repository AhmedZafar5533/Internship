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
  Users,
  Plus,
  Trash2,
  DollarSign,
  Package,
} from "lucide-react";
import { toast } from "sonner";
import { useComplaintStore } from "../../../store/complaintStore";
import LoadingSpinner from "../../Componennts/LoadingSpinner";

const AdminComplaintManagement = () => {
  const [complaints, setComplaints] = useState([]);

  const [searchTerm, setSearchTerm] = useState("");
  const [typeFilter, setTypeFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [filteredComplaints, setFilteredComplaints] = useState(complaints);
  const [showViewModal, setShowViewModal] = useState(false);
  const [showResourceModal, setShowResourceModal] = useState(false);
  const [selectedComplaint, setSelectedComplaint] = useState(null);
  const [viewMode, setViewMode] = useState("card");
  const [loading, setLoading] = useState(false);
  const [statusUpdateLoading, setStatusUpdateLoading] = useState(null);

  // Resource modal state
  const [pendingComplaintId, setPendingComplaintId] = useState(null);
  const [pendingStatus, setPendingStatus] = useState("");
  const [resources, setResources] = useState([{ id: 1, name: "", cost: 0 }]);
  const [totalCost, setTotalCost] = useState(0);

  const [errors, setErrors] = useState([]);

  const {
    getComplaints,
    updateComplaintStatus,
    pendingComplaints: fetchedComplaints,
    loading: initialLoading,
  } = useComplaintStore();

  const complaintTypes = ["general", "special"];
  // MODIFICATION: Removed "resolved" from the statuses array for the filter dropdown
  const statuses = ["pending", "in-progress", "reject"];

  useEffect(() => {
    setLoading(true);
    const getting = async () => {
      await getComplaints("other");
    };

    getting();
    setLoading(false);
  }, []);

  useEffect(() => {
    setComplaints(fetchedComplaints);
  }, [fetchedComplaints]);

  if (loading) <LoadingSpinner></LoadingSpinner>;

  useEffect(() => {
    if (!fetchedComplaints.length) return;
    console.log("running", fetchedComplaints[0].userId);
    const filtered = fetchedComplaints.filter((complaint) => {
      // MODIFICATION: Always exclude complaints that are marked as "resolved"
      if (complaint.status === "resolved") {
        return false;
      }

      const matchesSearch =
        complaint?.userId.name
          .toLowerCase()
          .includes(searchTerm.toLowerCase()) ||
        complaint?.userId.email
          .toLowerCase()
          .includes(searchTerm.toLowerCase()) ||
        complaint?.userId.houseNumber
          .toLowerCase()
          .includes(searchTerm.toLowerCase()) ||
        complaint?.userId.mobileNumber
          .toLowerCase()
          .includes(searchTerm.toLowerCase()) ||
        complaint?.message.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (complaint?.reason &&
          complaint?.reason.toLowerCase().includes(searchTerm.toLowerCase()));

      const matchesType = !typeFilter || complaint.complaintType === typeFilter;
      const matchesStatus = !statusFilter || complaint.status === statusFilter;

      return matchesSearch && matchesType && matchesStatus;
    });
    setFilteredComplaints(filtered);
  }, [searchTerm, typeFilter, statusFilter, complaints, fetchedComplaints]);

  useEffect(() => {
    const total = resources.reduce(
      (sum, resource) => sum + (parseFloat(resource.cost) || 0),
      0
    );
    setTotalCost(total);
  }, [resources]);

  const handleView = (complaint) => {
    setSelectedComplaint(complaint);
    setShowViewModal(true);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat("en-PK", {
      style: "currency",
      currency: "PKR",
      minimumFractionDigits: 0,
    }).format(amount);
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

  const validateResources = () => {
    const newErrors = [];
    resources.forEach((resource, index) => {
      const resourceErrors = {};
      if (!resource.name.trim()) {
        resourceErrors.name = "Resource name cannot be empty.";
      }
      if (resource.cost <= 0) {
        resourceErrors.cost = "Cost must be greater than zero.";
      }
      if (Object.keys(resourceErrors).length > 0) {
        newErrors[index] = resourceErrors;
        toast.error(resourceErrors.name || resourceErrors.cost);
      }
    });
    setErrors(newErrors);
    return newErrors.length === 0;
  };

  const updateStatus = async (complaintId, newStatus) => {
    if (newStatus === "resolved") {
      const complaint = complaints.find((c) => c._id === complaintId);

      setPendingComplaintId(complaintId);
      setPendingStatus(newStatus);

      setResources(
        complaint?.resources && complaint.resources.length > 0
          ? complaint.resources
          : [{ id: 1, name: "", cost: 0 }]
      );

      setShowResourceModal(true);
      return;
    }

    setStatusUpdateLoading(complaintId);

    const success = await updateComplaintStatus(complaintId, newStatus);

    if (success) {
      setComplaints(
        complaints.map((complaint) =>
          complaint._id === complaintId
            ? { ...complaint, status: newStatus }
            : complaint
        )
      );

      if (selectedComplaint && selectedComplaint._id === complaintId) {
        setSelectedComplaint({ ...selectedComplaint, status: newStatus });
      }
    }

    setStatusUpdateLoading(null);
  };

  const addResource = () => {
    const newId = Math.max(...resources.map((r) => r.id), 0) + 1;
    setResources([...resources, { id: newId, name: "", cost: 0 }]);
  };

  const removeResource = (id) => {
    if (resources.length > 1) {
      setResources(resources.filter((resource) => resource.id !== id));
    }
  };

  const updateResource = (id, field, value) => {
    setResources(
      resources.map((resource) =>
        resource.id === id
          ? {
              ...resource,
              [field]: field === "cost" ? parseFloat(value) || 0 : value,
            }
          : resource
      )
    );
  };

  const handleResourceSubmit = async () => {
    if (!validateResources()) {
      return;
    }

    const validResources = resources.filter((r) => r.name.trim() !== "");

    // Recalculate total cost to avoid stale values
    const recalculatedTotalCost = validResources.reduce(
      (sum, r) => sum + (Number(r.cost) || 0),
      0
    );

    if (!pendingComplaintId || !pendingStatus) {
      console.error("Missing complaint ID or status for resource submission.");
      return;
    }

    setStatusUpdateLoading(pendingComplaintId);

    const success = await updateComplaintStatus(
      pendingComplaintId,
      pendingStatus,
      validResources
    );

    if (!success) {
      setStatusUpdateLoading(null);
      return;
    }

    setComplaints(
      complaints.map((complaint) =>
        complaint._id === pendingComplaintId
          ? {
              ...complaint,
              status: pendingStatus,
              resources: validResources,
              totalCost: recalculatedTotalCost,
            }
          : complaint
      )
    );

    if (selectedComplaint && selectedComplaint._id === pendingComplaintId) {
      setSelectedComplaint({
        ...selectedComplaint,
        status: pendingStatus,
        resources: validResources,
        totalCost: recalculatedTotalCost,
      });
    }
    setShowViewModal(false);
    setStatusUpdateLoading(null);
    setShowResourceModal(false);
    setPendingComplaintId(null);
    setPendingStatus("");
    setResources([{ id: 1, name: "", cost: 0 }]);
    setErrors([]);
  };

  const closeModal = () => {
    setShowViewModal(false);
    setSelectedComplaint(null);
    setLoading(false);
  };

  const closeResourceModal = () => {
    setShowResourceModal(false);
    setPendingComplaintId(null);
    setPendingStatus("");
    setResources([{ id: 1, name: "", cost: 0 }]);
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

        {initialLoading && <LoadingSpinner />}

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
                className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all border border-gray-100 overflow-hidden flex flex-col h-full"
              >
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="space-y-2 text-sm text-gray-600 mb-4">
                      <div className="flex items-center gap-2">
                        <User className="w-4 h-4 text-red-500" />
                        <span>{complaint.userId.name}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Mail className="w-4 h-4 text-blue-500" />
                        <span>{complaint.userId.email}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Phone className="w-4 h-4 text-green-500" />
                        <span>{complaint.userId.mobileNumber}</span>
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
                      {complaint.totalCost > 0 && (
                        <div className="flex items-center gap-2">
                          <DollarSign className="w-4 h-4 text-green-500" />
                          <span className="font-medium text-green-700">
                            {formatCurrency(complaint.totalCost)}
                          </span>
                        </div>
                      )}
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
                  </div>

                  <div className="flex space-x-2 mt-4">
                    <button
                      onClick={() => handleView(complaint)}
                      className="flex-1 bg-blue-50 text-blue-600 px-3 py-2 rounded-lg hover:bg-blue-100 transition flex items-center justify-center gap-1"
                    >
                      <Eye className="w-4 h-4" /> View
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
                      <div className="text-sm text-gray-900 max-w-32 truncate">
                        {complaint.userId.name || "N/A"}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm text-gray-900">
                        {complaint.userId.email}
                      </div>
                      <div className="text-sm text-gray-500">
                        {complaint.userId.mobileNumber}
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
                    src={selectedComplaint.userId.profilePic.url}
                    alt={selectedComplaint.userId.name}
                    className="h-16 w-16 rounded-full object-cover border-4 border-white shadow-md"
                  />
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 flex-1">
                    <div className="flex items-center space-x-3 p-3 bg-white rounded-lg">
                      <User className="w-5 h-5 text-blue-500" />
                      <div>
                        <p className="text-sm text-gray-500">Name</p>
                        <p className="font-medium">
                          {selectedComplaint.userId.name}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3 p-3 bg-white rounded-lg">
                      <Mail className="w-5 h-5 text-green-500" />
                      <div>
                        <p className="text-sm text-gray-500">Email</p>
                        <p className="font-medium">
                          {selectedComplaint.userId.email}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3 p-3 bg-white rounded-lg">
                      <Phone className="w-5 h-5 text-purple-500" />
                      <div>
                        <p className="text-sm text-gray-500">Mobile</p>
                        <p className="font-medium">
                          {selectedComplaint.userId.mobileNumber}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3 p-3 bg-white rounded-lg">
                      <Home className="w-5 h-5 text-orange-500" />
                      <div>
                        <p className="text-sm text-gray-500">House</p>
                        <p className="font-medium">
                          {selectedComplaint.userId.houseNumber}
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
                      <div className="flex items-center space-x-2">
                        {statusUpdateLoading === selectedComplaint._id ? (
                          <div className="flex items-center space-x-2">
                            <Loader2 className="w-4 h-4 animate-spin text-blue-600" />
                            <span className="text-sm text-gray-600">
                              Updating...
                            </span>
                          </div>
                        ) : (
                          <select
                            value={selectedComplaint.status}
                            onChange={(e) =>
                              updateStatus(
                                selectedComplaint._id,
                                e.target.value
                              )
                            }
                            className={`px-2 py-1 text-xs font-semibold rounded-full border-0 ${getStatusColor(
                              selectedComplaint.status
                            )} focus:ring-2 focus:ring-blue-500`}
                          >
                            {statuses.map((status) => (
                              <option key={status} value={status}>
                                {status.charAt(0).toUpperCase() +
                                  status.slice(1).replace("-", " ")}
                              </option>
                            ))}
                          </select>
                        )}
                      </div>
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

                {(selectedComplaint.resources &&
                  selectedComplaint.resources.length > 0) ||
                  (selectedComplaint.totalCost > 0 && (
                    <div className="bg-green-50 rounded-lg p-4">
                      <h5 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                        <Package className="h-5 w-5 mr-2 text-green-600" />
                        Resources & Cost
                      </h5>

                      {selectedComplaint.resources &&
                        selectedComplaint.resources.length > 0 && (
                          <div className="space-y-2 mb-4">
                            {selectedComplaint.resources.map(
                              (resource, index) => (
                                <div
                                  key={resource.id}
                                  className="flex justify-between items-center bg-white p-3 rounded-lg"
                                >
                                  <span className="font-medium text-gray-900">
                                    {resource.name}
                                  </span>
                                  <span className="text-green-700 font-semibold">
                                    {formatCurrency(resource.cost)}
                                  </span>
                                </div>
                              )
                            )}
                          </div>
                        )}

                      <div className="flex items-center justify-between p-3 bg-green-100 rounded-lg border-2 border-green-200">
                        <span className="text-lg font-bold text-green-800 flex items-center">
                          <DollarSign className="w-5 h-5 mr-1" />
                          Total Cost:
                        </span>
                        <span className="text-xl font-bold text-green-800">
                          {formatCurrency(selectedComplaint.totalCost)}
                        </span>
                      </div>
                    </div>
                  ))}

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
                <button
                  onClick={() => {
                    if (selectedComplaint.status !== "resolved") {
                      updateStatus(selectedComplaint._id, "resolved");
                    }
                  }}
                  disabled={
                    statusUpdateLoading === selectedComplaint._id ||
                    selectedComplaint.status === "resolved"
                  }
                  className="flex-1 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 disabled:bg-green-300 flex items-center justify-center"
                >
                  {statusUpdateLoading === selectedComplaint._id ? (
                    <>
                      <Loader2 className="animate-spin w-4 h-4 mr-2" />
                      Updating...
                    </>
                  ) : selectedComplaint.status === "resolved" ? (
                    "Already Resolved"
                  ) : (
                    "Mark as Resolved"
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Resource Modal */}
      {showResourceModal && (
        <div className="fixed inset-0 bg-black/50 bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full max-h-full overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-gray-900 flex items-center">
                  <Package className="w-6 h-6 mr-2 text-blue-600" />
                  Add Resources & Cost
                </h2>
                <button
                  onClick={closeResourceModal}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              <div className="mb-6">
                <p className="text-sm text-gray-600">
                  Please enter the resources used and their costs for this
                  complaint before marking it as resolved.
                </p>
              </div>

              <div className="space-y-4 mb-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-gray-900">
                    Resources
                  </h3>
                  <button
                    onClick={addResource}
                    className="bg-blue-600 text-white px-3 py-1 rounded-lg hover:bg-blue-700 flex items-center gap-1 text-sm"
                  >
                    <Plus className="w-4 h-4" />
                    Add Resource
                  </button>
                </div>

                {resources.map((resource, index) => (
                  <div
                    key={resource.id}
                    className="flex gap-3 items-center p-4 bg-gray-50 rounded-lg"
                  >
                    <div className="flex-1">
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Resource Name
                      </label>
                      <input
                        type="text"
                        value={resource.name}
                        onChange={(e) =>
                          updateResource(resource.id, "name", e.target.value)
                        }
                        placeholder="e.g., Cement, Labor, Equipment"
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      />
                    </div>
                    <div className="w-32">
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Cost (PKR)
                      </label>
                      <input
                        type="number"
                        value={resource.cost}
                        onChange={(e) =>
                          updateResource(resource.id, "cost", e.target.value)
                        }
                        min="0"
                        step="0.01"
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      />
                    </div>
                    {resources.length > 1 && (
                      <button
                        onClick={() => removeResource(resource.id)}
                        className="p-2 text-red-600 hover:text-red-800 hover:bg-red-50 rounded-lg"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                ))}
              </div>

              {/* Total Cost Display */}
              <div className="bg-blue-50 rounded-lg p-4 mb-6">
                <div className="flex items-center justify-between">
                  <span className="text-lg font-bold text-blue-800 flex items-center">
                    <DollarSign className="w-5 h-5 mr-1" />
                    Total Estimated Cost:
                  </span>
                  <span className="text-2xl font-bold text-blue-800">
                    {formatCurrency(totalCost)}
                  </span>
                </div>
              </div>

              <div className="flex space-x-3">
                <button
                  onClick={closeResourceModal}
                  className="flex-1 bg-gray-200 text-gray-800 px-4 py-2 rounded-lg hover:bg-gray-300"
                >
                  Cancel
                </button>
                <button
                  onClick={handleResourceSubmit}
                  disabled={statusUpdateLoading === pendingComplaintId}
                  className="flex-1 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 disabled:bg-blue-300 flex items-center justify-center"
                >
                  {statusUpdateLoading === pendingComplaintId ? (
                    <>
                      <Loader2 className="animate-spin w-4 h-4 mr-2" />
                      Updating...
                    </>
                  ) : (
                    "Save & Update Status"
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminComplaintManagement;
