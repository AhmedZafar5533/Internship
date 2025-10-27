import React from "react";

const LoadingSpinner = () => {
  console.log("running");
  return (
    <div className="flex items-center justify-center min-h-screen ">
      <div className="flex flex-col items-center space-y-6">
        {/* Outer Pulse Ring */}
        <div className="relative">
          <div className="absolute -inset-2 rounded-full border-4 border-blue-300 animate-ping"></div>

          {/* Main Spinner */}
          <div className="w-20 h-20 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
        </div>

        {/* Loading Text with Dots */}
        <div className="text-center">
          <p className="text-xl font-semibold text-blue-800 tracking-wide">
            Loading
            <span className="animate-pulse">...</span>
          </p>
          <p className="text-sm text-blue-600 mt-2">Please wait</p>
        </div>

        {/* Decorative underline */}
        <div className="w-40 h-1 bg-blue-300 rounded-full animate-pulse"></div>
      </div>
    </div>
  );
};

export default LoadingSpinner;
