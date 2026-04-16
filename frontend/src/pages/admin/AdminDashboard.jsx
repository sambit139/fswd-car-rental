import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getCars, getAllBookings } from '../../api/axios';
import { FiTrendingUp, FiCalendar, FiUsers, FiDollarSign, FiPlus, FiArrowRight } from 'react-icons/fi';
import { RiCarLine } from 'react-icons/ri';

const MOCK_STATS = {
  totalCars:   9,
  activeCars:  8,
  bookings:    47,
  revenue:     284200,
  newUsers:    12,
};

const RECENT_BOOKINGS = [
  { id: 'b1', user: 'Aarav Shah',   car: 'BMW 5 Series',    amount: 23166, status: 'Confirmed', date: '2025-04-12' },
  { id: 'b2', user: 'Priya Mehta',  car: 'Tesla Model 3',   amount: 12980, status: 'Completed', date: '2025-04-11' },
  { id: 'b3', user: 'Rahul Gupta',  car: 'Toyota Fortuner', amount: 14756, status: 'Pending',   date: '2025-04-10' },
  { id: 'b4', user: 'Sana Qureshi', car: 'Honda City',      amount: 6354,  status: 'Cancelled', date: '2025-04-09' },
];

const STATUS_STYLES = {
  Confirmed: 'bg-green-500/20 text-green-400',
  Completed: 'bg-blue-500/20 text-blue-400',
  Pending:   'bg-yellow-500/20 text-yellow-400',
  Cancelled: 'bg-red-500/20 text-red-400',
};

const AdminDashboard = () => {
  const [stats, setStats] = useState(MOCK_STATS);

  useEffect(() => {
    const loadStats = async () => {
      try {
        const [carsRes, bookingsRes] = await Promise.all([getCars(), getAllBookings()]);
        const cars     = carsRes.data?.cars || carsRes.data || [];
        const bookings = bookingsRes.data || [];
        const revenue  = bookings.reduce((s, b) => s + (b.totalAmount ?? b.totalPrice ?? 0), 0);
        setStats({
          totalCars:  cars.length,
          activeCars: cars.filter(c => c.available).length,
          bookings:   bookings.length,
          revenue,
          newUsers:   12,
        });
      } catch {
        // keep mock
      }
    };
    loadStats();
  }, []);

  const statCards = [
    { label: 'Total Cars',      value: stats.totalCars,               icon: RiCarLine,      color: 'from-blue-600 to-blue-700',   sub: `${stats.activeCars} available` },
    { label: 'Total Bookings',  value: stats.bookings,                 icon: FiCalendar,     color: 'from-purple-600 to-purple-700', sub: 'This month' },
    { label: 'New Users',       value: stats.newUsers,                 icon: FiUsers,        color: 'from-cyan-600 to-cyan-700',   sub: 'This week' },
    { label: 'Total Revenue',   value: `₹${Math.round(stats.revenue / 1000)}K`, icon: FiDollarSign, color: 'from-emerald-600 to-emerald-700', sub: 'All time' },
  ];

  return (
    <div className="min-h-screen pt-20 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-white">Admin Dashboard</h1>
            <p className="text-slate-400 mt-1">Manage your fleet and bookings</p>
          </div>
          <Link id="admin-add-car-btn" to="/admin/cars/new" className="btn-primary flex items-center gap-2">
            <FiPlus /> Add Car
          </Link>
        </div>

        {/* Stat cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
          {statCards.map(({ label, value, icon: Icon, color, sub }) => (
            <div key={label} className="card p-5 hover:border-slate-600/60 transition-all duration-200">
              <div className="flex items-start justify-between mb-3">
                <div className={`w-10 h-10 bg-gradient-to-br ${color} rounded-xl flex items-center justify-center shadow-lg`}>
                  <Icon className="text-white" size={20} />
                </div>
                <FiTrendingUp className="text-green-400" size={16} />
              </div>
              <p className="text-3xl font-bold text-white mb-1">{value}</p>
              <p className="text-sm font-medium text-slate-300">{label}</p>
              <p className="text-xs text-slate-500 mt-0.5">{sub}</p>
            </div>
          ))}
        </div>

        {/* Quick links */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
          <Link to="/admin/cars" className="card p-5 flex items-center justify-between hover:border-blue-500/40 group transition-all duration-200">
            <div className="flex items-center gap-3">
              <RiCarLine className="text-blue-400" size={24} />
              <div>
                <p className="font-semibold text-white">Manage Cars</p>
                <p className="text-xs text-slate-400">Add, edit or remove vehicles</p>
              </div>
            </div>
            <FiArrowRight className="text-slate-500 group-hover:text-blue-400 group-hover:translate-x-1 transition-all" />
          </Link>
          <Link to="/bookings" className="card p-5 flex items-center justify-between hover:border-purple-500/40 group transition-all duration-200">
            <div className="flex items-center gap-3">
              <FiCalendar className="text-purple-400" size={24} />
              <div>
                <p className="font-semibold text-white">All Bookings</p>
                <p className="text-xs text-slate-400">View and manage all reservations</p>
              </div>
            </div>
            <FiArrowRight className="text-slate-500 group-hover:text-purple-400 group-hover:translate-x-1 transition-all" />
          </Link>
        </div>

        {/* Recent bookings */}
        <div className="card overflow-hidden">
          <div className="flex items-center justify-between px-6 py-4 border-b border-slate-700/50">
            <h2 className="text-base font-semibold text-white">Recent Bookings</h2>
            <Link to="/bookings" className="text-xs text-blue-400 hover:text-blue-300 flex items-center gap-1">
              View all <FiArrowRight size={12} />
            </Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-slate-700/30">
                <tr>
                  {['User', 'Car', 'Amount', 'Date', 'Status'].map(h => (
                    <th key={h} className="px-6 py-3 text-left text-xs font-semibold text-slate-400 uppercase tracking-wide">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-700/30">
                {RECENT_BOOKINGS.map((b) => (
                  <tr key={b.id} className="hover:bg-slate-700/20 transition-colors">
                    <td className="px-6 py-4 font-medium text-white">{b.user}</td>
                    <td className="px-6 py-4 text-slate-400">{b.car}</td>
                    <td className="px-6 py-4 text-white font-medium">₹{b.amount.toLocaleString()}</td>
                    <td className="px-6 py-4 text-slate-400">{b.date}</td>
                    <td className="px-6 py-4">
                      <span className={`badge ${STATUS_STYLES[b.status]}`}>{b.status}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
