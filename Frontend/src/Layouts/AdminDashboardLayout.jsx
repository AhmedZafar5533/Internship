import React, { useState, useRef, useEffect } from "react";
import {
  Menu,
  X,
  Home,
  Users,
  UserPlus,
  ChevronDown,
  ChevronRight,
  LogOut,
  Shield,
  Clock,
  CheckCircle,
  Megaphone,
  Clipboard,
  Newspaper,
  PlusCircle,
  MessagesSquare,
} from "lucide-react";
import { Link, Outlet, useLocation } from "react-router-dom";

const DashboardLayout = ({ mainRef }) => {
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(window.innerWidth >= 768);
  const [expandedMenus, setExpandedMenus] = useState(["users"]);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

  // Sync with route instead of local state
  const currentPage = location.pathname;

  useEffect(() => {
    const handleResize = () => {
      const mobile = window.innerWidth < 768;
      setIsMobile(mobile);
      setSidebarOpen(!mobile);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const toggleSidebar = () => setSidebarOpen(!sidebarOpen);

  const toggleMenu = (menuId) => {
    if (!sidebarOpen && isMobile) {
      setSidebarOpen(true);
      setExpandedMenus([menuId]);
      return;
    }
    setExpandedMenus((prev) =>
      prev.includes(menuId)
        ? prev.filter((id) => id !== menuId)
        : [...prev, menuId]
    );
  };

  const menuItems = [
    {
      id: "dashboard",
      label: "Dashboard",
      icon: Home,
      path: "/admin/dashboard",
    },
    {
      id: "users",
      label: "User Management",
      icon: Users,
      hasSubmenu: true,
      submenu: [
        {
          id: "user-list",
          label: "View Users",
          icon: Users,
          path: "/admin/dashboard/view/users-list",
        },
        {
          id: "user-add",
          label: "Add Users",
          icon: UserPlus,
          path: "/admin/dashboard/add/users",
        },
      ],
    },
    {
      id: "complaints",
      label: "Complaint Management",
      icon: Clipboard,
      hasSubmenu: true,
      submenu: [
        {
          id: "pending-complaints",
          label: "Pending Complaints",
          icon: Clock,
          path: "/admin/dashboard/view/pending-complaints",
        },
        {
          id: "completed-complaints",
          label: "Completed Complaints",
          icon: CheckCircle,
          path: "/admin/dashboard/view/completed-complaints",
        },
      ],
    },
    {
      id: "announcements",
      label: "Announcements",
      icon: Megaphone,
      hasSubmenu: true,
      submenu: [
        {
          id: "announcements-list",
          label: "View Announcements",
          icon: Newspaper,
          path: "/admin/dashboard/view/announcements-list",
        },
        {
          id: "announcements-add",
          label: "Add Announcements",
          icon: PlusCircle,
          path: "/admin/dashboard/add/announcements",
        },
      ],
    },
    {
      id: "messages",
      label: "Messages",
      icon: MessagesSquare,
      path: "/admin/dashboard/view/messages",
    },
  ];

  const useAutoHeight = (isOpen) => {
    const ref = useRef(null);
    const [height, setHeight] = useState(isOpen ? "auto" : "0px");
    useEffect(() => {
      if (ref.current)
        setHeight(isOpen ? `${ref.current.scrollHeight}px` : "0px");
    }, [isOpen, ref.current?.scrollHeight]);
    return [ref, height];
  };

  // Get breadcrumb labels based on current page
  const getBreadcrumbs = () => {
    for (let item of menuItems) {
      if (item.path === currentPage) return [item.label];
      if (item.hasSubmenu) {
        for (let sub of item.submenu) {
          if (sub.path === currentPage) return [item.label, sub.label];
        }
      }
    }
    return ["Dashboard"];
  };

  const breadcrumbs = getBreadcrumbs();

  return (
    <div className="h-screen flex bg-gray-50 relative">
      {isMobile && sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 "
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <aside
        className={`bg-white border-r border-gray-200 flex flex-col transition-all duration-300
          ${
            isMobile
              ? `fixed top-0 left-0 h-full z-50 transform ${
                  sidebarOpen ? "translate-x-0" : "-translate-x-full"
                } w-64`
              : `${sidebarOpen ? "w-64" : "w-20"}`
          }
        `}
      >
        <div className="flex items-center p-4">
          <div className="bg-blue-600 p-2 rounded-lg flex-shrink-0">
            <Shield
              className={`text-white ${sidebarOpen ? "h-6 w-6" : "h-8 w-8"}`}
            />
          </div>
          {sidebarOpen && (
            <div className="ml-3">
              <h1 className="font-bold text-gray-900">Gov Portal</h1>
              <p className="text-xs text-gray-600">Management System</p>
            </div>
          )}
        </div>

        <nav className="flex-1 px-2 py-4 space-y-2 overflow-y-auto">
          {menuItems.map((item) => {
            const [submenuRef, submenuHeight] = useAutoHeight(
              expandedMenus.includes(item.id)
            );
            return (
              <div key={item.id}>
                {item.hasSubmenu ? (
                  <button
                    onClick={() => toggleMenu(item.id)}
                    className="flex items-center w-full text-sm font-medium rounded-lg transition-colors px-3 py-2"
                  >
                    <item.icon
                      className={`transition-all duration-300 ${
                        sidebarOpen ? "h-5 w-5 mr-3" : "h-6 w-6 mx-auto"
                      }`}
                    />
                    {sidebarOpen && (
                      <>
                        <span className="flex-1 text-left">{item.label}</span>
                        {expandedMenus.includes(item.id) ? (
                          <ChevronDown className="h-4 w-4" />
                        ) : (
                          <ChevronRight className="h-4 w-4" />
                        )}
                      </>
                    )}
                  </button>
                ) : (
                  <Link to={item.path}>
                    <button
                      className={`flex items-center w-full text-sm font-medium rounded-lg transition-colors px-3 py-2 ${
                        currentPage === item.path
                          ? "bg-blue-50 text-blue-700 border border-blue-200"
                          : "text-gray-700 hover:bg-gray-50"
                      }`}
                    >
                      <item.icon
                        className={`transition-all duration-300 ${
                          sidebarOpen ? "h-5 w-5 mr-3" : "h-6 w-6 mx-auto"
                        }`}
                      />
                      {sidebarOpen && <span>{item.label}</span>}
                    </button>
                  </Link>
                )}

                {item.hasSubmenu && sidebarOpen && (
                  <div
                    ref={submenuRef}
                    style={{ maxHeight: submenuHeight }}
                    className="overflow-hidden transition-all duration-300 ml-6 mt-2 space-y-1"
                  >
                    {item.submenu.map((sub) => (
                      <Link key={sub.id} to={sub.path}>
                        <button
                          className={`flex items-center w-full px-3 py-2 text-sm rounded-lg transition-colors ${
                            currentPage === sub.path
                              ? "bg-blue-50 text-blue-700 border border-blue-200"
                              : "text-gray-600 hover:bg-gray-50"
                          }`}
                        >
                          <sub.icon className="h-4 w-4 mr-3" />
                          {sub.label}
                        </button>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        <div className="p-4 border-t border-gray-200">
          <button className="flex items-center w-full px-3 py-2 text-sm font-medium text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
            <LogOut
              className={`transition-all duration-300 ${
                sidebarOpen ? "h-5 w-5 mr-3" : "h-6 w-6 mx-auto"
              }`}
            />
            {sidebarOpen && <span>Sign Out</span>}
          </button>
        </div>
      </aside>

      <div className="flex-1 flex flex-col min-w-0">
        <header className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <button
              onClick={toggleSidebar}
              className="p-2 rounded-lg text-gray-500 hover:bg-gray-100 transition-colors"
            >
              {sidebarOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
            {!sidebarOpen && (
              <div className="flex items-center">
                <Shield className="text-blue-600 h-6 w-6 mr-2" />
                <span className="font-bold text-gray-900 ">Gov Portal</span>
              </div>
            )}
            {/* Breadcrumbs */}
            <div className="px-6 py-3">
              <nav className="text-sm text-gray-500 flex items-center space-x-1">
                {breadcrumbs.map((crumb, idx) => (
                  <span key={idx} className="flex items-center">
                    {idx > 0 && <span className="mx-2">/</span>}
                    <span className="text-gray-700 font-medium">{crumb}</span>
                  </span>
                ))}
              </nav>
            </div>
          </div>
        </header>

        <main ref={mainRef} className="p-3 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
