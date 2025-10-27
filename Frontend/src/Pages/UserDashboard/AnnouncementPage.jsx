import React, { useState, useMemo, useEffect } from "react";
import {
  Calendar,
  FileText,
  X,
  Clock,
  ChevronDown,
  Filter,
  ArrowUpDown,
  Bell,
} from "lucide-react";
import { useAnnouncementStore } from "../../../store/announcementStore";
import LoadingSpinner from "../../Componennts/LoadingSpinner";

const AnnouncementPage = () => {
  const [selectedAnnouncement, setSelectedAnnouncement] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [sortBy, setSortBy] = useState("latest"); // latest, oldest
  const [itemsToShow, setItemsToShow] = useState(6);

  // // Sample announcement data based on your schema (without endingDate and images)
  // const allAnnouncements = [
  //   {
  //     _id: "1",
  //     title: "New Digital Services Initiative Launch",
  //     description:
  //       "We are excited to announce the launch of our comprehensive digital services platform, designed to streamline citizen interactions with government services. This initiative will provide 24/7 access to essential services, reducing wait times and improving overall efficiency. Citizens can now access over 50 government services online, including license renewals, permit applications, and document requests. The platform features an intuitive interface, secure authentication, and real-time status tracking for all submitted applications.",
  //     createdAt: "2025-08-17T09:00:00Z",
  //   },
  //   {
  //     _id: "2",
  //     title: "Infrastructure Development Project Update",
  //     description:
  //       "Major updates on the ongoing infrastructure development projects across the region. Phase 1 completion ahead of schedule with significant improvements to transportation networks and public facilities. The project includes road expansions, bridge constructions, and modernization of public transportation systems. Citizens can expect reduced traffic congestion and improved connectivity between major districts. Phase 2 planning is already underway with community input sessions scheduled for next month.",
  //     createdAt: "2025-08-15T14:30:00Z",
  //   },
  //   {
  //     _id: "3",
  //     title: "Public Health Campaign - Wellness Initiative",
  //     description:
  //       "Launch of comprehensive public health campaign focusing on preventive care, mental health awareness, and community wellness programs. Free health screenings available at designated centers throughout the district. The campaign includes vaccination drives, health education workshops, and mental health support services. Special emphasis on maternal and child health, elderly care, and chronic disease management. Mobile health units will visit rural areas to ensure equitable access to healthcare services.",
  //     createdAt: "2025-08-12T11:15:00Z",
  //   },
  //   {
  //     _id: "4",
  //     title: "Education System Enhancement Program",
  //     description:
  //       "New educational initiatives to improve learning outcomes, including technology integration, teacher training programs, and enhanced curriculum development for the upcoming academic year. The program focuses on digital literacy, STEM education, and providing equal opportunities for all students. Investment in modern laboratories, computer centers, and library facilities. Scholarship programs for underprivileged students and special provisions for students with disabilities.",
  //     createdAt: "2025-08-10T08:45:00Z",
  //   },
  //   {
  //     _id: "5",
  //     title: "Environmental Conservation Initiative",
  //     description:
  //       "Launching comprehensive environmental protection measures including renewable energy adoption, waste management improvements, and community-based conservation programs. Citizens are encouraged to participate in tree planting drives, waste segregation programs, and renewable energy adoption schemes. Solar panel installation subsidies available for residential and commercial properties. Plastic ban enforcement in government facilities and promotion of eco-friendly alternatives.",
  //     createdAt: "2025-08-08T16:20:00Z",
  //   },
  //   {
  //     _id: "6",
  //     title: "Economic Development Fund Announcement",
  //     description:
  //       "New economic development fund established to support local businesses, startups, and community development projects. Application process and eligibility criteria now available online. The fund aims to boost local economy and create employment opportunities for residents. Special focus on women entrepreneurs, youth initiatives, and sustainable business practices. Mentorship programs and business incubation centers will be established in key commercial areas.",
  //     createdAt: "2025-08-05T13:10:00Z",
  //   },
  //   {
  //     _id: "7",
  //     title: "Traffic Management System Upgrade",
  //     description:
  //       "Implementation of smart traffic management systems across major intersections to reduce congestion and improve road safety. The new system includes AI-powered traffic lights, real-time monitoring, and mobile app integration for traffic updates. Citizens will benefit from reduced travel times, lower fuel consumption, and improved air quality. Emergency vehicle priority systems and pedestrian safety enhancements are key features of this upgrade.",
  //     createdAt: "2025-08-03T10:30:00Z",
  //   },
  //   {
  //     _id: "8",
  //     title: "Community Safety Program Launch",
  //     description:
  //       "Introduction of enhanced community safety measures including increased patrol units, emergency response systems, and citizen safety mobile applications. The program aims to create safer neighborhoods through community participation and advanced security technologies. Installation of CCTV cameras at strategic locations, improved street lighting, and establishment of community watch programs. Citizens can report incidents through the dedicated mobile app with GPS tracking.",
  //     createdAt: "2025-08-01T12:00:00Z",
  //   },
  // ];

  const {
    fetchAnnouncements,
    announcements: allAnnouncements,
    loading,
  } = useAnnouncementStore();

  useEffect(() => {
    fetchAnnouncements();
  }, []);

  const sortedAnnouncements = useMemo(() => {
    const sorted = [...allAnnouncements].sort((a, b) => {
      switch (sortBy) {
        case "latest":
          return new Date(b.createdAt) - new Date(a.createdAt);
        case "oldest":
          return new Date(a.createdAt) - new Date(b.createdAt);
        default:
          return 0;
      }
    });
    return sorted;
  }, [sortBy, allAnnouncements]);

  if (loading) return <LoadingSpinner></LoadingSpinner>;

  // Function to calculate time ago
  const getTimeAgo = (createdAt) => {
    const now = new Date();
    const created = new Date(createdAt);
    const diffTime = Math.abs(now - created);
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
    const diffHours = Math.floor(diffTime / (1000 * 60 * 60));
    const diffMinutes = Math.floor(diffTime / (1000 * 60));

    if (diffDays > 0) {
      return diffDays === 1 ? "1 day ago" : `${diffDays} days ago`;
    } else if (diffHours > 0) {
      return diffHours === 1 ? "1 hour ago" : `${diffHours} hours ago`;
    } else {
      return diffMinutes <= 1 ? "Just now" : `${diffMinutes} minutes ago`;
    }
  };

  // Sorting logic

  const displayedAnnouncements = sortedAnnouncements.slice(0, itemsToShow);
  const hasMoreItems = itemsToShow < sortedAnnouncements.length;

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const openModal = (announcement) => {
    document.body.style.overflow = "hidden";
    setSelectedAnnouncement(announcement);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    document.body.style.overflow = "auto";
    setIsModalOpen(false);
    setSelectedAnnouncement(null);
  };

  const loadMore = () => {
    setItemsToShow((prev) => prev + 6);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-slate-100">
      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center space-x-3 mt-6">
          <Bell className="h-6 w-6 text-blue-600" />
          <h1 className="text-2xl font-semibold text-slate-800">
            Official Announcements
          </h1>
        </div>
        <p className="text-sm text-slate-600 mb-4">
          Stay informed with the latest government initiatives, programs, and
          important notices.
        </p>
        {/* Filter Section */}
        <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-xl p-6 sm:p-8 mb-12 border border-white/50">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            {/* Filter Section */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-3 w-full sm:w-auto">
              <div className="flex items-center justify-center bg-blue-600/10 p-3 rounded-2xl flex-shrink-0">
                <Filter className="h-6 w-6 text-blue-600" />
              </div>
              <div className="flex flex-col">
                <h2 className="text-lg sm:text-xl font-bold text-slate-800">
                  Filter & Sort
                </h2>
                <p className="text-slate-600 text-sm sm:text-base">
                  Organize announcements by preference
                </p>
              </div>
            </div>

            {/* Sort Dropdown */}
            <div className="flex items-center bg-slate-50/80 rounded-2xl p-2 w-full sm:w-auto justify-between sm:justify-start">
              <ArrowUpDown className="h-4 w-4 text-slate-500 ml-2" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-transparent border-none text-slate-700 font-medium focus:ring-0 focus:outline-none w-full sm:w-auto pr-8"
              >
                <option value="latest">Latest First</option>
                <option value="oldest">Oldest First</option>
              </select>
            </div>
          </div>

          {/* Info Section */}
          <div className="mt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 sm:gap-0">
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2 sm:gap-4 text-sm text-slate-600">
              <span className="bg-slate-100 px-4 py-2 rounded-full font-medium">
                Showing {displayedAnnouncements.length} of{" "}
                {sortedAnnouncements.length}
              </span>
              <div className="hidden sm:block w-px h-4 bg-slate-300"></div>
              <span>Total announcements: {sortedAnnouncements.length}</span>
            </div>
          </div>
        </div>

        {/* Announcements Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {displayedAnnouncements.map((announcement) => {
            const timeAgo = getTimeAgo(announcement.createdAt);
            const isRecent =
              new Date() - new Date(announcement.createdAt) <
              24 * 60 * 60 * 1000; // Less than 24 hours

            return (
              <div
                key={announcement._id}
                className="group relative bg-white/90 backdrop-blur-sm rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 border border-white/50 cursor-pointer overflow-hidden transform hover:-translate-y-2"
                onClick={() => openModal(announcement)}
              >
                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-br from-blue-600/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                <div className="relative p-8">
                  {/* Header with time badge */}
                  <div className="flex items-start justify-between mb-6">
                    <div className="flex-1 pr-4">
                      <h3 className="text-2xl font-bold text-slate-800 group-hover:text-blue-700 transition-colors leading-tight mb-2">
                        {announcement.title}
                      </h3>
                    </div>
                    <div
                      className={`shrink-0 px-4 py-2 rounded-full text-sm font-bold whitespace-nowrap ${
                        isRecent
                          ? "bg-green-100 text-green-700 ring-2 ring-green-200"
                          : timeAgo.includes("hour")
                          ? "bg-blue-100 text-blue-700"
                          : "bg-slate-100 text-slate-600"
                      }`}
                    >
                      {isRecent && "🟢 "}
                      {timeAgo}
                    </div>
                  </div>

                  {/* Description */}
                  <div className="mb-8">
                    <p className="text-slate-600 leading-relaxed text-lg">
                      {announcement.description.length > 180
                        ? `${announcement.description.substring(0, 180)}...`
                        : announcement.description}
                    </p>
                  </div>

                  {/* Footer */}
                  <div className="border-t border-slate-100 pt-6">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2 text-slate-500">
                        <Clock className="h-4 w-4" />
                        <span className="text-sm font-medium">
                          Published {formatDate(announcement.createdAt)}
                        </span>
                      </div>

                      <div className="flex items-center text-blue-600 font-bold group-hover:text-blue-700 transition-colors bg-blue-50 group-hover:bg-blue-100 px-4 py-2 rounded-full">
                        <span>Details</span>
                        <ChevronDown className="h-4 w-4 ml-2 rotate-[-90deg] group-hover:translate-x-1 transition-transform" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Load More Button */}
        {hasMoreItems && (
          <div className="text-center mt-16">
            <button
              onClick={loadMore}
              className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-bold px-10 py-5 rounded-2xl transition-all duration-300 shadow-xl hover:shadow-2xl transform hover:-translate-y-1 hover:scale-105"
            >
              <span className="flex items-center">
                Load More Announcements
                <ChevronDown className="h-5 w-5 ml-2" />
              </span>
            </button>
          </div>
        )}

        {/* No more items message */}
        {!hasMoreItems && sortedAnnouncements.length > 6 && (
          <div className="text-center mt-12">
            <div className="inline-flex items-center bg-slate-100 text-slate-600 px-8 py-4 rounded-2xl font-medium">
              <Calendar className="h-5 w-5 mr-2" />
              You've viewed all announcements
            </div>
          </div>
        )}
      </main>

      {/* Enhanced Modal */}
      {isModalOpen && selectedAnnouncement && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl max-w-3xl w-full max-h-[85vh] overflow-y-auto shadow-xl border border-slate-200">
            {/* Modal Header */}
            <div className="relative bg-gradient-to-r from-slate-50 to-blue-50 p-6 border-b border-slate-200">
              <button
                onClick={closeModal}
                className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 transition-colors p-2 hover:bg-white/60 rounded-lg"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="pr-12">
                <div className="flex items-center space-x-3 mb-3">
                  <div className="bg-blue-100 p-2 rounded-lg">
                    <Bell className="h-5 w-5 text-blue-600" />
                  </div>
                  <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-semibold">
                    {getTimeAgo(selectedAnnouncement.createdAt)}
                  </span>
                </div>

                <h2 className="text-2xl font-bold text-slate-800 mb-3 leading-tight">
                  {selectedAnnouncement.title}
                </h2>

                <div className="flex items-center text-slate-500">
                  <Clock className="h-4 w-4 mr-2" />
                  <span className="text-sm">
                    Published on {formatDate(selectedAnnouncement.createdAt)}
                  </span>
                </div>
              </div>
            </div>

            {/* Modal Content */}
            <div className="p-6">
              <div className="prose prose-lg max-w-none">
                <p className="text-slate-600 leading-relaxed text-lg">
                  {selectedAnnouncement.description}
                </p>
              </div>

              {/* Action Buttons */}
              <div className="mt-8 pt-6 border-t border-slate-100">
                <div className="flex flex-col sm:flex-row gap-3">
                  <button
                    onClick={closeModal}
                    className="bg-slate-50 hover:bg-slate-100 text-slate-600 px-6 py-3 rounded-xl font-medium transition-all duration-200 border border-slate-200"
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AnnouncementPage;
