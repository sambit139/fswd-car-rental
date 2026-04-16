import { useState } from 'react';
import { FiSearch, FiSliders } from 'react-icons/fi';

const CAR_TYPES = ['All', 'SUV', 'Sedan', 'Hatchback', 'Luxury', 'Electric'];
const FUEL_TYPES = ['All', 'Petrol', 'Diesel', 'Electric', 'Hybrid'];

const SearchBar = ({ onSearch, compact = false }) => {
  const [query, setQuery] = useState('');
  const [type, setType]   = useState('All');
  const [fuel, setFuel]   = useState('All');
  const [showFilters, setShowFilters] = useState(false);

  const handleSearch = (e) => {
    e.preventDefault();
    onSearch?.({ query, type: type === 'All' ? '' : type, fuel: fuel === 'All' ? '' : fuel });
  };

  return (
    <form
      onSubmit={handleSearch}
      className={`w-full ${compact ? '' : 'bg-slate-800/60 backdrop-blur-xl border border-slate-700/50 rounded-2xl p-4 sm:p-6 shadow-2xl'}`}
    >
      <div className="flex flex-col sm:flex-row gap-3">
        {/* Search input */}
        <div className="relative flex-1">
          <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input
            id="car-search-input"
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search car name or model..."
            className="input-field pl-11"
          />
        </div>

        {/* Type filter */}
        <select
          id="car-type-filter"
          value={type}
          onChange={(e) => setType(e.target.value)}
          className="input-field sm:w-44 cursor-pointer"
        >
          {CAR_TYPES.map((t) => (
            <option key={t} value={t} className="bg-slate-800">{t === 'All' ? 'All Types' : t}</option>
          ))}
        </select>

        {/* Fuel filter */}
        <select
          id="car-fuel-filter"
          value={fuel}
          onChange={(e) => setFuel(e.target.value)}
          className="input-field sm:w-44 cursor-pointer"
        >
          {FUEL_TYPES.map((f) => (
            <option key={f} value={f} className="bg-slate-800">{f === 'All' ? 'All Fuels' : f}</option>
          ))}
        </select>

        {/* Search button */}
        <button
          id="search-btn"
          type="submit"
          className="btn-primary flex items-center justify-center gap-2 sm:w-auto"
        >
          <FiSearch size={16} />
          <span>Search</span>
        </button>
      </div>
    </form>
  );
};

export default SearchBar;
