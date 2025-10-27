import React from "react";

const AboutPage = () => {
  return (
    <div className="font-sans text-gray-800">
      {/* Hero Section */}
      <section
        className="relative h-[50vh] bg-cover bg-center"
        style={{ backgroundImage: `url('/images/project2.jpg')` }}
      >
        <div className="absolute inset-0 bg-black bg-opacity-60 flex items-center justify-center">
          <h2 className="text-white text-4xl md:text-5xl font-bold">
            About Us
          </h2>
        </div>
      </section>

      {/* Content Section */}
      <section className="max-w-5xl mx-auto bg-gray-100 rounded-xl shadow-lg p-8 -mt-16 relative z-10">
        <h3 className="text-2xl text-blue-600 font-semibold mb-4">
          About the Baral WAPDA Community Portal
        </h3>
        <p className="mb-6 leading-relaxed">
          The Baral WAPDA Community Portal is a dedicated digital platform
          created exclusively for the residents of Mangla WAPDA Colony. It is
          designed to make it easier for our community members to submit
          utility-related complaints, share valuable suggestions, and provide
          constructive feedback directly to the relevant WAPDA departments
          without the hassle of lengthy paperwork or physical visits.
        </p>
        <p className="mb-6 leading-relaxed">
          Our team understands the challenges that residents face when trying to
          get their concerns addressed in a timely manner. This portal serves as
          a single, centralized point of contact where your issues can be
          recorded, monitored, and resolved efficiently.
        </p>

        <h3 className="text-2xl text-blue-600 font-semibold mb-4">
          Our Mission
        </h3>
        <p className="mb-6 leading-relaxed">
          Our mission is simple yet powerful: to create a faster, more
          transparent, and more accessible way for Mangla WAPDA residents to
          communicate with service departments. We believe that when residents
          have a clear and reliable channel to voice their concerns, the entire
          community benefits.
        </p>
        <p className="mb-6 leading-relaxed">
          We are committed to bridging the gap between the people and the
          services they depend on daily. Whether it’s about improving
          electricity distribution, enhancing water supply systems, or resolving
          maintenance issues, we work with dedication to ensure that every
          resident’s voice is heard and acted upon.
        </p>

        <h3 className="text-2xl text-blue-600 font-semibold mb-4">
          What We Offer
        </h3>
        <p className="mb-4 leading-relaxed">
          This platform goes beyond just complaint registration — it empowers
          residents with tools and features that make interaction with WAPDA
          departments smoother and more effective. You can:
        </p>
        <ul className="list-disc list-inside mb-6 space-y-2">
          <li>Submit complaints quickly and securely from anywhere.</li>
          <li>
            Track the status of your complaint in real-time and receive timely
            updates.
          </li>
          <li>Access historical records of your submissions for reference.</li>
          <li>
            Share feedback and suggestions to help improve community facilities.
          </li>
        </ul>
        <p className="mb-6 leading-relaxed">
          From electricity outages to water supply disruptions, faulty
          streetlights to sanitation concerns, our system covers a wide range of
          community service areas so that no issue goes unnoticed.
        </p>

        <h3 className="text-2xl text-blue-600 font-semibold mb-4">
          Key Benefits
        </h3>
        <ul className="list-disc list-inside mb-6 space-y-2">
          <li>
            <strong>Speed:</strong> No more waiting in queues — submit your
            concern instantly.
          </li>
          <li>
            <strong>Transparency:</strong> View every step of the complaint
            resolution process.
          </li>
          <li>
            <strong>Accessibility:</strong> Easy to use for all age groups,
            anytime, anywhere.
          </li>
          <li>
            <strong>Accountability:</strong> Complaints are routed directly to
            the concerned department for action.
          </li>
        </ul>

        <h3 className="text-2xl text-blue-600 font-semibold mb-4">
          Together for a Better Community
        </h3>
        <p className="mb-6 leading-relaxed">
          We believe that a strong community is built on active participation,
          open communication, and mutual respect. Every complaint, suggestion,
          and piece of feedback is a building block towards a more efficient and
          responsive WAPDA service.
        </p>
        <p className="leading-relaxed">
          By working together, residents and WAPDA departments can create a
          living environment that is safer, more reliable, and better connected.
          This portal is not just a tool — it’s a partnership between the
          community and the services it depends on.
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

export default AboutPage;
