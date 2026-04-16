import { useState, useEffect } from 'react';
import SearchBar from '../components/SearchBar';
import CarCard from '../components/CarCard';
import { getCars } from '../api/axios';
import { RiCarLine } from 'react-icons/ri';

const MOCK_CARS = [
  { _id: '1', name: 'BMW 5 Series',    type: 'Luxury',   pricePerDay: 6500, fuelType: 'Petrol',   seats: 5, rating: 4.8, available: true,  image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=640&q=80' },
  { _id: '2', name: 'Toyota Fortuner', type: 'SUV',      pricePerDay: 4200, fuelType: 'Diesel',   seats: 7, rating: 4.6, available: true,  image: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=640&q=80' },
  { _id: '3', name: 'Hyundai Creta',   type: 'SUV',      pricePerDay: 2800, fuelType: 'Petrol',   seats: 5, rating: 4.5, available: true,  image: 'https://images.unsplash.com/photo-1609521263047-f8f205293f24?w=640&q=80' },
  { _id: '4', name: 'Tesla Model 3',   type: 'Electric', pricePerDay: 5500, fuelType: 'Electric', seats: 5, rating: 4.9, available: true,  image: 'https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=640&q=80' },
  { _id: '5', name: 'Honda City',      type: 'Sedan',    pricePerDay: 1800, fuelType: 'Petrol',   seats: 5, rating: 4.3, available: true,  image: 'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=640&q=80' },
  { _id: '6', name: 'Maruti Swift',    type: 'Hatchback',pricePerDay: 1200, fuelType: 'Petrol',   seats: 5, rating: 4.2, available: false, image: 'https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?w=640&q=80' },
  { _id: '7', name: 'Kia Seltos',      type: 'SUV',      pricePerDay: 3200, fuelType: 'Diesel',   seats: 5, rating: 4.4, available: true,  image: 'https://images.unsplash.com/photo-1619767886558-efdc259cde1a?w=640&q=80' },
  { _id: '8', name: 'Audi A6',         type: 'Luxury',   pricePerDay: 8000, fuelType: 'Petrol',   seats: 5, rating: 4.7, available: true,  image: 'https://images.unsplash.com/photo-1606220588913-b3aacb4d2f46?w=640&q=80' },
  { _id: '9', name: 'Tata Nexon EV',   type: 'Electric', pricePerDay: 2500, fuelType: 'Electric', seats: 5, rating: 4.4, available: true,  image: 'https://images.unsplash.com/photo-1593941707882-a5bba14938c7?w=640&q=80' },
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

const Cars = () => {
  const [cars, setCars]       = useState([]);
  const [loading, setLoading] = useState(true);
  const [total, setTotal]     = useState(0);

  const fetchCars = async (params = {}) => {
    setLoading(true);
    try {
      const { data } = await getCars(params);
      const list = data.cars || data;
      setCars(list);
      setTotal(list.length);
      console.log('✅ Fetched from API:', list);
    } catch (error) {
      console.log('❌ API Error, using MOCK_CARS:', error.message);
      let result = MOCK_CARS;
      if (params.query) result = result.filter(c => c.name.toLowerCase().includes(params.query.toLowerCase()));
      if (params.type)  result = result.filter(c => c.type === params.type);
      if (params.fuel)  result = result.filter(c => c.fuelType === params.fuel);
      setCars(result);
      setTotal(result.length);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchCars(); }, []);

  return (
    <div className="min-h-screen pt-20">
      {/* Header */}
      <div className="bg-gradient-to-b from-slate-900 to-transparent px-4 py-10">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl font-bold text-white mb-2">Browse Cars</h1>
          <p className="text-slate-400">
            {loading ? 'Loading...' : `${total} cars available for rental`}
          </p>
        </div>
      </div>

      {/* Search */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8">
        <SearchBar onSearch={fetchCars} />
      </div>

      {/* Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array(9).fill(0).map((_, i) => <SkeletonCard key={i} />)}
          </div>
        ) : cars.length === 0 ? (
          <div className="text-center py-32">
            <RiCarLine className="text-slate-600 text-8xl mx-auto mb-6" />
            <p className="text-slate-400 text-xl mb-2">No cars found</p>
            <p className="text-slate-500 text-sm">Try adjusting your filters</p>
            <button onClick={() => fetchCars()} className="btn-secondary mt-6">Reset Filters</button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {cars.map((car) => <CarCard key={car._id} car={car} />)}
          </div>
        )}
      </div>
    </div>
  );
};

export default Cars;
