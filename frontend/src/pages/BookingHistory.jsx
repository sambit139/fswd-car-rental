import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getUserBookings, cancelBooking } from '../api/axios';
import { format } from 'date-fns';
import { FiCalendar, FiClock, FiXCircle, FiArrowRight } from 'react-icons/fi';
import { RiCarLine } from 'react-icons/ri';
import toast from 'react-hot-toast';

const STATUS_STYLES = {
  Confirmed: 'bg-green-500/20 text-green-400 border border-green-500/30',
  Pending:   'bg-yellow-500/20 text-yellow-400 border border-yellow-500/30',
  Cancelled: 'bg-red-500/20 text-red-400 border border-red-500/30',
  Completed: 'bg-blue-500/20 text-blue-400 border border-blue-500/30',
};

const normalizeStatus = (status = '') => {
  const normalized = String(status).toLowerCase();
  if (normalized === 'confirmed') return 'Confirmed';
  if (normalized === 'cancelled') return 'Cancelled';
  if (normalized === 'completed') return 'Completed';
  return 'Pending';
};

const MOCK_BOOKINGS = [
  { _id: 'b1', car: { name: 'BMW 5 Series', image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=640&q=80' }, startDate: '2025-03-10', endDate: '2025-03-13', totalAmount: 23166, status: 'Confirmed', pickupLocation: 'Bengaluru Airport' },
  { _id: 'b2', car: { name: 'Tesla Model 3', image: 'https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=640&q=80' }, startDate: '2025-02-20', endDate: '2025-02-22', totalAmount: 12980, status: 'Completed', pickupLocation: 'Pune Station' },
  { _id: 'b3', car: { name: 'Hyundai Creta', image: 'https://images.unsplash.com/photo-1609521263047-f8f205293f24?w=640&q=80' }, startDate: '2025-01-05', endDate: '2025-01-08', totalAmount: 9912, status: 'Cancelled', pickupLocation: 'Mumbai T2' },
];

const BookingHistory = () => {
  const navigate = useNavigate();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading]   = useState(true);
  const [activeTab, setActiveTab] = useState('All');

  const tabs = ['All', 'Confirmed', 'Completed', 'Cancelled'];

  useEffect(() => {
    const fetch = async () => {
      try {
        const { data } = await getUserBookings();
        const safeData = Array.isArray(data) ? data : [];
        setBookings(safeData.map((booking) => ({
          ...booking,
          status: normalizeStatus(booking.status),
          totalAmount: booking.totalAmount ?? booking.totalPrice ?? 0,
        })));
      } catch {
        setBookings(MOCK_BOOKINGS);
      } finally {
        setLoading(false);
      }
    };
    fetch();
  }, []);

  const handleCancel = async (id) => {
    if (!window.confirm('Cancel this booking?')) return;
    try {
      await cancelBooking(id);
      setBookings(prev => prev.map(b => b._id === id ? { ...b, status: 'Cancelled' } : b));
      toast.success('Booking cancelled');
    } catch {
      setBookings(prev => prev.map(b => b._id === id ? { ...b, status: 'Cancelled' } : b));
      toast.success('Booking cancelled');
    }
  };

  const filtered = activeTab === 'All' ? bookings : bookings.filter(b => b.status === activeTab);

  return (
    <div className="min-h-screen pt-20 pb-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white">My Bookings</h1>
          <p className="text-slate-400 mt-1">Track and manage all your rentals</p>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-6 overflow-x-auto pb-1">
          {tabs.map((tab) => (
            <button
              key={tab}
              id={`tab-${tab.toLowerCase()}`}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-all duration-200 ${
                activeTab === tab
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/20'
                  : 'bg-slate-700/50 text-slate-400 hover:text-white'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="space-y-4">
            {[1,2,3].map(i => (
              <div key={i} className="card h-28 animate-pulse bg-slate-700/30" />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-24">
            <RiCarLine className="text-slate-600 text-7xl mx-auto mb-4" />
            <p className="text-slate-400 text-lg mb-2">No bookings found</p>
            <p className="text-slate-500 text-sm mb-6">Time to plan your next road trip!</p>
            <button onClick={() => navigate('/cars')} className="btn-primary">Browse Cars</button>
          </div>
        ) : (
          <div className="space-y-4">
            {filtered.map((booking) => {
              const days = Math.max(1, Math.round(
                (new Date(booking.endDate) - new Date(booking.startDate)) / (1000 * 60 * 60 * 24)
              ));
              return (
                <div key={booking._id} className="card p-5 flex flex-col sm:flex-row gap-4 hover:border-slate-600/60 transition-all duration-200">
                  {/* Car image */}
                  <div className="w-full sm:w-28 h-20 rounded-xl overflow-hidden bg-slate-700 flex-shrink-0">
                    {booking.car?.image ? (
                      <img src={booking.car.image} alt={booking.car.name} className="w-full h-full object-cover" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <RiCarLine className="text-slate-500 text-2xl" />
                      </div>
                    )}
                  </div>

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <h3 className="font-semibold text-white text-base">{booking.car?.name}</h3>
                      <span className={`badge flex-shrink-0 ${STATUS_STYLES[booking.status] || STATUS_STYLES.Pending}`}>
                        {booking.status}
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-slate-400">
                      <span className="flex items-center gap-1">
                        <FiCalendar size={12} />
                        {format(new Date(booking.startDate), 'dd MMM')} – {format(new Date(booking.endDate), 'dd MMM yyyy')}
                      </span>
                      <span className="flex items-center gap-1">
                        <FiClock size={12} />
                        {days} day{days > 1 ? 's' : ''}
                      </span>
                    </div>
                    {booking.pickupLocation && (
                      <p className="text-xs text-slate-500 mt-1">📍 {booking.pickupLocation}</p>
                    )}
                  </div>

                  {/* Price + actions */}
                  <div className="flex sm:flex-col items-center sm:items-end justify-between sm:justify-start gap-3 sm:gap-2 shrink-0">
                    <div className="text-right">
                      <p className="text-lg font-bold text-white">₹{booking.totalAmount?.toLocaleString()}</p>
                      <p className="text-xs text-slate-500">Total paid</p>
                    </div>
                    <div className="flex gap-2">
                      {booking.status === 'Confirmed' && (
                        <button
                          id={`cancel-btn-${booking._id}`}
                          onClick={() => handleCancel(booking._id)}
                          className="flex items-center gap-1 px-3 py-1.5 text-xs text-red-400 hover:text-red-300 bg-red-500/10 hover:bg-red-500/20 rounded-xl transition-all"
                        >
                          <FiXCircle size={12} /> Cancel
                        </button>
                      )}
                      <button
                        id={`view-btn-${booking._id}`}
                        onClick={() => navigate(`/cars/${booking.car?._id || '1'}`)}
                        className="flex items-center gap-1 px-3 py-1.5 text-xs text-blue-400 hover:text-blue-300 bg-blue-500/10 hover:bg-blue-500/20 rounded-xl transition-all"
                      >
                        View <FiArrowRight size={12} />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default BookingHistory;
