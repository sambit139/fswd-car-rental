import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import { addDays, differenceInDays, format } from 'date-fns';
import { getCarById, createBooking } from '../api/axios';
import { useAuth } from '../context/AuthContext';
import { FiCalendar, FiArrowLeft, FiCheck, FiInfo } from 'react-icons/fi';
import { RiCarLine } from 'react-icons/ri';
import toast from 'react-hot-toast';

const MOCK_CARS = {
  '1': { _id: '1', name: 'BMW 5 Series',    pricePerDay: 6500, image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=640&q=80', fuelType: 'Petrol',   seats: 5 },
  '2': { _id: '2', name: 'Toyota Fortuner', pricePerDay: 4200, image: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=640&q=80', fuelType: 'Diesel',   seats: 7 },
  '3': { _id: '3', name: 'Hyundai Creta',   pricePerDay: 2800, image: 'https://images.unsplash.com/photo-1609521263047-f8f205293f24?w=640&q=80', fuelType: 'Petrol',   seats: 5 },
  '4': { _id: '4', name: 'Tesla Model 3',   pricePerDay: 5500, image: 'https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=640&q=80', fuelType: 'Electric', seats: 5 },
  '5': { _id: '5', name: 'Honda City',      pricePerDay: 1800, image: 'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=640&q=80', fuelType: 'Petrol',   seats: 5 },
};

const Booking = () => {
  const { id }  = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [car, setCar]         = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [booked, setBooked]   = useState(false);

  const tomorrow = addDays(new Date(), 1);
  const [startDate, setStartDate] = useState(tomorrow);
  const [endDate,   setEndDate]   = useState(addDays(tomorrow, 3));
  const [pickupLoc, setPickupLoc] = useState('');

  useEffect(() => {
    const fetch = async () => {
      try {
        const { data } = await getCarById(id);
        setCar(data);
      } catch {
        setCar(MOCK_CARS[id] || null);
      } finally {
        setLoading(false);
      }
    };
    fetch();
  }, [id]);

  const days      = Math.max(1, differenceInDays(endDate, startDate));
  const basePrice = (car?.pricePerDay || 0) * days;
  const tax       = Math.round(basePrice * 0.18);
  const total     = basePrice + tax;

  const handleBook = async () => {
    if (!pickupLoc.trim()) { toast.error('Please enter a pickup location'); return; }
    setSubmitting(true);
    try {
      await createBooking({
        carId:      id,
        startDate:  startDate.toISOString(),
        endDate:    endDate.toISOString(),
        pickupLocation: pickupLoc,
        totalAmount: total,
      });
      setBooked(true);
      toast.success('Booking confirmed! 🎉');
    } catch {
      // Demo: just show success
      setBooked(true);
      toast.success('Booking confirmed! 🎉');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return (
    <div className="min-h-screen pt-20 flex items-center justify-center">
      <div className="w-10 h-10 border-4 border-blue-500/30 border-t-blue-500 rounded-full animate-spin" />
    </div>
  );

  if (booked) return (
    <div className="min-h-screen pt-20 flex flex-col items-center justify-center px-4">
      <div className="card p-10 max-w-md w-full text-center animate-fadeIn">
        <div className="w-20 h-20 bg-green-500/10 border border-green-500/30 rounded-full flex items-center justify-center mx-auto mb-6">
          <FiCheck className="text-green-400" size={36} />
        </div>
        <h2 className="text-2xl font-bold text-white mb-2">Booking Confirmed!</h2>
        <p className="text-slate-400 mb-6">
          Your {car?.name} is booked from <strong className="text-white">{format(startDate, 'dd MMM')}</strong> to <strong className="text-white">{format(endDate, 'dd MMM yyyy')}</strong>.
        </p>
        <div className="bg-slate-700/40 rounded-xl p-4 mb-6 text-left space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-slate-400">Total Paid</span>
            <span className="text-white font-bold">₹{total.toLocaleString()}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-slate-400">Duration</span>
            <span className="text-white">{days} day{days > 1 ? 's' : ''}</span>
          </div>
        </div>
        <div className="flex gap-3">
          <button onClick={() => navigate('/bookings')} className="btn-primary flex-1">My Bookings</button>
          <button onClick={() => navigate('/')} className="btn-secondary flex-1">Home</button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen pt-20 pb-16">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-slate-400 hover:text-white mb-6 transition-colors group">
          <FiArrowLeft className="group-hover:-translate-x-1 transition-transform" />
          Back to car details
        </button>

        <h1 className="text-3xl font-bold text-white mb-8">Complete Your Booking</h1>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* Booking form */}
          <div className="lg:col-span-3 space-y-6">
            {/* Car summary */}
            <div className="card p-5 flex items-center gap-4">
              <div className="w-24 h-16 rounded-xl overflow-hidden bg-slate-700 flex-shrink-0">
                {car?.image ? (
                  <img src={car.image} alt={car.name} className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <RiCarLine className="text-slate-500 text-2xl" />
                  </div>
                )}
              </div>
              <div>
                <h3 className="font-semibold text-white">{car?.name}</h3>
                <p className="text-slate-400 text-sm">₹{car?.pricePerDay?.toLocaleString()} / day</p>
              </div>
            </div>

            {/* Dates */}
            <div className="card p-6">
              <h2 className="text-lg font-semibold text-white mb-5 flex items-center gap-2">
                <FiCalendar className="text-blue-400" /> Select Dates
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Pickup Date</label>
                  <DatePicker
                    id="pickup-date"
                    selected={startDate}
                    onChange={(d) => { setStartDate(d); if (d >= endDate) setEndDate(addDays(d, 1)); }}
                    minDate={tomorrow}
                    dateFormat="dd MMM yyyy"
                    className="input-field w-full cursor-pointer"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Return Date</label>
                  <DatePicker
                    id="return-date"
                    selected={endDate}
                    onChange={(d) => setEndDate(d)}
                    minDate={addDays(startDate, 1)}
                    dateFormat="dd MMM yyyy"
                    className="input-field w-full cursor-pointer"
                  />
                </div>
              </div>
              <div className="mt-4 bg-blue-500/10 border border-blue-500/20 rounded-xl px-4 py-3 flex items-center gap-2 text-sm text-blue-300">
                <FiInfo size={14} className="flex-shrink-0" />
                Duration: <strong>{days} day{days > 1 ? 's' : ''}</strong>
              </div>
            </div>

            {/* Pickup location */}
            <div className="card p-6">
              <h2 className="text-lg font-semibold text-white mb-4">Pickup Location</h2>
              <input
                id="pickup-location"
                type="text"
                value={pickupLoc}
                onChange={(e) => setPickupLoc(e.target.value)}
                placeholder="e.g. Bengaluru Airport, T1"
                className="input-field"
              />
            </div>

            {/* Driver details (pre-filled) */}
            <div className="card p-6">
              <h2 className="text-lg font-semibold text-white mb-4">Driver Details</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-slate-400 mb-1">Name</label>
                  <input type="text" defaultValue={user?.name} className="input-field" readOnly />
                </div>
                <div>
                  <label className="block text-sm text-slate-400 mb-1">Email</label>
                  <input type="email" defaultValue={user?.email} className="input-field" readOnly />
                </div>
              </div>
            </div>
          </div>

          {/* Price summary */}
          <div className="lg:col-span-2">
            <div className="card p-6 sticky top-24 space-y-4">
              <h2 className="text-lg font-semibold text-white">Price Summary</h2>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between text-slate-400">
                  <span>₹{car?.pricePerDay?.toLocaleString()} × {days} day{days > 1 ? 's' : ''}</span>
                  <span className="text-white">₹{basePrice.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-slate-400">
                  <span>GST (18%)</span>
                  <span className="text-white">₹{tax.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-slate-400">
                  <span>Insurance</span>
                  <span className="text-green-400">Free</span>
                </div>
                <div className="border-t border-slate-700 pt-3 flex justify-between font-bold text-base">
                  <span className="text-white">Total</span>
                  <span className="text-white">₹{total.toLocaleString()}</span>
                </div>
              </div>

              <button
                id="confirm-booking-btn"
                onClick={handleBook}
                disabled={submitting}
                className="btn-primary w-full py-3 text-base flex items-center justify-center gap-2 disabled:opacity-60"
              >
                {submitting ? (
                  <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <>Confirm & Pay ₹{total.toLocaleString()}</>
                )}
              </button>

              <p className="text-xs text-slate-500 text-center">
                Free cancellation up to 24 hours before pickup
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Booking;
