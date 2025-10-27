import React from "react";

const HomePage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white overflow-x-hidden">
      {/* Header + Hero Section */}
      <header className="relative h-screen overflow-hidden">
        {/* Video Background */}
        <div className="absolute inset-0 z-0">
          <video
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover"
            style={{ filter: "brightness(40%)" }}
          >
            <source src="video.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-gradient-to-r from-blue-200/50 to-indigo-400/30"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
        </div>

        {/* Hero Content */}
        <div className="relative z-10 flex items-center justify-center h-full px-4">
          <div className="text-center text-white max-w-2xl sm:max-w-4xl mx-auto">
            <div className="mb-8 animate-fade-in">
              <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold leading-tight mb-6">
                Welcome To
                <br />
                <span className="bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">
                  Baral WAPDA Community
                </span>
              </h1>
              <div className="w-20 sm:w-24 h-1 bg-gradient-to-r from-blue-500 to-indigo-500 mx-auto mb-8 rounded-full"></div>
              <p className="text-lg sm:text-xl md:text-2xl text-gray-200 leading-relaxed font-light">
                Your trusted platform for staying connected, sharing updates,
                and managing community services — all in one place.
              </p>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10">
          <div className="animate-bounce">
            <svg
              className="w-6 h-6 text-white/70"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 14l-7 7m0 0l-7-7m7 7V3"
              />
            </svg>
          </div>
        </div>
      </header>

      {/* Main Content Banner */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left Content */}
            <div className="space-y-8">
              <div className="inline-flex items-center px-4 py-2 bg-blue-50 border border-blue-200 rounded-full">
                <span className="w-2 h-2 bg-blue-500 rounded-full mr-2"></span>
                <span className="text-blue-700 font-medium text-sm">
                  Community Services
                </span>
              </div>

              <div className="space-y-6">
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
                  Empowering You with
                  <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
                    Convenient Services
                  </span>
                </h2>

                <p className="text-lg sm:text-xl text-gray-600 leading-relaxed">
                  We're here to help—whether you have a complaint, need support,
                  or want guidance, our team is ready to assist you.
                </p>
              </div>

              {/* Login Section */}
              <div className="bg-gradient-to-r from-gray-50 to-blue-50 rounded-2xl p-6 sm:p-8 border border-gray-200">
                <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4">
                  Access More with Your Account
                </h3>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  To submit complaints or access other exclusive services,
                  please log in to your account.
                </p>

                <button className="group relative px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold rounded-lg shadow-md hover:shadow-lg transform hover:scale-105 transition-all duration-300">
                  <span className="flex items-center">
                    Log In Now
                    <svg
                      className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform duration-300"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 5l7 7-7 7"
                      />
                    </svg>
                  </span>
                </button>

                <p className="text-sm text-gray-500 mt-4 flex items-center">
                  <svg
                    className="w-4 h-4 mr-2"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                  Don't know your credentials? Contact WAPDA for help.
                </p>
              </div>
            </div>

            {/* Right Content */}
            <div className="relative flex items-center justify-center">
              <div className="relative">
                {/* Animated Circles (fixed -m-12 issue) */}
                <div className="absolute inset-0 p-4 sm:p-8">
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-100 to-indigo-100 rounded-full opacity-20 animate-pulse"></div>
                  <div
                    className="absolute inset-4 bg-gradient-to-r from-blue-200 to-indigo-200 rounded-full opacity-30 animate-pulse"
                    style={{ animationDelay: "1s" }}
                  ></div>
                </div>

                {/* Logo */}
                <div className="relative bg-white p-6 sm:p-8 rounded-3xl shadow-2xl border border-gray-100">
                  <div className="w-40 sm:w-64 md:w-80 h-40 sm:h-64 md:h-80 flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl">
                    <img
                      src="images/wapda logo.png"
                      alt="WAPDA Logo"
                      className="w-28 sm:w-40 md:w-64 h-auto object-contain filter drop-shadow-lg"
                    />
                  </div>
                </div>

                {/* Floating Elements (responsive positioning) */}
                <div className="absolute -top-4 sm:-top-6 -right-4 sm:-right-6 w-10 sm:w-16 h-10 sm:h-16 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full opacity-20 animate-bounce"></div>
                <div className="absolute -bottom-4 sm:-bottom-6 -left-4 sm:-left-6 w-8 sm:w-12 h-8 sm:h-12 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full opacity-30 animate-bounce"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <style jsx>{`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fade-in {
          animation: fade-in 1s ease-out;
        }
      `}</style>
    </div>
  );
};

export default HomePage;
