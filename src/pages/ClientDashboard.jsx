import React from "react";
import {
  Home,
  User,
  Car,
  Zap,
  Wrench,
  Calendar,
  CreditCard,
  History,
  Star,
  AlertTriangle,
  Bell,
  Wifi,
  CheckCircle,
  AlertTriangle as WarningIcon,
  Megaphone,
  CreditCard as InvoiceIcon,
} from "lucide-react";

const ClientDashboard = () => {
  return (
    <div className="flex min-h-screen bg-gray-50 text-gray-800">
      
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r p-6">
        <div className="flex items-center gap-3 mb-10">
          <div className="bg-blue-600 text-white p-2 rounded-lg">
            <Zap size={18} />
          </div>
          <div>
            <h2 className="font-semibold text-lg">EcoCharge</h2>
            <p className="text-xs text-gray-400">SERVICE & FLEET</p>
          </div>
        </div>

        <nav className="space-y-2 text-sm">
          <SidebarItem icon={<Home size={18} />} label="Dashboard" active />
          <SidebarItem icon={<User size={18} />} label="Profile" />
          <SidebarItem icon={<Car size={18} />} label="Vehicles" />
          <SidebarItem icon={<Zap size={18} />} label="Charging" />
          <SidebarItem icon={<Car size={18} />} label="Car Wash" />
          <SidebarItem icon={<Wrench size={18} />} label="Maintenance" />
          <SidebarItem icon={<Calendar size={18} />} label="My Bookings" />
          <SidebarItem icon={<CreditCard size={18} />} label="Payments" />
          <div className="border-t my-4"></div>
          <SidebarItem icon={<History size={18} />} label="History" />
          <SidebarItem icon={<Star size={18} />} label="Reviews" />
          <SidebarItem icon={<AlertTriangle size={18} />} label="Complaints" />
        </nav>
      </aside>

      {/* Main */}
      <main className="flex-1 p-8">
        
        {/* Top Header */}
        <div className="flex justify-between items-center mb-8">
          <input
            type="text"
            placeholder="Search for chargers, services, or bookings..."
            className="w-96 bg-white border rounded-xl px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          <div className="flex items-center gap-6">
            <Bell className="text-gray-500" size={20} />
            <div className="text-right">
              <p className="font-medium">Alex Johnson</p>
              <p className="text-xs text-gray-400">Premium Member</p>
            </div>
            <div className="w-10 h-10 bg-orange-200 rounded-full"></div>
          </div>
        </div>

        {/* Welcome */}
        <div className="mb-6">
          <h1 className="text-2xl font-semibold mb-1">
            Welcome back, Alex!
          </h1>
          <p className="text-gray-500 text-sm">
            Here's what's happening with your fleet today.
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-6 mb-10">
          <StatCard title="Total Bookings" value="124" badge="+12%" />

          <HighlightedCard />

          <StatCard
            title="Total Vehicles"
            value="3"
            icon={<Wifi size={18} />}
          />
        </div>

        {/* Quick Actions */}
        <h2 className="font-semibold mb-4">Quick Actions</h2>
        <div className="grid grid-cols-3 gap-6 mb-10">
          <ActionCard icon={<Zap size={22} />} label="Book Charging" />
          <ActionCard icon={<Car size={22} />} label="Book Car Wash" />
          <ActionCard icon={<Wrench size={22} />} label="Book Maintenance" />
        </div>

        {/* History */}
        <div className="bg-white rounded-2xl p-6 shadow-sm">
          <div className="flex justify-between mb-4">
            <h2 className="font-semibold">Recent History</h2>
            <span className="text-blue-600 text-sm cursor-pointer">
              View All
            </span>
          </div>

          <table className="w-full text-sm">
            <thead className="text-gray-400 border-b">
              <tr>
                <th className="text-left py-3">Service</th>
                <th className="text-left py-3">Vehicle</th>
                <th className="text-left py-3">Date</th>
                <th className="text-left py-3">Amount</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              <HistoryRow
                dot="bg-green-500"
                service="Supercharging"
                vehicle="Tesla Model 3"
                date="Oct 24, 2023"
                amount="$22.40"
              />
              <HistoryRow
                dot="bg-blue-500"
                service="Full Valet Wash"
                vehicle="BMW i4"
                date="Oct 22, 2023"
                amount="$45.00"
              />
              <HistoryRow
                dot="bg-blue-500"
                service="Battery Check"
                vehicle="Audi e-tron"
                date="Oct 18, 2023"
                amount="$89.00"
              />
            </tbody>
          </table>
        </div>
      </main>

      {/* Right Panel */}
      <aside className="w-80 bg-white border-l p-6 flex flex-col justify-between">
        
        <div>
          <div className="flex justify-between items-center mb-6">
            <h2 className="font-semibold">Notifications</h2>
            <span className="bg-blue-100 text-blue-600 text-xs px-2 py-1 rounded-full">
              4 New
            </span>
          </div>

          <Notification
            icon={<CheckCircle size={18} className="text-green-500" />}
            title="Booking Confirmed"
            desc="Your maintenance for Audi e-tron is scheduled for Oct 28."
            time="2 HOURS AGO"
          />

          <Notification
            icon={<WarningIcon size={18} className="text-yellow-500" />}
            title="Battery Alert"
            desc="Tesla Model 3 reached 20% SoC."
            time="5 HOURS AGO"
          />

          <Notification
            icon={<Megaphone size={18} className="text-blue-500" />}
            title="Weekend Promo"
            desc="Get 20% off on all Premium Car Wash services."
            time="YESTERDAY"
          />

          <Notification
            icon={<InvoiceIcon size={18} className="text-blue-500" />}
            title="Invoice Paid"
            desc="Payment for invoice #EC-9821 was successful."
            time="OCT 24"
          />

          <div className="text-center mt-4 text-sm text-gray-500 cursor-pointer">
            Clear All Alerts
          </div>
        </div>

        {/* Pro Card */}
        <div className="bg-linear-to-r from-blue-600 to-blue-500 text-white rounded-2xl p-6 mt-6">
          <h3 className="font-semibold mb-2">EcoCharge Pro</h3>
          <p className="text-sm opacity-90 mb-4">
            Unlock priority charging slots and 15% discount on all valet services.
          </p>
          <button className="bg-white text-blue-600 px-4 py-2 rounded-full text-sm font-medium">
            Upgrade Now
          </button>
        </div>
      </aside>
    </div>
  );
};



