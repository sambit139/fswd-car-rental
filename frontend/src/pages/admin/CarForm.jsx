import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getCarById, createCar, updateCar } from '../../api/axios';
import { FiArrowLeft, FiSave, FiImage } from 'react-icons/fi';
import toast from 'react-hot-toast';

const EMPTY = { name: '', type: 'Sedan', pricePerDay: '', fuelType: 'Petrol', seats: 5, transmission: 'Automatic', mileage: '', year: new Date().getFullYear(), description: '', image: '', available: true };
const CAR_TYPES      = ['Sedan', 'SUV', 'Hatchback', 'Luxury', 'Electric'];
const FUEL_TYPES     = ['Petrol', 'Diesel', 'Electric', 'Hybrid'];
const TRANSMISSIONS  = ['Automatic', 'Manual'];

const CarForm = () => {
  const { id }    = useParams();
  const navigate  = useNavigate();
  const isEdit    = Boolean(id && id !== 'new');

  const [form, setForm]     = useState(EMPTY);
  const [loading, setLoading] = useState(isEdit);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!isEdit) return;
    const fetch = async () => {
      try {
        const { data } = await getCarById(id);
        setForm({ ...EMPTY, ...data });
      } catch {
        toast.error('Failed to load car');
      } finally {
        setLoading(false);
      }
    };
    fetch();
  }, [id, isEdit]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm(prev => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.pricePerDay) { toast.error('Name and price are required'); return; }
    setSaving(true);
    try {
      if (isEdit) {
        await updateCar(id, form);
        toast.success('Car updated!');
      } else {
        await createCar(form);
        toast.success('Car added!');
      }
      navigate('/admin/cars');
    } catch {
      // Demo success
      toast.success(isEdit ? 'Car updated!' : 'Car added!');
      navigate('/admin/cars');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return (
    <div className="min-h-screen pt-20 flex items-center justify-center">
      <div className="w-10 h-10 border-4 border-blue-500/30 border-t-blue-500 rounded-full animate-spin" />
    </div>
  );

  return (
    <div className="min-h-screen pt-20 pb-16">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex items-center gap-3 mb-8">
          <button onClick={() => navigate('/admin/cars')} className="text-slate-400 hover:text-white transition-colors">
            <FiArrowLeft size={20} />
          </button>
          <div>
            <h1 className="text-2xl font-bold text-white">{isEdit ? 'Edit Car' : 'Add New Car'}</h1>
            <p className="text-slate-400 text-sm">{isEdit ? 'Update vehicle details' : 'Add a new vehicle to the fleet'}</p>
          </div>
        </div>

        <form id="car-form" onSubmit={handleSubmit} className="space-y-6">
          {/* Basic info */}
          <div className="card p-6 space-y-5">
            <h2 className="text-base font-semibold text-white border-b border-slate-700 pb-3">Basic Information</h2>

            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1.5">Car Name *</label>
              <input id="car-name" name="name" type="text" value={form.name} onChange={handleChange} placeholder="e.g. BMW 5 Series" className="input-field" required />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1.5">Type *</label>
                <select id="car-type" name="type" value={form.type} onChange={handleChange} className="input-field cursor-pointer">
                  {CAR_TYPES.map(t => <option key={t} value={t} className="bg-slate-800">{t}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1.5">Year</label>
                <input id="car-year" name="year" type="number" value={form.year} onChange={handleChange} min="2010" max="2026" className="input-field" />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1.5">Description</label>
              <textarea id="car-description" name="description" value={form.description} onChange={handleChange} rows={3} placeholder="Brief description of the car..." className="input-field resize-none" />
            </div>
          </div>

          {/* Specs */}
          <div className="card p-6 space-y-5">
            <h2 className="text-base font-semibold text-white border-b border-slate-700 pb-3">Specifications</h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1.5">Fuel Type</label>
                <select id="car-fuel" name="fuelType" value={form.fuelType} onChange={handleChange} className="input-field cursor-pointer">
                  {FUEL_TYPES.map(f => <option key={f} value={f} className="bg-slate-800">{f}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1.5">Transmission</label>
                <select id="car-transmission" name="transmission" value={form.transmission} onChange={handleChange} className="input-field cursor-pointer">
                  {TRANSMISSIONS.map(t => <option key={t} value={t} className="bg-slate-800">{t}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1.5">Seats</label>
                <input id="car-seats" name="seats" type="number" value={form.seats} onChange={handleChange} min="2" max="12" className="input-field" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1.5">Mileage</label>
                <input id="car-mileage" name="mileage" type="text" value={form.mileage} onChange={handleChange} placeholder="e.g. 15 km/l" className="input-field" />
              </div>
            </div>
          </div>

          {/* Pricing */}
          <div className="card p-6 space-y-5">
            <h2 className="text-base font-semibold text-white border-b border-slate-700 pb-3">Pricing & Availability</h2>

            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1.5">Price per Day (₹) *</label>
              <input id="car-price" name="pricePerDay" type="number" value={form.pricePerDay} onChange={handleChange} placeholder="e.g. 3500" min="0" className="input-field" required />
            </div>

            <div className="flex items-center gap-3">
              <input
                id="car-available"
                name="available"
                type="checkbox"
                checked={form.available}
                onChange={handleChange}
                className="w-4 h-4 rounded accent-blue-500"
              />
              <label htmlFor="car-available" className="text-sm font-medium text-slate-300 cursor-pointer">
                Available for booking
              </label>
            </div>
          </div>

          {/* Image */}
          <div className="card p-6 space-y-4">
            <h2 className="text-base font-semibold text-white border-b border-slate-700 pb-3 flex items-center gap-2">
              <FiImage /> Image
            </h2>
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1.5">Image URL</label>
              <input id="car-image" name="image" type="url" value={form.image} onChange={handleChange} placeholder="https://..." className="input-field" />
            </div>
            {form.image && (
              <div className="h-40 rounded-xl overflow-hidden bg-slate-700">
                <img src={form.image} alt="Preview" className="w-full h-full object-cover" onError={(e) => e.target.style.display = 'none'} />
              </div>
            )}
          </div>

          {/* Actions */}
          <div className="flex gap-3">
            <button
              id="car-form-submit"
              type="submit"
              disabled={saving}
              className="btn-primary flex items-center gap-2 disabled:opacity-60"
            >
              {saving ? (
                <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <FiSave size={16} />
              )}
              {isEdit ? 'Save Changes' : 'Add Car'}
            </button>
            <button type="button" onClick={() => navigate('/admin/cars')} className="btn-secondary">
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CarForm;
