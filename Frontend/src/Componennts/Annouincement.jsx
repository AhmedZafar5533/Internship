import React, { useState, useEffect } from "react";
import {
  X,
  ChevronLeft,
  ChevronRight,
  Calendar,
  Bell,
  FileText,
  ArrowRight,
} from "lucide-react";
import { useAnnouncementStore } from "../../store/announcementStore";

const AnnouncementCarousel = () => {
  const { fetchAnnouncements, announcements } = useAnnouncementStore();
  const [activeIndex, setActiveIndex] = useState(0);
  const [selected, setSelected] = useState(null);
  const [touchStart, setTouchStart] = useState(null);
  const [touchEnd, setTouchEnd] = useState(null);

  useEffect(() => {
    fetchAnnouncements();
  }, [fetchAnnouncements]);

  const getCarouselAnnouncements = () => {
    if (!announcements || announcements.length === 0) return [];

    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

    return announcements
      .filter((announcement) => {
        // Check if the announcement has a createdAt or updatedAt field
        const dateField = announcement.createdAt || announcement.updatedAt;
        if (!dateField) return false;

        // Handle MongoDB date format
        const dateString = dateField.$date || dateField;
        const announcementDate = new Date(dateString);
        const isRecent = announcementDate >= sevenDaysAgo;

        return announcement.isHighlight || isRecent;
      })
      .sort((a, b) => {
        // Sort by date (newest first)
        const dateA = new Date(
          a.createdAt?.$date || a.createdAt || a.updatedAt?.$date || a.updatedAt
        );
        const dateB = new Date(
          b.createdAt?.$date || b.createdAt || b.updatedAt?.$date || b.updatedAt
        );
        return dateB - dateA;
      });
  };

  const displayAnnouncements = getCarouselAnnouncements();

  const formatDate = (dateField) => {
    if (!dateField) return "N/A";
    const dateString = dateField.$date || dateField;
    return new Date(dateString).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  const getDaysAgo = (dateField) => {
    if (!dateField) return "N/A";
    const dateString = dateField.$date || dateField;
    const posted = new Date(dateString);
    const today = new Date();
    const diffTime = today - posted;
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays === 0) return "Today";
    if (diffDays === 1) return "1 day ago";
    if (diffDays < 7) return `${diffDays} days ago`;
    return formatDate(dateField);
  };

  const prev = () => {
    setActiveIndex((prev) =>
      prev === 0 ? displayAnnouncements.length - 1 : prev - 1
    );
  };

  const next = () => {
    setActiveIndex((prev) =>
      prev === displayAnnouncements.length - 1 ? 0 : prev + 1
    );
  };

  const onTouchStart = (e) => {
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientX);
  };

  const onTouchMove = (e) => setTouchEnd(e.targetTouches[0].clientX);

  const onTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > 50;
    const isRightSwipe = distance < -50;

    if (isLeftSwipe) next();
    if (isRightSwipe) prev();
  };

  useEffect(() => {
    if (displayAnnouncements.length <= 1) return;
    const interval = setInterval(() => next(), 8000);
    return () => clearInterval(interval);
  }, [displayAnnouncements.length, activeIndex]);

  // Show loading or empty state
  if (!announcements || announcements.length === 0) {
    return (
      <div className="w-full mb-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold text-gray-800 flex items-center gap-2">
            <Bell className="w-5 h-5 text-blue-500" />
            Latest Announcements
          </h2>
          <a
            href="/announcements"
            className="inline-flex items-center gap-2 px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white text-sm font-medium rounded-lg transition-colors duration-200 hover:shadow-sm"
          >
            View All Announcements
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-12 text-center">
          <Bell className="w-12 h-12 text-gray-300 mx-auto mb-3" />
          <p className="text-gray-500">No announcements available</p>
        </div>
      </div>
    );
  }

  if (displayAnnouncements.length === 0) {
    return (
      <div className="w-full mb-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold text-gray-800 flex items-center gap-2">
            <Bell className="w-5 h-5 text-blue-500" />
            Latest Announcements
          </h2>
          <a
            href="/announcements"
            className="inline-flex items-center gap-2 px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white text-sm font-medium rounded-lg transition-colors duration-200 hover:shadow-sm"
          >
            View All Announcements
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-12 text-center">
          <Bell className="w-12 h-12 text-gray-300 mx-auto mb-3" />
          <p className="text-gray-500">No recent announcements</p>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full mb-6">
      {/* Header with View All Button */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-semibold text-gray-800 flex items-center gap-2">
          <Bell className="w-5 h-5 text-blue-500" />
          Latest Announcements
        </h2>
        <a
          href="/announcements"
          className="inline-flex items-center gap-2 px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white text-sm font-medium rounded-lg transition-colors duration-200 hover:shadow-sm"
        >
          View All Announcements
          <ArrowRight className="w-4 h-4" />
        </a>
      </div>

      {/* Refined Carousel */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        <div className="relative">
          {/* Vertically Aligned Navigation Buttons */}
          {displayAnnouncements.length > 1 && (
            <>
              <button
                onClick={prev}
                className="absolute left-2 top-1/2 -translate-y-1/2 z-20 w-10 h-16 bg-white/95 backdrop-blur-sm border border-gray-200 rounded-lg flex items-center justify-center hover:bg-white hover:shadow-lg transition-all duration-200 shadow-sm"
              >
                <ChevronLeft className="w-5 h-5 text-gray-600" />
              </button>

              <button
                onClick={next}
                className="absolute right-2 top-1/2 -translate-y-1/2 z-20 w-10 h-16 bg-white/95 backdrop-blur-sm border border-gray-200 rounded-lg flex items-center justify-center hover:bg-white hover:shadow-lg transition-all duration-200 shadow-sm"
              >
                <ChevronRight className="w-5 h-5 text-gray-600" />
              </button>
            </>
          )}

          {/* Announcement Cards */}
          <div className="p-6">
            <div
              className="relative overflow-hidden"
              onTouchStart={onTouchStart}
              onTouchMove={onTouchMove}
              onTouchEnd={onTouchEnd}
            >
              <div
                className="flex transition-transform duration-500 ease-out"
                style={{ transform: `translateX(-${activeIndex * 100}%)` }}
              >
                {displayAnnouncements.map((announcement) => (
                  <div
                    key={announcement._id?.$oid || announcement._id}
                    className="w-full flex-shrink-0 px-2"
                  >
                    <div className="bg-gradient-to-br from-gray-50 to-gray-100/50 rounded-lg border border-gray-100 p-5 hover:shadow-md transition-shadow duration-200">
                      {/* Card Header */}
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex items-center gap-3 flex-1 min-w-0">
                          <div className="w-9 h-9 bg-blue-50 border border-blue-200 rounded-lg flex items-center justify-center flex-shrink-0 shadow-sm">
                            <Bell className="w-4 h-4 text-blue-500" />
                          </div>
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              {announcement.isHighlight && (
                                <span className="px-2 py-0.5 bg-yellow-100 text-yellow-700 text-xs font-medium rounded-full">
                                  Highlight
                                </span>
                              )}
                            </div>
                            {announcement.department && (
                              <p className="text-xs text-gray-500 truncate">
                                {announcement.department}
                              </p>
                            )}
                          </div>
                        </div>
                        <div className="flex items-center gap-1 text-xs text-gray-500 flex-shrink-0 ml-2">
                          <Calendar className="w-3 h-3" />
                          <span className="hidden sm:inline">
                            {getDaysAgo(
                              announcement.createdAt || announcement.updatedAt
                            )}
                          </span>
                          <span className="sm:hidden">
                            {Math.floor(
                              (new Date() -
                                new Date(
                                  announcement.createdAt?.$date ||
                                    announcement.createdAt ||
                                    announcement.updatedAt?.$date ||
                                    announcement.updatedAt
                                )) /
                                (1000 * 60 * 60 * 24)
                            )}
                            d
                          </span>
                        </div>
                      </div>

                      {/* Card Content */}
                      <div className="mb-4">
                        <h3 className="text-lg font-semibold text-gray-800 mb-2 leading-tight">
                          {announcement.title}
                        </h3>
                        <p
                          className="text-gray-600 text-sm leading-relaxed overflow-hidden"
                          style={{
                            display: "-webkit-box",
                            WebkitLineClamp: 3,
                            WebkitBoxOrient: "vertical",
                          }}
                        >
                          {announcement.description}
                        </p>
                      </div>

                      {/* View More Button */}
                      <button
                        onClick={() => setSelected(announcement)}
                        className="inline-flex items-center gap-2 px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white text-sm font-medium rounded-lg transition-colors duration-200 hover:shadow-sm"
                      >
                        <FileText className="w-4 h-4" />
                        Read More
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Dot Indicators */}
            {displayAnnouncements.length > 1 && (
              <div className="flex justify-center gap-2 mt-3">
                {displayAnnouncements.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setActiveIndex(index)}
                    className={`transition-all duration-200 rounded-full ${
                      index === activeIndex
                        ? "w-6 h-2 bg-blue-500 shadow-sm"
                        : "w-2 h-2 bg-gray-300 hover:bg-gray-400"
                    }`}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Enhanced Modal */}
      {selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm px-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-hidden">
            {/* Modal Header */}
            <div className="bg-gradient-to-r from-gray-50 to-white border-b border-gray-200 p-6">
              <div className="flex justify-between items-start gap-4">
                <div className="flex items-center gap-4 min-w-0 flex-1">
                  <div className="w-12 h-12 bg-blue-50 border border-blue-200 rounded-xl flex items-center justify-center flex-shrink-0 shadow-sm">
                    <Bell className="w-6 h-6 text-blue-500" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="text-xl font-semibold text-gray-800 mb-2 leading-tight">
                      {selected.title}
                    </h3>
                    <div className="flex flex-wrap items-center gap-3 text-sm">
                      {selected.department && (
                        <span className="text-gray-500 text-sm">
                          {selected.department}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => setSelected(null)}
                  className="w-9 h-9 flex items-center justify-center text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors flex-shrink-0"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Modal Content */}
            <div className="p-6 overflow-y-auto max-h-[60vh]">
              <div className="mb-6">
                <p className="text-gray-700 leading-relaxed">
                  {selected.description}
                </p>
              </div>

              <div className="bg-gray-50 rounded-xl p-4">
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Calendar className="w-4 h-4 flex-shrink-0" />
                  <span className="font-medium">Posted:</span>
                  <span>
                    {formatDate(selected.createdAt || selected.updatedAt)} (
                    {getDaysAgo(selected.createdAt || selected.updatedAt)})
                  </span>
                </div>
              </div>
            </div>

            <div className="border-t border-gray-200 p-6">
              <button
                onClick={() => setSelected(null)}
                className="w-full px-4 py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium rounded-xl transition-colors duration-200"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AnnouncementCarousel;
