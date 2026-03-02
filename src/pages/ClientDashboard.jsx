import {
  Home,
  User,
  Truck,
  Zap,
  Droplets,
  Wrench,
  Calendar,
  CreditCard,
  Clock,
  Star,
  AlertTriangle,
  Bell,
  Search
} from "lucide-react";

export default function ClientDashboard() {
  return (
    <div className="min-h-screen bg-gray-100 flex">

      {/* SIDEBAR */}
      <aside className="hidden lg:flex flex-col w-64 bg-white border-r border-gray-200 p-6">
        <div>
          <h1 className="text-xl font-bold text-gray-800">EcoCharge</h1>
          <p className="text-xs text-gray-400 tracking-widest">SERVICE & FLEET</p>
        </div>

        <nav className="mt-10 space-y-2 text-sm">
          <SidebarItem icon={<Home size={18} />} label="Dashboard" active />
          <SidebarItem icon={<User size={18} />} label="Profile" />
          <SidebarItem icon={<Truck size={18} />} label="Vehicles" />
          <SidebarItem icon={<Zap size={18} />} label="Charging" />
          <SidebarItem icon={<Droplets size={18} />} label="Car Wash" />
          <SidebarItem icon={<Wrench size={18} />} label="Maintenance" />
          <SidebarItem icon={<Calendar size={18} />} label="My Bookings" />
          <SidebarItem icon={<CreditCard size={18} />} label="Payments" />
          <SidebarItem icon={<Clock size={18} />} label="History" />
          <SidebarItem icon={<Star size={18} />} label="Reviews" />
          <SidebarItem icon={<AlertTriangle size={18} />} label="Complaints" />
        </nav>
      </aside>

      {/* MAIN CONTENT */}
      <main className="flex-1 p-4 md:p-8">

        {/* HEADER */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
          <div className="relative w-full md:w-1/2">
            <Search className="absolute left-4 top-3.5 text-gray-400" size={18} />
            <input
              type="text"
              placeholder="Search for chargers, services, or bookings..."
              className="w-full pl-12 pr-4 py-3 rounded-full border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
            />
          </div>

          <div className="flex items-center gap-4">
            <Bell className="text-gray-600" size={20} />
            <div className="flex items-center gap-2">
              <div>
                <p className="text-sm font-semibold">Alex Johnson</p>
                <p className="text-xs text-gray-400">Premium Member</p>
              </div>
              <div className="w-10 h-10 bg-orange-200 rounded-full" />
            </div>
          </div>
        </div>

        {/* WELCOME */}
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-gray-800">
            Welcome back, Alex!
          </h2>
          <p className="text-gray-500 mt-1">
            Here's what's happening with your fleet today.
          </p>
        </div>

        {/* STATS */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 mb-8">

          <div className="bg-white p-6 rounded-2xl shadow-sm">
            <div className="flex justify-between items-start mb-4">
              <div className="w-10 h-10 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center">
                <Calendar size={18} />
              </div>
              <span className="text-xs bg-green-100 text-green-600 px-3 py-1 rounded-full">
                +12%
              </span>
            </div>
            <p className="text-gray-500 text-sm">Total Bookings</p>
            <h3 className="text-3xl font-bold mt-1">124</h3>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-sm border-2 border-blue-500">
            <div className="w-10 h-10 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center mb-4">
              <Zap size={18} />
            </div>
            <p className="text-gray-500 text-sm">Upcoming Booking</p>
            <h3 className="text-lg font-bold mt-1">
              Tomorrow, 10:00 AM
            </h3>
            <p className="text-blue-600 text-sm mt-2">
              Tesla Model 3 • Charging & Wash
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-sm">
            <div className="w-10 h-10 bg-gray-100 text-gray-600 rounded-xl flex items-center justify-center mb-4">
              <Truck size={18} />
            </div>
            <p className="text-gray-500 text-sm">Total Vehicles</p>
            <h3 className="text-3xl font-bold mt-1">3</h3>
          </div>
        </div>

      </main>
    </div>
  );
}

/* Reusable Components */

function SidebarItem({ icon, label, active }) {
  return (
    <div
      className={`flex items-center gap-3 px-4 py-2 rounded-lg cursor-pointer transition 
      ${active ? "bg-blue-600 text-white" : "text-gray-600 hover:bg-gray-100"}`}
    >
      {icon}
      {label}
    </div>
  );
}