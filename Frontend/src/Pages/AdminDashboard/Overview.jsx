import {
  Users,
  Clock,
  UserPlus,
  Megaphone,
  CheckCircle,
  MessagesSquare,
} from "lucide-react";

export const DashboardOverview = () => {
  const stats = [
    {
      label: "Total Users",
      value: 2847,
      icon: Users,
      bg: "bg-blue-100",
      color: "text-blue-600",
    },
    {
      label: "Pending Complaints",
      value: 42,
      icon: Clock,
      bg: "bg-yellow-100",
      color: "text-yellow-600",
      subColor: "text-red-500",
    },
    {
      label: "Announcements",
      value: 8,
      icon: Megaphone,
      bg: "bg-purple-100",
      color: "text-purple-600",
    },
    {
      label: "Completed Complaints",
      value: 120,
      icon: CheckCircle,
      bg: "bg-green-100",
      color: "text-green-600",
    },
    {
      label: "New Messages",
      value: 15,
      icon: MessagesSquare,
      bg: "bg-pink-100",
      color: "text-pink-600",
    },
  ];

  return (
    <div className="space-y-8">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
        {stats.map((stat, i) => (
          <div
            key={i}
            className="bg-white rounded-xl shadow-md p-6 hover:shadow-xl transition-shadow"
          >
            <div className="flex items-center">
              <div className={`${stat.bg} p-3 rounded-lg`}>
                <stat.icon className={`h-6 w-6 ${stat.color}`} />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">
                  {stat.label}
                </p>
                <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                {stat.sub && (
                  <p className={`${stat.subColor} text-sm mt-1`}>{stat.sub}</p>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div>
        <h2 className="text-lg font-semibold text-gray-800 mb-4">
          Quick Actions
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <button className="flex items-center p-4 bg-gradient-to-r from-blue-50 to-blue-100 border border-blue-200 rounded-xl hover:scale-105 transform transition-all">
            <UserPlus className="h-6 w-6 text-blue-600 mr-3" />
            <span className="font-medium text-blue-900">Add New User</span>
          </button>
          <button className="flex items-center p-4 bg-gradient-to-r from-green-50 to-green-100 border border-green-200 rounded-xl hover:scale-105 transform transition-all">
            <Users className="h-6 w-6 text-green-600 mr-3" />
            <span className="font-medium text-green-900">View Users</span>
          </button>
          <button className="flex items-center p-4 bg-gradient-to-r from-yellow-50 to-yellow-100 border border-yellow-200 rounded-xl hover:scale-105 transform transition-all">
            <Clock className="h-6 w-6 text-yellow-600 mr-3" />
            <span className="font-medium text-yellow-900">
              Pending Complaints
            </span>
          </button>
          <button className="flex items-center p-4 bg-gradient-to-r from-purple-50 to-purple-100 border border-purple-200 rounded-xl hover:scale-105 transform transition-all">
            <Megaphone className="h-6 w-6 text-purple-600 mr-3" />
            <span className="font-medium text-purple-900">
              Add Announcement
            </span>
          </button>
        </div>
      </div>
    </div>
  );
};
