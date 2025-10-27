import React, { useEffect, useState } from "react";
import { Search, MoreVertical, AlertTriangle, X, Loader2 } from "lucide-react";

// Mock data
const mockMessages = [
  {
    _id: "1",
    email: "user1@example.com",
    reason: "Technical Issue",
    message: "I cannot access my account.",
    createdAt: new Date(),
    replied: false,
    reply: null,
    repliedAt: null,
  },
  {
    _id: "2",
    email: "user2@example.com",
    reason: "Feedback",
    message: "The new dashboard looks great!",
    createdAt: new Date(),
    replied: true,
    reply: "Thank you for your feedback!",
    repliedAt: new Date(),
  },
  {
    _id: "3",
    email: "user3@example.com",
    reason: "Account Support",
    message: "I need help updating my profile information.",
    createdAt: new Date(),
    replied: false,
    reply: null,
    repliedAt: null,
  },
];

const formatDateTime = (dateString) => {
  const options = {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  };
  return new Date(dateString).toLocaleDateString("en-US", options);
};

const Messages = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [messages, setMessages] = useState([]);
  const [viewMode, setViewMode] = useState("unreplied");
  const [selectedMessage, setSelectedMessage] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [replyMode, setReplyMode] = useState(false);
  const [replyContent, setReplyContent] = useState("");
  const [sendingReply, setSendingReply] = useState(false);
  const [openMenuId, setOpenMenuId] = useState(null);

  useEffect(() => {
    setMessages(mockMessages);
  }, []);

  const filteredMessages = messages.filter(
    (msg) =>
      msg.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      msg.reason.toLowerCase().includes(searchTerm.toLowerCase()) ||
      msg.message.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const unrepliedMessages = filteredMessages.filter((msg) => !msg.replied);
  const repliedMessages = filteredMessages.filter((msg) => msg.replied);

  const openModal = (message) => {
    setSelectedMessage(message);
    setShowModal(true);
    setReplyMode(false);
    setReplyContent("");
  };

  const closeModal = () => {
    if (sendingReply) return;
    setSelectedMessage(null);
    setShowModal(false);
    setReplyMode(false);
    setReplyContent("");
  };

  const handleDeleteMessage = (id) => {
    setMessages((prev) => prev.filter((msg) => msg._id !== id));
    setOpenMenuId(null);
  };

  const handleSendReply = () => {
    if (!replyContent.trim()) return;
    setSendingReply(true);
    // Simulate API call
    setTimeout(() => {
      setMessages((prev) =>
        prev.map((msg) =>
          msg._id === selectedMessage._id
            ? {
                ...msg,
                replied: true,
                reply: replyContent,
                repliedAt: new Date(),
              }
            : msg
        )
      );
      setSendingReply(false);
      closeModal();
    }, 1000);
  };

  const renderMessagesList = (list) => {
    if (list.length === 0) {
      return (
        <div className="flex flex-col items-center justify-center p-6">
          <AlertTriangle size={36} className="text-gray-400 mb-4" />
          <h3 className="text-lg font-medium text-gray-900">
            No messages found
          </h3>
          <p className="text-sm text-gray-500">
            Try adjusting your search criteria.
          </p>
        </div>
      );
    }

    return list.map((msg) => (
      <div
        key={msg._id}
        className="relative bg-white p-4 rounded-xl shadow-sm border border-gray-200 hover:bg-gray-50 transition-colors cursor-pointer"
        onClick={() => openModal(msg)}
      >
        <div className="flex justify-between items-center">
          <div>
            <h2 className="text-lg font-medium text-gray-900">{msg.reason}</h2>
            <p className="text-sm text-gray-500">From: {msg.email}</p>
            {msg.replied && (
              <span className="inline-flex items-center px-2 py-1 mt-1 text-xs font-medium bg-green-100 text-green-800 rounded-full">
                Replied
              </span>
            )}
          </div>
          <div className="relative">
            <button
              className="p-1 rounded-full hover:bg-gray-100"
              onClick={(e) => {
                e.stopPropagation();
                setOpenMenuId(openMenuId === msg._id ? null : msg._id);
              }}
            >
              <MoreVertical size={18} className="text-gray-500" />
            </button>
            {openMenuId === msg._id && (
              <div
                className="absolute right-0 mt-2 w-28 bg-white rounded-lg shadow-lg border border-gray-200 z-10"
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-gray-100"
                  onClick={() => handleDeleteMessage(msg._id)}
                >
                  Delete
                </button>
              </div>
            )}
          </div>
        </div>
        <p className="mt-2 text-gray-700">{msg.message}</p>
        <div className="mt-2 text-xs text-gray-500">
          {formatDateTime(msg.createdAt)}
        </div>
      </div>
    ));
  };

  return (
    <div className="space-y-6">
      {/* Search */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
        <div className="relative">
          <Search
            size={18}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
          />
          <input
            type="text"
            placeholder="Search messages..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-200 bg-gray-50 text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>

      {/* Toggle Buttons */}
      <div className="flex space-x-4">
        <button
          onClick={() => setViewMode("unreplied")}
          className={`px-4 py-2 rounded-lg text-sm font-medium ${
            viewMode === "unreplied"
              ? "bg-blue-600 text-white"
              : "bg-gray-100 text-gray-700"
          }`}
        >
          Unreplied ({unrepliedMessages.length})
        </button>
        <button
          onClick={() => setViewMode("replied")}
          className={`px-4 py-2 rounded-lg text-sm font-medium ${
            viewMode === "replied"
              ? "bg-blue-600 text-white"
              : "bg-gray-100 text-gray-700"
          }`}
        >
          Replied ({repliedMessages.length})
        </button>
      </div>

      {/* Messages List */}
      <div className="space-y-4">
        {viewMode === "unreplied"
          ? renderMessagesList(unrepliedMessages)
          : renderMessagesList(repliedMessages)}
      </div>

      {/* Modal */}
      {showModal && selectedMessage && (
        <div className="fixed inset-0 z-40 flex items-center justify-center">
          {/* Overlay */}
          <div
            className="absolute inset-0 bg-black opacity-40"
            onClick={closeModal}
          ></div>

          {/* Content */}
          <div className="relative bg-white rounded-xl shadow-xl p-6 z-50 w-full max-w-md">
            <div className="flex justify-between items-start mb-4">
              <h3 className="text-lg font-medium text-gray-900">
                Message Details
              </h3>
              <button
                onClick={closeModal}
                className="text-gray-400 hover:text-gray-600"
              >
                <X size={20} />
              </button>
            </div>

            <div className="space-y-3">
              <div>
                <h4 className="text-sm font-medium text-gray-500">Email</h4>
                <p className="text-gray-900">{selectedMessage.email}</p>
              </div>
              <div>
                <h4 className="text-sm font-medium text-gray-500">Reason</h4>
                <p className="text-gray-900">{selectedMessage.reason}</p>
              </div>
              <div>
                <h4 className="text-sm font-medium text-gray-500">Message</h4>
                <p className="text-gray-900">{selectedMessage.message}</p>
              </div>
              <div>
                <h4 className="text-sm font-medium text-gray-500">Date</h4>
                <p className="text-gray-900">
                  {formatDateTime(selectedMessage.createdAt)}
                </p>
              </div>
            </div>

            {!selectedMessage.replied && (
              <div className="mt-6">
                {replyMode ? (
                  <div className="space-y-3">
                    <textarea
                      rows={4}
                      value={replyContent}
                      onChange={(e) => setReplyContent(e.target.value)}
                      className="w-full p-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Type your reply..."
                    />
                    <div className="flex justify-end gap-3">
                      <button
                        onClick={() => setReplyMode(false)}
                        className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 bg-white hover:bg-gray-50"
                      >
                        Back
                      </button>
                      <button
                        onClick={handleSendReply}
                        disabled={!replyContent.trim() || sendingReply}
                        className="px-4 py-2 flex items-center gap-2 text-white bg-blue-600 hover:bg-blue-700 rounded-md disabled:opacity-50"
                      >
                        {sendingReply && (
                          <Loader2 className="animate-spin" size={16} />
                        )}
                        {sendingReply ? "Sending..." : "Send Reply"}
                      </button>
                    </div>
                  </div>
                ) : (
                  <button
                    onClick={() => setReplyMode(true)}
                    className="mt-4 w-full px-4 py-2 text-white bg-blue-600 hover:bg-blue-700 rounded-md"
                  >
                    Reply
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default Messages;
