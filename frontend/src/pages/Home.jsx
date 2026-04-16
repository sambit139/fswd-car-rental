import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FiArrowRight, FiShield, FiStar, FiClock } from 'react-icons/fi';
import { RiCarLine } from 'react-icons/ri';
import SearchBar from '../components/SearchBar';
import CarCard from '../components/CarCard';
import { getCars } from '../api/axios';

// ─── Mock data shown when no API is running ───────────────────────────────────
const MOCK_CARS = [
  { _id: '1', name: 'BMW 5 Series', type: 'Luxury', pricePerDay: 6500, fuelType: 'Petrol',   seats: 5, rating: 4.8, available: true,  image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=640&q=80' },
  { _id: '2', name: 'Toyota Fortuner', type: 'SUV',    pricePerDay: 4200, fuelType: 'Diesel',   seats: 7, rating: 4.6, available: true,  image: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=640&q=80' },
  { _id: '3', name: 'Hyundai Creta',   type: 'SUV',    pricePerDay: 2800, fuelType: 'Petrol',   seats: 5, rating: 4.5, available: true,  image: 'https://images.unsplash.com/photo-1609521263047-f8f205293f24?w=640&q=80' },
  { _id: '4', name: 'Tesla Model 3',   type: 'Electric', pricePerDay: 5500, fuelType: 'Electric', seats: 5, rating: 4.9, available: true,  image: 'https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=640&q=80' },
  { _id: '5', name: 'Honda City',      type: 'Sedan',  pricePerDay: 1800, fuelType: 'Petrol',   seats: 5, rating: 4.3, available: true,  image: 'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=640&q=80' },
  { _id: '6', name: 'Maruti Swift',    type: 'Hatchback', pricePerDay: 1200, fuelType: 'Petrol', seats: 5, rating: 4.2, available: false, image: 'https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?w=640&q=80' },
];

const STATS = [
  { label: 'Happy Customers', value: '50K+' },
  { label: 'Cars Available',  value: '200+' },
  { label: 'Cities Covered',  value: '30+'  },
  { label: 'Years of Service', value: '10+' },
];

const FEATURES = [
  { icon: FiShield, title: 'Fully Insured',    desc: 'Every rental comes with comprehensive insurance coverage for peace of mind.' },
  { icon: FiStar,   title: 'Premium Fleet',    desc: 'Choose from luxury sedans, powerful SUVs, and eco-friendly electric cars.' },
  { icon: FiClock,  title: '24/7 Support',     desc: 'Our team is available round the clock to assist you anywhere, anytime.' },
];

const SkeletonCard = () => (
  <div className="card animate-pulse">
    <div className="h-44 bg-slate-700" />
    <div className="p-5 space-y-3">
      <div className="h-4 bg-slate-700 rounded w-3/4" />
      <div className="h-3 bg-slate-700 rounded w-1/2" />
      <div className="h-8 bg-slate-700 rounded mt-4" />
    </div>
  </div>
);

const Home = () => {
  const [cars, setCars]       = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({});

  const fetchCars = async (params = {}) => {
    setLoading(true);
    try {
      const { data } = await getCars(params);
      setCars(data.cars || data);
    } catch {
      // If backend not running, show mock data
      let result = MOCK_CARS;
      if (params.query) result = result.filter(c => c.name.toLowerCase().includes(params.query.toLowerCase()));
      if (params.type)  result = result.filter(c => c.type  === params.type);
      if (params.fuel)  result = result.filter(c => c.fuelType === params.fuel);
      setCars(result);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchCars(filters); }, []);

  const handleSearch = (f) => {
    setFilters(f);
    fetchCars(f);
  };

  return (
    <div className="min-h-screen">
      {/* ── Hero ──────────────────────────────────────────────────── */}
      <section className="relative min-h-[90vh] flex flex-col items-center justify-center px-4 overflow-hidden pt-16">
        {/* Background blobs */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-40 -right-40 w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-3xl" />
          <div className="absolute -bottom-40 -left-40 w-[600px] h-[600px] bg-cyan-600/10 rounded-full blur-3xl" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-indigo-600/5 rounded-full blur-3xl" />
        </div>

        <div className="relative z-10 text-center max-w-4xl mx-auto animate-fadeIn">
          {/* Tag */}
          <div className="inline-flex items-center gap-2 bg-blue-500/10 border border-blue-500/20 rounded-full px-4 py-1.5 text-blue-400 text-sm font-medium mb-6">
            <span className="w-2 h-2 rounded-full bg-blue-400 animate-pulse" />
            India's #1 Car Rental Platform
          </div>

          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold text-white mb-6 leading-tight">
            Drive Your
            <span className="text-gradient block">Dream Car</span>
            Today
          </h1>
          <p className="text-xl text-slate-400 mb-10 max-w-xl mx-auto">
            Rent premium vehicles at unbeatable prices. No hidden fees, instant booking, and 24/7 roadside assistance.
          </p>

          {/* CTA buttons */}
          <div className="flex flex-wrap items-center justify-center gap-4 mb-12">
            <Link id="hero-browse-btn" to="/cars" className="btn-primary flex items-center gap-2 text-base px-8 py-3">
              Browse Cars <FiArrowRight />
            </Link>
            <Link to="/register" className="btn-secondary flex items-center gap-2 text-base px-8 py-3">
              Get Started Free
            </Link>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 max-w-2xl mx-auto">
            {STATS.map((s) => (
              <div key={s.label} className="text-center">
                <div className="text-2xl sm:text-3xl font-bold text-gradient">{s.value}</div>
                <div className="text-slate-400 text-xs mt-1">{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Floating car icon */}
        <div className="absolute bottom-8 right-8 opacity-20 animate-float hidden lg:block">
          <RiCarLine className="text-blue-400 text-[120px]" />
        </div>
      </section>

      {/* ── Search ────────────────────────────────────────────────── */}
      <section className="max-w-5xl mx-auto px-4 -mt-8 relative z-20 mb-12">
        <SearchBar onSearch={handleSearch} />
      </section>

      {/* ── Cars Grid ─────────────────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="section-title">Featured Cars</h2>
            <p className="section-subtitle">Handpicked vehicles for every occasion</p>
          </div>
          <Link to="/cars" className="text-blue-400 hover:text-blue-300 text-sm font-medium flex items-center gap-1 transition-colors">
            View all <FiArrowRight size={14} />
          </Link>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array(6).fill(0).map((_, i) => <SkeletonCard key={i} />)}
          </div>
        ) : cars.length === 0 ? (
          <div className="text-center py-20">
            <RiCarLine className="text-slate-600 text-6xl mx-auto mb-4" />
            <p className="text-slate-400 text-lg">No cars match your search.</p>
            <button onClick={() => handleSearch({})} className="btn-secondary mt-4">Clear Filters</button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {cars.map((car) => <CarCard key={car._id} car={car} />)}
          </div>
        )}
      </section>

      {/* ── Features ──────────────────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
        <div className="text-center mb-12">
          <h2 className="section-title">Why Choose DriveEase?</h2>
          <p className="section-subtitle">We deliver more than just a car — we deliver an experience.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {FEATURES.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="card p-6 hover:border-blue-500/30 transition-all duration-300 group">
              <div className="w-12 h-12 bg-blue-500/10 group-hover:bg-blue-500/20 border border-blue-500/20 rounded-2xl flex items-center justify-center mb-4 transition-all duration-300">
                <Icon className="text-blue-400" size={22} />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">{title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