/* Components */

const SidebarItem = ({ icon, label, active }) => (
  <div
    className={`flex items-center gap-3 px-3 py-2 rounded-lg cursor-pointer transition ${
      active
        ? "bg-blue-600 text-white"
        : "text-gray-600 hover:bg-gray-100"
    }`}
  >
    {icon}
    {label}
  </div>
);

const StatCard = ({ title, value, badge, icon }) => (
  <div className="bg-white rounded-2xl p-6 shadow-sm relative">
    {badge && (
      <span className="absolute right-4 top-4 text-xs bg-green-100 text-green-600 px-2 py-1 rounded-full">
        {badge}
      </span>
    )}
    {icon && <div className="mb-2">{icon}</div>}
    <p className="text-sm text-gray-400">{title}</p>
    <h3 className="text-2xl font-semibold mt-2">{value}</h3>
  </div>
);

const HighlightedCard = () => (
  <div className="bg-white rounded-2xl p-6 shadow-sm border-2 border-blue-500">
    <p className="text-sm text-gray-400">Upcoming Booking</p>
    <h3 className="text-lg font-semibold mt-2">
      Tomorrow, 10:00 AM
    </h3>
    <p className="text-sm text-blue-600 mt-1">
      Tesla Model 3 • Charging & Wash
    </p>
  </div>
);

const ActionCard = ({ icon, label }) => (
  <div className="bg-white rounded-2xl p-6 shadow-sm flex flex-col items-center hover:shadow-md transition">
    <div className="bg-blue-100 text-blue-600 p-3 rounded-full mb-3">
      {icon}
    </div>
    <p className="font-medium">{label}</p>
  </div>
);

const HistoryRow = ({ dot, service, vehicle, date, amount }) => (
  <tr>
    <td className="py-3 flex items-center gap-2">
      <span className={`w-2 h-2 rounded-full ${dot}`}></span>
      {service}
    </td>
    <td>{vehicle}</td>
    <td>{date}</td>
    <td>{amount}</td>
  </tr>
);

const Notification = ({ icon, title, desc, time }) => (
  <div className="flex gap-3 mb-5">
    {icon}
    <div>
      <p className="font-medium">{title}</p>
      <p className="text-sm text-gray-500">{desc}</p>
      <p className="text-xs text-gray-400 mt-1">{time}</p>
    </div>
  </div>
);

export default ClientDashboard;
