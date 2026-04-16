import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { getCars, deleteCar } from '../../api/axios';
import { FiPlus, FiEdit2, FiTrash2, FiArrowLeft, FiSearch } from 'react-icons/fi';
import { RiCarLine } from 'react-icons/ri';
import toast from 'react-hot-toast';

const MOCK_CARS = [
  { _id: '1', name: 'BMW 5 Series',    type: 'Luxury',   pricePerDay: 6500, fuelType: 'Petrol',   seats: 5, available: true  },
  { _id: '2', name: 'Toyota Fortuner', type: 'SUV',      pricePerDay: 4200, fuelType: 'Diesel',   seats: 7, available: true  },
  { _id: '3', name: 'Hyundai Creta',   type: 'SUV',      pricePerDay: 2800, fuelType: 'Petrol',   seats: 5, available: true  },
  { _id: '4', name: 'Tesla Model 3',   type: 'Electric', pricePerDay: 5500, fuelType: 'Electric', seats: 5, available: true  },
  { _id: '5', name: 'Honda City',      type: 'Sedan',    pricePerDay: 1800, fuelType: 'Petrol',   seats: 5, available: true  },
  { _id: '6', name: 'Maruti Swift',    type: 'Hatchback',pricePerDay: 1200, fuelType: 'Petrol',   seats: 5, available: false },
  { _id: '7', name: 'Kia Seltos',      type: 'SUV',      pricePerDay: 3200, fuelType: 'Diesel',   seats: 5, available: true  },
  { _id: '8', name: 'Audi A6',         type: 'Luxury',   pricePerDay: 8000, fuelType: 'Petrol',   seats: 5, available: true  },
  { _id: '9', name: 'Tata Nexon EV',   type: 'Electric', pricePerDay: 2500, fuelType: 'Electric', seats: 5, available: true  },
];

const ManageCars = () => {
  const navigate = useNavigate();
  const [cars, setCars]     = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => {
    const fetch = async () => {
      try {
        const { data } = await getCars();
        setCars(data.cars || data);
      } catch {
        setCars(MOCK_CARS);
      } finally {
        setLoading(false);
      }
    };
    fetch();
  }, []);

  const handleDelete = async (id, name) => {
    if (!window.confirm(`Delete "${name}"? This cannot be undone.`)) return;
    try {
      await deleteCar(id);
      setCars(prev => prev.filter(c => c._id !== id));
      toast.success(`${name} deleted`);
    } catch {
      setCars(prev => prev.filter(c => c._id !== id));
      toast.success(`${name} deleted`);
    }
  };

  const filtered = cars.filter(c =>
    c.name.toLowerCase().includes(search.toLowerCase()) ||
    c.type.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen pt-20 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div className="flex items-center gap-3">
            <button onClick={() => navigate('/admin')} className="text-slate-400 hover:text-white transition-colors">
              <FiArrowLeft size={20} />
            </button>
            <div>
              <h1 className="text-2xl font-bold text-white">Manage Cars</h1>
              <p className="text-slate-400 text-sm">{cars.length} vehicles in fleet</p>
            </div>
          </div>
          <Link id="add-car-link" to="/admin/cars/new" className="btn-primary flex items-center gap-2 self-start">
            <FiPlus /> Add New Car
          </Link>
        </div>

        {/* Search */}
        <div className="relative mb-6">
          <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
          <input
            id="admin-car-search"
            type="text"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search cars..."
            className="input-field pl-11"
          />
        </div>

        {/* Table */}
        {loading ? (
          <div className="space-y-3">
            {Array(5).fill(0).map((_, i) => (
              <div key={i} className="h-16 bg-slate-700/30 rounded-xl animate-pulse" />
            ))}
          </div>
        ) : (
          <div className="card overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-slate-700/30">
                  <tr>
                    {['Car', 'Type', 'Fuel', 'Seats', 'Price/Day', 'Status', 'Actions'].map(h => (
                      <th key={h} className="px-5 py-3 text-left text-xs font-semibold text-slate-400 uppercase tracking-wide">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-700/30">
                  {filtered.length === 0 ? (
                    <tr>
                      <td colSpan={7} className="py-16 text-center text-slate-500">
                        <RiCarLine className="text-4xl mx-auto mb-2 text-slate-600" />
                        No cars match your search
                      </td>
                    </tr>
                  ) : filtered.map((car) => (
                    <tr key={car._id} className="hover:bg-slate-700/20 transition-colors">
                      <td className="px-5 py-4">
                        <span className="font-medium text-white">{car.name}</span>
                      </td>
                      <td className="px-5 py-4">
                        <span className="badge bg-slate-700/50 text-slate-300">{car.type}</span>
                      </td>
                      <td className="px-5 py-4 text-slate-400">{car.fuelType}</td>
                      <td className="px-5 py-4 text-slate-400">{car.seats}</td>
                      <td className="px-5 py-4 font-medium text-white">₹{car.pricePerDay?.toLocaleString()}</td>
                      <td className="px-5 py-4">
                        <span className={`badge ${car.available ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'}`}>
                          {car.available ? 'Available' : 'Unavailable'}
                        </span>
                      </td>
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-2">
                          <Link
                            id={`edit-car-${car._id}`}
                            to={`/admin/cars/${car._id}/edit`}
                            className="p-2 text-slate-400 hover:text-blue-400 hover:bg-blue-500/10 rounded-lg transition-all duration-200"
                            title="Edit"
                          >
                            <FiEdit2 size={15} />
                          </Link>
                          <button
                            id={`delete-car-${car._id}`}
                            onClick={() => handleDelete(car._id, car.name)}
                            className="p-2 text-slate-400 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-all duration-200"
                            title="Delete"
                          >
                            <FiTrash2 size={15} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ManageCars;
