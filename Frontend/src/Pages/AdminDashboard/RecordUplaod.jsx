import React, { useState, useRef, useEffect } from "react";
import {
  Upload,
  Download,
  User,
  FileText,
  AlertCircle,
  CheckCircle,
  X,
  Eye,
  EyeOff,
} from "lucide-react";

const RecordUpload = () => {
  const [activeTab, setActiveTab] = useState("form");
  const [isUploading, setIsUploading] = useState(false);
  const [uploadResult, setUploadResult] = useState(null);
  const [error, setError] = useState(null);
  const fileInputRef = useRef(null);
  const topRef = useRef(null); // Ref for scrolling to the top
  const messagesRef = useRef(null); // Ref for scrolling to messages

  // Form state
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    houseNumber: "",
    mobileNumber: "",
    designation: "",
  });

  const [formErrors, setFormErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);

  // Effect to handle smooth scrolling
  useEffect(() => {
    if (error || uploadResult) {
      // If there's a specific success/error banner, scroll to it.
      messagesRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
    } else if (Object.keys(formErrors).length > 0) {
      // If there are only form validation errors, scroll to the top of the component.
      topRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [error, uploadResult, formErrors]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    // Clear the specific error when the user starts typing
    if (formErrors[name]) {
      setFormErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
  };

  const validateForm = () => {
    const errors = {};
    // Required fields check
    for (const field of [
      "name",
      "email",
      "password",
      "houseNumber",
      "mobileNumber",
      "designation",
    ]) {
      if (!formData[field].trim()) {
        const fieldName = field
          .replace(/([A-Z])/g, " $1")
          .replace(/^./, (str) => str.toUpperCase());
        errors[field] = `${fieldName} is required`;
      }
    }

    // Email validation
    if (formData.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errors.email = "Please enter a valid email address";
    }

    // Mobile number validation
    if (
      formData.mobileNumber &&
      !/^\d{11}$/.test(formData.mobileNumber.replace(/\s/g, ""))
    ) {
      errors.mobileNumber = "Mobile number must be exactly 11 digits";
    }

    // Password validation
    if (formData.password) {
      if (formData.password.length < 8) {
        errors.password = "Password must be at least 8 characters long.";
      } else if (!/[A-Z]/.test(formData.password)) {
        errors.password =
          "Password must contain at least one uppercase letter.";
      } else if (!/[a-z]/.test(formData.password)) {
        errors.password =
          "Password must contain at least one lowercase letter.";
      } else if (!/\d/.test(formData.password)) {
        errors.password = "Password must contain at least one number.";
      }
    }

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleFormSubmit = async () => {
    if (!validateForm()) return;

    setIsUploading(true);
    setError(null);
    setUploadResult(null);

    try {
      const response = await fetch("http://localhost:3000/api/upload/record", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(
          data.message || data.error || "Failed to create user record."
        );
      }

      setUploadResult({
        success: true,
        message: "User record created successfully",
        type: "form",
      });

      // Reset form
      setFormData({
        name: "",
        email: "",
        password: "",
        houseNumber: "",
        mobileNumber: "",
        designation: "",
      });
      setFormErrors({});
    } catch (err) {
      setError({ message: err.message || "An unexpected error occurred." });
    } finally {
      setIsUploading(false);
    }
  };

  const downloadSampleCSV = () => {
    const sampleData = [
      [
        "name",
        "email",
        "password",
        "houseNumber",
        "mobileNumber",
        "designation",
      ],
      [
        "John Doe",
        "john.doe@example.com",
        "SecurePass123",
        "H-123",
        "12345678901",
        "Manager",
      ],
    ];

    const csvContent = sampleData.map((row) => row.join(",")).join("\n");
    const blob = new Blob([csvContent], { type: "text/csv" });
    const url = window.URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.download = "user_records_sample.csv";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.URL.revokeObjectURL(url);
  };

  const handleFileUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (!file.name.toLowerCase().endsWith(".csv")) {
      setError({ message: "Please upload a CSV file only" });
      return;
    }

    setIsUploading(true);
    setError(null);
    setUploadResult(null);

    const uploadFormData = new FormData();
    uploadFormData.append("file", file);

    try {
      const response = await fetch("http://localhost:3000/api/upload/csv", {
        method: "POST",
        body: uploadFormData,
      });

      const data = await response.json();

      if (response.ok) {
        setUploadResult({
          success: true,
          message:
            data.message ||
            `CSV uploaded successfully. ${data.count} records processed.`,
          count: data.count,
          type: "csv",
        });
      } else {
        setError({
          message: data.error || "Failed to process CSV file.",
          row: data.row,
          record: data.record,
          details: data.details || [],
        });
      }
    } catch (err) {
      setError({
        message:
          "An unexpected error occurred. Please check the server connection and try again.",
      });
      console.error("Upload error:", err);
    } finally {
      setIsUploading(false);
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    }
  };

  const clearMessages = () => {
    setError(null);
    setUploadResult(null);
  };

  return (
    <div ref={topRef} className="min-h-screen bg-gray-50 py-8 scroll-smooth">
      <div className="max-w-4xl mx-auto px-4">
        {/* Header */}
        <div className="bg-white shadow-sm border-b-4 border-blue-600 rounded-t-lg">
          <div className="px-6 py-4">
            <div className="flex items-center space-x-3">
              <div className="bg-blue-100 p-2 rounded-lg">
                <User className="h-6 w-6 text-blue-600" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">
                  User Record Management
                </h1>
                <p className="text-gray-600">
                  Add new user records individually or via CSV upload
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="bg-white border-l border-r border-gray-200">
          <div className="flex">
            <button
              onClick={() => {
                setActiveTab("form");
                clearMessages();
              }}
              className={`flex-1 px-6 py-3 text-sm font-medium border-b-2 transition-colors ${
                activeTab === "form"
                  ? "border-blue-600 text-blue-600 bg-blue-50"
                  : "border-transparent text-gray-500 hover:text-gray-700 hover:bg-gray-50"
              }`}
            >
              <div className="flex items-center justify-center space-x-2">
                <User className="h-4 w-4" />
                <span>Individual Form</span>
              </div>
            </button>
            <button
              onClick={() => {
                setActiveTab("csv");
                clearMessages();
              }}
              className={`flex-1 px-6 py-3 text-sm font-medium border-b-2 transition-colors ${
                activeTab === "csv"
                  ? "border-blue-600 text-blue-600 bg-blue-50"
                  : "border-transparent text-gray-500 hover:text-gray-700 hover:bg-gray-50"
              }`}
            >
              <div className="flex items-center justify-center space-x-2">
                <FileText className="h-4 w-4" />
                <span>CSV Upload</span>
              </div>
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="bg-white shadow-sm border-l border-r border-b border-gray-200 rounded-b-lg">
          <div className="p-6">
            <div ref={messagesRef}>
              {/* Success/Error Messages */}
              {uploadResult && (
                <div className="mb-6 bg-green-50 border border-green-200 rounded-lg p-4">
                  <div className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-green-500 mt-0.5" />
                    <div className="ml-3">
                      <h3 className="text-sm font-medium text-green-800">
                        Success
                      </h3>
                      <p className="text-sm text-green-700 mt-1">
                        {uploadResult.message}
                      </p>
                    </div>
                    <button
                      onClick={clearMessages}
                      className="ml-auto text-green-400 hover:text-green-600"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              )}

              {error && (
                <div className="mb-6 bg-red-50 border border-red-200 rounded-lg p-4">
                  <div className="flex items-start">
                    <AlertCircle className="h-5 w-5 text-red-500 mt-0.5 flex-shrink-0" />
                    <div className="ml-3 flex-1">
                      <h3 className="text-sm font-medium text-red-800">
                        Error
                      </h3>
                      <p className="text-sm text-red-700 mt-1">
                        {error.message}
                      </p>

                      {error.record && (
                        <div className="mt-3 bg-white border border-red-200 rounded p-3">
                          <h4 className="text-xs font-medium text-red-800 mb-2">
                            Problematic Record (Row {error.row}):
                          </h4>
                          <pre className="text-xs text-gray-700 bg-gray-50 p-2 rounded overflow-x-auto">
                            <code>{JSON.stringify(error.record, null, 2)}</code>
                          </pre>
                          {error.details && (
                            <div className="mt-2 pt-2 border-t border-red-100">
                              <h5 className="text-xs font-medium text-red-800 mb-1">
                                Issues found:
                              </h5>
                              {error.details.map((detail, index) => (
                                <p key={index} className="text-xs text-red-600">
                                  • {detail.field}: {detail.message}
                                </p>
                              ))}
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                    <button
                      onClick={clearMessages}
                      className="ml-3 text-red-400 hover:text-red-600"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Form Tab */}
            {activeTab === "form" && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Name, Email etc. */}
                  {Object.keys(formData).map((field) => (
                    <div key={field}>
                      <label
                        htmlFor={field}
                        className="block text-sm font-medium text-gray-700 mb-2"
                      >
                        {field
                          .replace(/([A-Z])/g, " $1")
                          .replace(/^./, (str) => str.toUpperCase())}{" "}
                        <span className="text-red-500">*</span>
                      </label>
                      <div className="relative">
                        <input
                          type={
                            field === "password"
                              ? showPassword
                                ? "text"
                                : "password"
                              : field === "email"
                              ? "email"
                              : "text"
                          }
                          id={field}
                          name={field}
                          value={formData[field]}
                          onChange={handleInputChange}
                          className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                            field === "password" ? "pr-10" : ""
                          } ${
                            formErrors[field]
                              ? "border-red-300 bg-red-50"
                              : "border-gray-300"
                          }`}
                          placeholder={`Enter ${field.replace(
                            /([A-Z])/g,
                            " $1"
                          )}`}
                        />
                        {field === "password" && (
                          <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="absolute inset-y-0 right-0 flex items-center pr-3 text-gray-500 hover:text-gray-700"
                          >
                            {showPassword ? (
                              <EyeOff className="h-5 w-5" />
                            ) : (
                              <Eye className="h-5 w-5" />
                            )}
                          </button>
                        )}
                      </div>
                      {formErrors[field] && (
                        <p className="mt-1 text-xs text-red-600">
                          {formErrors[field]}
                        </p>
                      )}
                    </div>
                  ))}
                </div>

                {/* Submit Button */}
                <div className="pt-4">
                  <button
                    onClick={handleFormSubmit}
                    disabled={isUploading}
                    className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg font-medium hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
                  >
                    {isUploading ? (
                      <div className="flex items-center justify-center space-x-2">
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                        <span>Creating User...</span>
                      </div>
                    ) : (
                      <div className="flex items-center justify-center space-x-2">
                        <User className="h-4 w-4" />
                        <span>Create User Record</span>
                      </div>
                    )}
                  </button>
                </div>
              </div>
            )}

            {/* CSV Tab */}
            {activeTab === "csv" && (
              <div className="space-y-6">
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <div className="flex items-start">
                    <div className="bg-blue-100 p-2 rounded-lg">
                      <Download className="h-5 w-5 text-blue-600" />
                    </div>
                    <div className="ml-4 flex-1">
                      <h3 className="text-sm font-medium text-blue-900">
                        Download Sample CSV
                      </h3>
                      <p className="text-sm text-blue-700 mt-1">
                        Download a sample CSV file with the correct format and
                        example data to help you prepare your file.
                      </p>
                      <button
                        onClick={downloadSampleCSV}
                        className="mt-3 bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors"
                      >
                        Download Sample CSV
                      </button>
                    </div>
                  </div>
                </div>

                <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-gray-400 transition-colors">
                  <Upload className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">
                    Upload CSV File
                  </h3>
                  <p className="text-sm text-gray-600 mb-4">
                    Select a CSV file containing user records. Maximum file
                    size: 10MB
                  </p>

                  <input
                    ref={fileInputRef}
                    type="file"
                    accept=".csv"
                    onChange={handleFileUpload}
                    disabled={isUploading}
                    className="hidden"
                  />

                  <button
                    onClick={() => fileInputRef.current?.click()}
                    disabled={isUploading}
                    className="bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
                  >
                    {isUploading ? (
                      <div className="flex items-center space-x-2">
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                        <span>Processing CSV...</span>
                      </div>
                    ) : (
                      <div className="flex items-center space-x-2">
                        <Upload className="h-4 w-4" />
                        <span>Choose CSV File</span>
                      </div>
                    )}
                  </button>

                  <p className="text-xs text-gray-500 mt-2">
                    Supported format: CSV files only
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default RecordUpload;
