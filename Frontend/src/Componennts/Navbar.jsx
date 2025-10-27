import { useState, useEffect } from "react";
// MODIFICATION: Import useLocation to detect the current route
import { useLocation } from "react-router-dom";
import { Menu, X, ChevronDown, User, Shield, LogOut, Home } from "lucide-react";
import { useAuthStore } from "../../store/authStore";

export default function Navbar({ isLoggedIn = false, setOpenLogin }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // MODIFICATION: Get the current location and check if it's the home page
  const location = useLocation();
  const isHomePage = location.pathname === "/";

  const navLinks = [
    { name: "Home", href: "/", icon: Home },
    { name: "About", href: "/about" },
    { name: "Contact Us", href: "/contact" },
  ];

  const { authState, user, checkAuth, sendLogoutRequest } = useAuthStore();

  useEffect(() => {
    if (user) return;
    checkAuth();
  }, [checkAuth, user]);

  // MODIFICATION: This effect now handles the navbar's appearance based on the page and scroll position.
  useEffect(() => {
    // If we are not on the home page, force the scrolled state.
    if (!isHomePage) {
      setScrolled(true);
      return;
    }

    // If we are on the home page, apply the scroll listener.
    const handleScroll = () => {
      const isScrolled = window.scrollY > 20;
      setScrolled(isScrolled);
    };

    // Check scroll position on mount
    handleScroll();

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isHomePage]); // The effect re-runs if the user navigates between the home page and other pages.

  useEffect(() => {
    setMobileOpen(false);
    setProfileMenuOpen(false);
  }, [location.pathname]); // Close modals on route change

  return (
    <>
      {/* Main Navigation */}
      <nav className="fixed top-0 w-full z-50">
        {/* Background with smooth transition */}
        <div
          className={`absolute inset-0 transition-all duration-700 ease-out ${
            scrolled
              ? "bg-white/95 backdrop-blur-lg shadow-lg border-b border-white/20"
              : "bg-transparent"
          }`}
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div
            className={`flex justify-between items-center transition-all duration-500 ease-out ${
              scrolled ? "h-16" : "h-18"
            }`}
          >
            {/* Logo Section */}
            <div className="flex items-center space-x-3">
              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className={`lg:hidden p-2 rounded-lg transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-offset-1 ${
                  scrolled
                    ? "text-gray-700 hover:text-blue-600 focus:ring-blue-500"
                    : "text-white hover:text-blue-200 focus:ring-white/50"
                } hover:bg-white/20 hover:backdrop-blur-sm`}
                aria-label="Toggle menu"
              >
                {mobileOpen ? <X size={22} /> : <Menu size={22} />}
              </button>

              <div className="flex items-center space-x-3">
                <div
                  className={`transition-all duration-500 ease-out transform hover:scale-105 ${
                    scrolled
                      ? "w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-800 shadow-md"
                      : "w-10 h-10 bg-white/20 shadow-lg border border-white/30"
                  } rounded-xl flex items-center justify-center group`}
                >
                  <Shield
                    className={`transition-all duration-500 ${
                      scrolled ? "w-6 h-6 text-white" : "w-6 h-6 text-white"
                    }`}
                  />
                  <div className="absolute inset-0 rounded-xl bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 backdrop-blur-sm"></div>
                </div>

                <div className="flex flex-col">
                  <span
                    className={`font-bold tracking-tight transition-all duration-500 ${
                      scrolled
                        ? "text-xl text-gray-900"
                        : "text-xl text-white drop-shadow-md"
                    }`}
                  >
                    GovPortal
                  </span>
                  <span
                    className={`text-xs font-medium transition-all duration-500 ${
                      scrolled ? "text-gray-600" : "text-white/90"
                    }`}
                  >
                    Citizen Services
                  </span>
                </div>
              </div>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center space-x-1">
              {navLinks.map((link, index) => (
                <a
                  key={link.name}
                  href={link.href}
                  className={`relative px-4 py-2 font-semibold rounded-lg transition-all duration-300 transform hover:scale-105 group ${
                    scrolled
                      ? "text-gray-700 hover:text-blue-600"
                      : "text-white hover:text-blue-200"
                  }`}
                  style={{
                    transitionDelay: `${index * 30}ms`,
                  }}
                >
                  <span className="relative z-10">{link.name}</span>
                  <div
                    className={`absolute inset-0 rounded-lg opacity-0 group-hover:opacity-100 transition-all duration-300 ${
                      scrolled
                        ? "bg-gradient-to-r from-blue-50 to-indigo-50"
                        : "bg-white/20 backdrop-blur-sm"
                    }`}
                  ></div>
                  <div
                    className={`absolute bottom-1 left-1/2 transform -translate-x-1/2 h-0.5 transition-all duration-300 group-hover:w-6 w-0 ${
                      scrolled ? "bg-blue-600" : "bg-white"
                    }`}
                  ></div>
                </a>
              ))}
            </div>

            {/* User Section */}
            <div className="flex items-center space-x-3">
              {authState ? (
                <div className="relative">
                  <button
                    onClick={() => setProfileMenuOpen(!profileMenuOpen)}
                    className={`flex items-center space-x-2 px-3 py-2 rounded-lg transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-offset-1 group ${
                      scrolled ? "focus:ring-blue-500" : "focus:ring-white/50"
                    }`}
                    aria-expanded={profileMenuOpen}
                  >
                    <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white font-semibold text-sm shadow-md transform group-hover:scale-110 transition-transform duration-300">
                      {user?.name ? (
                        user.name.charAt(0).toUpperCase()
                      ) : (
                        <User size={16} />
                      )}
                    </div>

                    <ChevronDown
                      size={16}
                      className={`transition-all duration-300 transform ${
                        profileMenuOpen ? "rotate-180" : "rotate-0"
                      } ${scrolled ? "text-gray-500" : "text-white/90"}`}
                    />

                    <div
                      className={`absolute inset-0 rounded-lg opacity-0 group-hover:opacity-100 transition-all duration-300 ${
                        scrolled
                          ? "bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200/50"
                          : "bg-white/20 backdrop-blur-sm border border-white/30"
                      }`}
                    ></div>
                  </button>

                  {profileMenuOpen && (
                    <div className="absolute right-0 mt-2 w-56 bg-white/95 backdrop-blur-lg border border-gray-200/50 rounded-xl shadow-xl z-50 overflow-hidden">
                      <div className="px-4 py-3 bg-gradient-to-r from-blue-50/80 to-indigo-50/80 border-b border-gray-200/50">
                        <div className="flex items-center space-x-3">
                          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white font-semibold shadow-md">
                            {user?.name ? (
                              user.name.charAt(0).toUpperCase()
                            ) : (
                              <User size={18} />
                            )}
                          </div>
                          <div>
                            <div className="font-semibold text-gray-900">
                              {user?.name || "User Name"}
                            </div>
                            <div className="text-sm text-gray-600">
                              {user?.email || "user@email.com"}
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="py-1">
                        <a
                          href={`${user?.role || "user"}/dashboard`}
                          className="flex items-center px-4 py-3 text-gray-700 hover:bg-blue-50/80 hover:text-blue-700 transition-all duration-200"
                        >
                          <User size={18} className="mr-3" />
                          My Dashboard
                        </a>
                      </div>

                      <div className="border-t border-gray-200/50">
                        <button
                          className="w-full flex items-center px-4 py-3 text-red-600 hover:bg-red-50/80 hover:text-red-700 transition-all duration-200"
                          onClick={() => sendLogoutRequest()}
                        >
                          <LogOut size={18} className="mr-3" />
                          Sign Out
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <div className="flex items-center">
                  <button
                    onClick={() => setOpenLogin(true)}
                    className={`px-5 py-2 font-semibold rounded-lg transform hover:scale-105 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-1 group relative ${
                      scrolled
                        ? "bg-gradient-to-r from-blue-600 to-blue-700 text-white hover:from-blue-700 hover:to-blue-800 focus:ring-blue-500 shadow-md"
                        : "text-white focus:ring-white border border-white/50 hover:text-blue-800"
                    }`}
                  >
                    <span className="relative z-10">Login</span>
                    {!scrolled && (
                      <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-lg"></div>
                    )}
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        <div
          className={`lg:hidden fixed top-0 left-0 h-full w-80 bg-white/95 backdrop-blur-lg shadow-xl transform transition-all duration-400 ease-out z-50 border-r border-gray-200/50 ${
            mobileOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <div className="flex justify-between items-center px-6 py-4 border-b border-gray-200/50 bg-gradient-to-r from-blue-50/80 to-indigo-50/80">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-800 rounded-xl flex items-center justify-center shadow-md">
                <Shield className="w-6 h-6 text-white" />
              </div>
              <div>
                <span className="text-lg font-bold text-gray-900">
                  GovPortal
                </span>
                <div className="text-xs text-gray-600 font-medium">
                  Citizen Services
                </div>
              </div>
            </div>
            <button
              onClick={() => setMobileOpen(false)}
              className="p-2 rounded-lg text-gray-600 hover:text-blue-700 hover:bg-blue-50/80 transition-all duration-200"
            >
              <X size={22} />
            </button>
          </div>

          <div className="flex flex-col py-4 px-6 space-y-1">
            {navLinks.map((link, index) => (
              <a
                key={link.name}
                href={link.href}
                className="flex items-center py-3 px-4 rounded-lg font-medium text-gray-700 hover:text-blue-700 hover:bg-blue-50/80 transition-all duration-200 transform hover:translate-x-1"
                onClick={() => setMobileOpen(false)}
                style={{
                  transitionDelay: `${index * 50}ms`,
                }}
              >
                {link.icon && <link.icon size={18} className="mr-3" />}
                {link.name}
              </a>
            ))}
          </div>

          {!isLoggedIn && (
            <div className="px-6 py-4 border-t border-gray-200/50 space-y-3">
              <a
                href="/register"
                className="w-full block text-center px-4 py-3 text-blue-700 font-semibold border-2 border-blue-200 rounded-lg hover:bg-blue-50/80 transition-all duration-200"
              >
                Create Account
              </a>
              <a
                href="/login"
                className="w-full block text-center px-4 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white font-semibold rounded-lg hover:from-blue-700 hover:to-blue-800 transition-all duration-200 shadow-md"
              >
                Sign In
              </a>
            </div>
          )}

          {isLoggedIn && (
            <div className="px-6 py-4 border-t border-gray-200/50">
              <div className="flex items-center space-x-3 mb-4 p-3 bg-gradient-to-r from-blue-50/80 to-indigo-50/80 rounded-lg">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white font-semibold shadow-md">
                  {user?.name ? (
                    user.name.charAt(0).toUpperCase()
                  ) : (
                    <User size={18} />
                  )}
                </div>
                <div>
                  <div className="font-semibold text-gray-900">
                    {user?.name || "User Name"}
                  </div>
                  <div className="text-sm text-gray-600">
                    {user?.email || "user@email.com"}
                  </div>
                </div>
              </div>

              <div className="space-y-1">
                <a
                  href="/dashboard"
                  className="flex items-center w-full py-3 px-4 rounded-lg text-gray-700 hover:text-blue-700 hover:bg-blue-50/80 transition-all duration-200 transform hover:translate-x-1"
                >
                  <User size={18} className="mr-3" />
                  Dashboard
                </a>
                <button
                  className="flex items-center w-full py-3 px-4 rounded-lg text-red-600 hover:bg-red-50/80 hover:text-red-700 transition-all duration-200 transform hover:translate-x-1"
                  onClick={() => {
                    alert("Logged out");
                    setMobileOpen(false);
                  }}
                >
                  <LogOut size={18} className="mr-3" />
                  Sign Out
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Mobile Overlay */}
        {mobileOpen && (
          <div
            onClick={() => setMobileOpen(false)}
            className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40 lg:hidden transition-all duration-400"
          ></div>
        )}
      </nav>
    </>
  );
}
