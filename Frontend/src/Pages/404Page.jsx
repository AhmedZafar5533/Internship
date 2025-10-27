import React from "react";
import { Home } from "lucide-react";
import { Link } from "react-router-dom";

const NotFoundPage = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-b from-blue-50 to-blue-100 text-center px-6">
      <div className="max-w-md">
   
        <h1 className="text-9xl font-extrabold text-blue-600 tracking-tight">
          404
        </h1>

        <h2 className="mt-6 text-2xl md:text-3xl font-bold text-gray-800">
          Page Not Found
        </h2>

        <p className="mt-3 text-gray-600">
          The page you are looking for might have been removed, had its name
          changed, or is temporarily unavailable.
        </p>


        <Link
          to="/"
          className="mt-8 inline-flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700 transition"
        >
          <Home className="h-5 w-5" />
          Back to Homepage
        </Link>

        {/* Seal or branding
        <div className="mt-12">
          <p className="text-sm text-gray-400">
            Government of Example — Official Portal
          </p>
        </div> */}
      </div>
    </div>
  );
};

export default NotFoundPage;
