import React from "react";

const PrivacyPolicyPage = () => {
  return (
    <div className="font-sans text-gray-800">
      {/* Hero Section */}
      <section
        className="relative h-[50vh] bg-cover bg-center"
        style={{ backgroundImage: `url('/images/project2.jpg')` }}
      >
        <div className="absolute inset-0 bg-black bg-opacity-60 flex items-center justify-center">
          <h2 className="text-white text-4xl md:text-5xl font-bold">
            Privacy Policy
          </h2>
        </div>
      </section>

      {/* Content Section */}
      <section className="max-w-5xl mx-auto bg-gray-100 rounded-xl shadow-lg p-8 -mt-16 relative z-10">
        <p className="mb-6 leading-relaxed">
          Your privacy is important to us. This Privacy Policy outlines how we
          collect, use, and protect your information when you visit and interact
          with our website.
        </p>

        <h3 className="text-2xl text-blue-600 font-semibold mb-4">
          1. Information We Collect
        </h3>
        <p className="mb-4 leading-relaxed">
          We may collect personal information that you voluntarily provide, such
          as your name, email address, and contact number, especially when you
          register, submit a complaint, or fill out any form on our site.
        </p>
        <p className="mb-6 leading-relaxed">
          We may also collect technical data like your IP address, browser type,
          device information, and usage patterns through cookies and analytics
          tools to improve user experience.
        </p>

        <h3 className="text-2xl text-blue-600 font-semibold mb-4">
          2. How We Use Your Information
        </h3>
        <p className="mb-4 leading-relaxed">The data we collect is used to:</p>
        <ul className="list-disc list-inside mb-6 space-y-2">
          <li>Process and manage your complaints or service requests</li>
          <li>Improve our website functionality and content</li>
          <li>Respond to your inquiries and provide support</li>
          <li>Send you notifications or updates regarding your submissions</li>
        </ul>

        <h3 className="text-2xl text-blue-600 font-semibold mb-4">
          3. Data Protection
        </h3>
        <p className="mb-6 leading-relaxed">
          We implement industry-standard security measures to protect your
          information. Access to your personal data is restricted to authorized
          personnel only, and we do not share, sell, or rent your data to third
          parties without your consent.
        </p>

        <h3 className="text-2xl text-blue-600 font-semibold mb-4">
          4. Use of Cookies
        </h3>
        <p className="mb-6 leading-relaxed">
          Cookies are small files stored on your device that help us enhance
          your browsing experience. You can modify your browser settings to
          disable cookies, but this may affect certain functionality of the
          site.
        </p>

        <h3 className="text-2xl text-blue-600 font-semibold mb-4">
          5. Your Rights
        </h3>
        <p className="mb-6 leading-relaxed">
          You have the right to access, correct, or request deletion of your
          personal data. You may also withdraw consent at any time by contacting
          us directly.
        </p>

        <h3 className="text-2xl text-blue-600 font-semibold mb-4">
          6. Updates to This Policy
        </h3>
        <p className="mb-6 leading-relaxed">
          We may revise this privacy policy from time to time to reflect changes
          in our practices or legal requirements. We encourage you to review
          this page periodically.
        </p>

        <p className="leading-relaxed">
          By using our website, you agree to the terms of this privacy policy.
        </p>
      </section>

      {/* Footer */}
      <footer className="bg-gray-200 mt-12 pt-8">
        <div className="max-w-5xl mx-auto flex flex-wrap justify-between gap-8 border-b border-blue-600 pb-6">
          <div className="flex flex-col space-y-2">
            <img
              src="/images/wapda logo.png"
              alt="Wapda logo"
              className="h-24"
            />
            <p className="text-gray-700 text-sm leading-relaxed">
              Serving the Baral WAPDA community with reliable water and power
              services. Stay connected, informed, and supported — all in one
              place.
            </p>
          </div>
          <div>
            <h4 className="text-blue-600 font-semibold mb-3">Quick Links</h4>
            <ul className="space-y-2 text-gray-800">
              <li>
                <a href="privacyPolicy.html" className="hover:text-blue-600">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="copyright.html" className="hover:text-blue-600">
                  CopyRight
                </a>
              </li>
              <li>
                <a href="disclaimer.html" className="hover:text-blue-600">
                  Disclaimer
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="text-blue-600 font-semibold mb-3">Contact Us</h4>
            <div className="space-y-2 text-gray-800">
              <div className="flex items-center">
                <i className="fa fa-envelope text-blue-600 mr-2"></i>
                <p>example@gmail.com</p>
              </div>
              <div className="flex items-center">
                <i className="fa fa-phone text-blue-600 mr-2"></i>
                <p>xxxxxxxxxxxxxx</p>
              </div>
              <div className="flex items-center">
                <i className="fa fa-map-marker text-blue-600 mr-2"></i>
                <p>xxxxxxxxxxxxxxxxxxx</p>
              </div>
            </div>
          </div>
        </div>
        <div className="text-center text-gray-500 text-sm mt-6 pb-4 border-t border-blue-600">
          &copy; 2025 Baral WAPDA Community Portal. All rights reserved.
        </div>
      </footer>
    </div>
  );
};

export default PrivacyPolicyPage;
