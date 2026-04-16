import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { getCarById } from '../api/axios';
import { useAuth } from '../context/AuthContext';
import {
  FiStar, FiUsers, FiZap, FiDroplet, FiArrowLeft,
  FiCheckCircle, FiInfo
} from 'react-icons/fi';
import { RiCarLine } from 'react-icons/ri';

const MOCK_CARS = {
  '1': { _id: '1', name: 'BMW 5 Series',    type: 'Luxury',   pricePerDay: 6500, fuelType: 'Petrol',   seats: 5, rating: 4.8, available: true, transmission: 'Automatic', mileage: '12 km/l',  year: 2023, image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=900&q=80', description: 'The BMW 5 Series is the pinnacle of executive luxury. With its refined powertrain, sumptuous interior, and cutting-edge technology, it offers an unparalleled driving experience for business or leisure.' },
  '2': { _id: '2', name: 'Toyota Fortuner', type: 'SUV',      pricePerDay: 4200, fuelType: 'Diesel',   seats: 7, rating: 4.6, available: true, transmission: 'Automatic', mileage: '14 km/l',  year: 2022, image: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=900&q=80', description: 'A powerful and capable SUV perfect for family trips and off-road adventures. The Fortuner combines rugged capability with refined comfort.' },
  '3': { _id: '3', name: 'Hyundai Creta',   type: 'SUV',      pricePerDay: 2800, fuelType: 'Petrol',   seats: 5, rating: 4.5, available: true, transmission: 'Automatic', mileage: '16 km/l',  year: 2023, image: 'https://images.unsplash.com/photo-1609521263047-f8f205293f24?w=900&q=80', description: 'A stylish compact SUV with premium features and excellent fuel efficiency. Perfect for city drives and weekend getaways.' },
  '4': { _id: '4', name: 'Tesla Model 3',   type: 'Electric', pricePerDay: 5500, fuelType: 'Electric', seats: 5, rating: 4.9, available: true, transmission: 'Automatic', mileage: '450 km range', year: 2023, image: 'https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=900&q=80', description: 'The Tesla Model 3 redefines the electric vehicle experience. Instant torque, Autopilot, and over-the-air updates make every journey extraordinary.' },
  '5': { _id: '5', name: 'Honda City',      type: 'Sedan',    pricePerDay: 1800, fuelType: 'Petrol',   seats: 5, rating: 4.3, available: true, transmission: 'Manual',    mileage: '18 km/l',  year: 2022, image: 'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=900&q=80', description: 'A reliable and comfortable sedan ideal for city commuting and highway drives. Known for its build quality and efficient engine.' },
  '6': { _id: '6', name: 'Maruti Swift',    type: 'Hatchback', pricePerDay: 1200, fuelType: 'Petrol', seats: 5, rating: 4.2, available: false, transmission: 'Manual',   mileage: '22 km/l',  year: 2022, image: 'https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?w=900&q=80', description: 'A fun-to-drive hatchback that is easy on the pocket. Great fuel economy and nimble handling make it perfect for city driving.' },
};

const FEATURES = ['Air Conditioning', 'Bluetooth', 'Backup Camera', 'GPS Navigation', 'Keyless Entry', 'USB Charging'];

const CarDetails = () => {
  const { id }    = useParams();
  const { user }  = useAuth();
  const navigate  = useNavigate();
  const [car, setCar]       = useState(null);
  const [loading, setLoading] = useState(true);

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

  if (loading) return (
    <div className="min-h-screen pt-20 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="animate-pulse space-y-6">
        <div className="h-10 bg-slate-700 rounded w-32" />
        <div className="aspect-video bg-slate-700 rounded-2xl" />
        <div className="h-8 bg-slate-700 rounded w-1/2" />
      </div>
    </div>
  );

  if (!car) return (
    <div className="min-h-screen pt-20 flex flex-col items-center justify-center gap-4">
      <RiCarLine className="text-slate-600 text-8xl" />
      <p className="text-slate-400 text-xl">Car not found</p>
      <button onClick={() => navigate('/cars')} className="btn-primary">Browse Cars</button>
    </div>
  );

  return (
    <div className="min-h-screen pt-20 pb-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back */}
        <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-slate-400 hover:text-white mb-6 transition-colors group">
          <FiArrowLeft className="group-hover:-translate-x-1 transition-transform" />
          Back to listings
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* Left: Image + specs */}
          <div className="lg:col-span-3 space-y-6">
            {/* Image */}
            <div className="relative aspect-video rounded-2xl overflow-hidden bg-slate-800 shadow-2xl">
              {car.image ? (
                <img src={car.image} alt={car.name} className="w-full h-full object-cover" />
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <RiCarLine className="text-slate-600 text-8xl" />
                </div>
              )}
              <div className="absolute top-4 left-4 flex gap-2">
                <span className="badge bg-slate-900/80 backdrop-blur text-slate-200">{car.type}</span>
                {!car.available && (
                  <span className="badge bg-red-900/80 backdrop-blur text-red-300">Unavailable</span>
                )}
              </div>
            </div>

            {/* Description */}
            <div className="card p-6">
              <h2 className="text-lg font-semibold text-white mb-3 flex items-center gap-2">
                <FiInfo size={18} className="text-blue-400" /> About this car
              </h2>
              <p className="text-slate-400 leading-relaxed text-sm">{car.description || 'A premium vehicle available for rent.'}</p>
            </div>

            {/* Features */}
            <div className="card p-6">
              <h2 className="text-lg font-semibold text-white mb-4">Features & Amenities</h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {FEATURES.map((f) => (
                  <div key={f} className="flex items-center gap-2 text-sm text-slate-400">
                    <FiCheckCircle className="text-green-400 flex-shrink-0" size={14} />
                    {f}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Info card */}
          <div className="lg:col-span-2">
            <div className="card p-6 sticky top-24">
              <div className="mb-4">
                <h1 className="text-2xl font-bold text-white">{car.name}</h1>
                <div className="flex items-center gap-2 mt-1">
                  <FiStar className="text-amber-400 fill-current" size={14} />
                  <span className="text-amber-400 text-sm font-medium">{car.rating?.toFixed(1)}</span>
                  <span className="text-slate-500 text-xs">· {car.year || 2023}</span>
                </div>
              </div>

              {/* Price */}
              <div className="bg-blue-600/10 border border-blue-500/20 rounded-xl p-4 mb-6">
                <span className="text-slate-400 text-xs">Price per day</span>
                <div className="text-3xl font-bold text-white mt-1">
                  ₹{car.pricePerDay?.toLocaleString()}
                  <span className="text-slate-400 text-sm font-normal ml-1">/day</span>
                </div>
              </div>

              {/* Specs */}
              <div className="grid grid-cols-2 gap-3 mb-6">
                {[
                  { label: 'Fuel',     value: car.fuelType,      icon: FiDroplet },
                  { label: 'Seats',    value: `${car.seats} seats`, icon: FiUsers },
                  { label: 'Transmission', value: car.transmission || 'Automatic', icon: FiZap },
                  { label: 'Mileage',  value: car.mileage || 'N/A', icon: FiCheckCircle },
                ].map(({ label, value, icon: Icon }) => (
                  <div key={label} className="bg-slate-700/40 rounded-xl p-3">
                    <div className="flex items-center gap-1.5 text-slate-400 text-xs mb-1">
                      <Icon size={12} /> {label}
                    </div>
                    <p className="text-white text-sm font-medium">{value}</p>
                  </div>
                ))}
              </div>

              {/* CTA */}
              {car.available ? (
                <Link
                  id="book-now-btn"
                  to={user ? `/book/${car._id}` : '/login'}
                  className="btn-primary w-full text-center block text-base py-3"
                >
                  {user ? '🚗 Book Now' : 'Login to Book'}
                </Link>
              ) : (
                <button disabled className="w-full bg-slate-700 text-slate-500 font-semibold py-3 rounded-xl cursor-not-allowed">
                  Currently Unavailable
                </button>
              )}

              <p className="text-center text-xs text-slate-500 mt-3">Free cancellation up to 24 hours</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CarDetails;
