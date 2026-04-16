import { Link } from 'react-router-dom';
import { FiStar, FiUsers, FiZap, FiDroplet } from 'react-icons/fi';
import { RiCarLine } from 'react-icons/ri';
import { useAuth } from '../context/AuthContext';

const FUEL_COLORS = {
  Petrol:   'bg-orange-500/20 text-orange-400 border-orange-500/30',
  Diesel:   'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
  Electric: 'bg-green-500/20 text-green-400 border-green-500/30',
  Hybrid:   'bg-teal-500/20 text-teal-400 border-teal-500/30',
};

const TYPE_COLORS = {
  SUV:       'bg-purple-500/20 text-purple-400',
  Sedan:     'bg-blue-500/20 text-blue-400',
  Hatchback: 'bg-pink-500/20 text-pink-400',
  Luxury:    'bg-amber-500/20 text-amber-400',
  Electric:  'bg-green-500/20 text-green-400',
};

const CarCard = ({ car }) => {
  const { user } = useAuth();

  const {
    _id,
    name = 'Car Model',
    type = 'Sedan',
    pricePerDay = 0,
    fuelType = 'Petrol',
    seats = 5,
    rating = 4.5,
    image,
    available = true,
  } = car;

  const fuelClass = FUEL_COLORS[fuelType] || 'bg-slate-500/20 text-slate-400 border-slate-500/30';
  const typeClass = TYPE_COLORS[type] || 'bg-slate-500/20 text-slate-400';

  return (
    <div className="card group hover:border-blue-500/40 hover:shadow-blue-500/10 hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 flex flex-col">
      {/* Image */}
      <div className="relative h-44 bg-gradient-to-br from-slate-700 to-slate-800 overflow-hidden">
        {image ? (
          <img
            src={image}
            alt={name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            onError={(e) => {
              console.log('❌ Image failed to load:', image);
              e.target.style.display = 'none';
            }}
            onLoad={() => console.log('✅ Image loaded:', image)}
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <RiCarLine className="text-slate-500 text-6xl group-hover:scale-110 transition-transform duration-300" />
          </div>
        )}

        {/* Badges */}
        <div className="absolute top-3 left-3 flex gap-2">
          <span className={`badge border ${fuelClass}`}>
            <FiDroplet className="inline mr-1 mb-0.5" size={10} />
            {fuelType}
          </span>
        </div>
        <span className={`absolute top-3 right-3 badge ${typeClass}`}>{type}</span>

        {/* Availability */}
        {!available && (
          <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
            <span className="badge bg-red-500/20 text-red-400 border border-red-500/30 text-sm">
              Unavailable
            </span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-5 flex flex-col flex-1">
        <div className="flex items-start justify-between mb-3">
          <h3 className="text-base font-semibold text-white leading-snug">{name}</h3>
          <div className="flex items-center gap-1 text-amber-400 text-xs whitespace-nowrap ml-2">
            <FiStar className="fill-current" size={12} />
            <span>{rating.toFixed(1)}</span>
          </div>
        </div>

        {/* Spec row */}
        <div className="flex items-center gap-4 text-slate-400 text-xs mb-4">
          <span className="flex items-center gap-1">
            <FiUsers size={12} /> {seats} seats
          </span>
          <span className="flex items-center gap-1">
            <FiZap size={12} /> Auto
          </span>
        </div>

        <div className="mt-auto flex items-center justify-between">
          <div>
            <span className="text-2xl font-bold text-white">₹{pricePerDay.toLocaleString()}</span>
            <span className="text-slate-400 text-xs ml-1">/day</span>
          </div>

          <div className="flex gap-2">
            <Link
              id={`details-btn-${_id}`}
              to={`/cars/${_id}`}
              className="px-3 py-2 text-xs font-medium text-slate-300 hover:text-white bg-slate-700/50 hover:bg-slate-600 rounded-xl transition-all duration-200"
            >
              Details
            </Link>
            {available && (
              <Link
                id={`book-btn-${_id}`}
                to={user ? `/book/${_id}` : '/login'}
                className="px-3 py-2 text-xs font-semibold bg-blue-600 hover:bg-blue-500 text-white rounded-xl transition-all duration-200 active:scale-95 shadow-lg shadow-blue-600/20"
              >
                Book Now
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CarCard;
