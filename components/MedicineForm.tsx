
import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Medicine, Category, StockStatus, FormFactor } from '../types';
import { fetchMedicineDetails } from '../services/geminiService';
import { 
  Sparkles, 
  Loader2, 
  Save, 
  X, 
  Info,
  Calendar,
  Layers,
  MapPin,
  FileText,
  AlertCircle,
  // Fix: Added missing 'Box' icon import
  Box
} from 'lucide-react';
import { ALPHABET } from '../constants';

interface MedicineFormProps {
  onSave: (medicine: Medicine) => void;
  existingMedicines: Medicine[];
}

const MedicineForm: React.FC<MedicineFormProps> = ({ onSave, existingMedicines }) => {
  const navigate = useNavigate();
  const { id } = useParams();
  
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showPreview, setShowPreview] = useState(false);

  const [formData, setFormData] = useState<Partial<Medicine>>({
    name: '',
    uses: '',
    benefits: '',
    ingredients: '',
    dosage: '',
    side_effects: '',
    warnings: '',
    drug_class: '',
    alternatives: '',
    price: '',
    symptoms_keywords: [],
    category: Category.GENERAL,
    form_factor: FormFactor.TABLET,
    stock_status: StockStatus.IN_STOCK,
    quantity: 0,
    expiry_date: '',
    storage_location: '',
    reference_links: [],
    personal_notes: '',
  });

  useEffect(() => {
    if (id) {
      const existing = existingMedicines.find(m => m.id === id);
      if (existing) setFormData(existing);
    }
  }, [id, existingMedicines]);

  const handleAutoFetch = async () => {
    if (!formData.name) {
      setError("Please enter a medicine name first.");
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const details = await fetchMedicineDetails(formData.name);
      setFormData(prev => ({ ...prev, ...details }));
      setShowPreview(true);
    } catch (err: any) {
      setError(err.message || "Failed to fetch medicine details.");
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name) return;

    const newMedicine: Medicine = {
      ...(formData as Medicine),
      id: formData.id || crypto.randomUUID(),
      alphabet_letter: formData.name.charAt(0).toUpperCase(),
      created_at: formData.created_at || Date.now(),
    };

    onSave(newMedicine);
    navigate('/');
  };

  return (
    <div className="max-w-4xl mx-auto pb-12 animate-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-3xl font-bold text-slate-900">{id ? 'Edit Medicine' : 'Add New Medicine'}</h2>
          <p className="text-slate-500 mt-1">Provide full details or use AI to auto-fill.</p>
        </div>
        <button 
          onClick={() => navigate(-1)}
          className="p-2 text-slate-400 hover:text-slate-600 transition-colors"
        >
          <X size={24} />
        </button>
      </div>

      {error && (
        <div className="mb-6 p-4 bg-rose-50 border border-rose-200 rounded-xl text-rose-700 flex items-center gap-3">
          <AlertCircle size={20} />
          <p className="font-medium text-sm">{error}</p>
        </div>
      )}

      <form onSubmit={handleSave} className="space-y-8">
        {/* Core Info */}
        <section className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-6">
          <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2 border-b border-slate-100 pb-4 mb-4">
            <Info className="text-indigo-600" size={20} />
            Basic Information
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="md:col-span-2">
              <label className="block text-sm font-bold text-slate-700 mb-1.5">Medicine Name *</label>
              <div className="flex gap-2">
                <input 
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="flex-1 bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
                  placeholder="e.g. Paracetamol, Ibuprofen..."
                />
                <button 
                  type="button"
                  onClick={handleAutoFetch}
                  disabled={loading || !formData.name}
                  className="bg-indigo-600 text-white px-6 py-2.5 rounded-xl font-bold flex items-center gap-2 hover:bg-indigo-700 disabled:opacity-50 transition-all shadow-md shadow-indigo-100"
                >
                  {loading ? <Loader2 className="animate-spin" size={20} /> : <Sparkles size={20} />}
                  Auto-Fill
                </button>
              </div>
            </div>

            <div>
              <label className="block text-sm font-bold text-slate-700 mb-1.5">Category</label>
              <select 
                name="category"
                value={formData.category}
                onChange={handleChange}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 outline-none focus:ring-2 focus:ring-indigo-500"
              >
                {Object.values(Category).map(cat => <option key={cat} value={cat}>{cat}</option>)}
              </select>
            </div>

            <div>
              <label className="block text-sm font-bold text-slate-700 mb-1.5">Form Factor</label>
              <select 
                name="form_factor"
                value={formData.form_factor}
                onChange={handleChange}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 outline-none focus:ring-2 focus:ring-indigo-500"
              >
                {Object.values(FormFactor).map(ff => <option key={ff} value={ff}>{ff}</option>)}
              </select>
            </div>
          </div>
        </section>

        {/* Medical Details */}
        <section className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-6">
          <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2 border-b border-slate-100 pb-4">
            <Layers className="text-indigo-600" size={20} />
            Medical Information
          </h3>
          
          <div className="grid grid-cols-1 gap-6">
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-1.5">Uses & Purpose</label>
              <textarea 
                name="uses"
                value={formData.uses}
                onChange={handleChange}
                rows={3}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-1.5">Ingredients</label>
                <input 
                  type="text"
                  name="ingredients"
                  value={formData.ingredients}
                  onChange={handleChange}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-1.5">Drug Class</label>
                <input 
                  type="text"
                  name="drug_class"
                  value={formData.drug_class}
                  onChange={handleChange}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-1.5">Dosage Guidelines</label>
              <textarea 
                name="dosage"
                value={formData.dosage}
                onChange={handleChange}
                rows={2}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 outline-none focus:ring-2 focus:ring-indigo-500"
                placeholder="e.g. 500mg twice daily after meals..."
              />
              <p className="text-[10px] text-amber-600 mt-2 italic flex items-center gap-1">
                <ShieldAlert size={12} /> General informational purpose only. Consult a healthcare professional.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-1.5">Side Effects</label>
                <textarea 
                  name="side_effects"
                  value={formData.side_effects}
                  onChange={handleChange}
                  rows={2}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-1.5 text-rose-700">Critical Warnings</label>
                <textarea 
                  name="warnings"
                  value={formData.warnings}
                  onChange={handleChange}
                  rows={2}
                  className="w-full bg-rose-50/30 border border-rose-100 rounded-xl px-4 py-2.5 outline-none focus:ring-2 focus:ring-rose-500 text-rose-900"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Inventory & Tracking */}
        <section className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-6">
          <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2 border-b border-slate-100 pb-4">
            <Box className="text-indigo-600" size={20} />
            Stock & Storage
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-1.5">Stock Status</label>
              <select 
                name="stock_status"
                value={formData.stock_status}
                onChange={handleChange}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 outline-none focus:ring-2 focus:ring-indigo-500"
              >
                {Object.values(StockStatus).map(ss => <option key={ss} value={ss}>{ss}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-1.5">Quantity</label>
              <input 
                type="number"
                name="quantity"
                value={formData.quantity}
                onChange={handleChange}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-1.5 flex items-center gap-1">
                <Calendar size={14} /> Expiry Date
              </label>
              <input 
                type="date"
                name="expiry_date"
                value={formData.expiry_date}
                onChange={handleChange}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-1.5 flex items-center gap-1">
                <MapPin size={14} /> Storage Location
              </label>
              <input 
                type="text"
                name="storage_location"
                value={formData.storage_location}
                onChange={handleChange}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 outline-none focus:ring-2 focus:ring-indigo-500"
                placeholder="e.g. Floor 2 / Emergency Kit"
              />
            </div>
             <div>
              <label className="block text-sm font-bold text-slate-700 mb-1.5">Price (Optional)</label>
              <input 
                type="text"
                name="price"
                value={formData.price}
                onChange={handleChange}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 outline-none focus:ring-2 focus:ring-indigo-500"
                placeholder="e.g. $10.99"
              />
            </div>
          </div>
        </section>

        {/* Personal Notes & Reference */}
        <section className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-6">
          <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2 border-b border-slate-100 pb-4">
            <FileText className="text-indigo-600" size={20} />
            Notes & References
          </h3>
          
          <div>
            <label className="block text-sm font-bold text-slate-700 mb-1.5">Personal Notes</label>
            <textarea 
              name="personal_notes"
              value={formData.personal_notes}
              onChange={handleChange}
              rows={3}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 outline-none focus:ring-2 focus:ring-indigo-500"
              placeholder="Private notes about your experience or reminders..."
            />
          </div>
        </section>

        {/* Action Buttons */}
        <div className="flex gap-4 sticky bottom-8 bg-white/80 backdrop-blur-md p-4 rounded-2xl border border-slate-200 shadow-xl">
          <button 
            type="button" 
            onClick={() => navigate(-1)}
            className="flex-1 px-6 py-4 rounded-xl font-bold border border-slate-200 hover:bg-slate-50 transition-colors"
          >
            Cancel
          </button>
          <button 
            type="submit"
            className="flex-[2] bg-indigo-600 text-white px-6 py-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-200 active:scale-95"
          >
            <Save size={20} />
            {id ? 'Update Medicine' : 'Confirm & Save Medicine'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default MedicineForm;

// Helper icons needed inside components
const ShieldAlert: React.FC<{size: number}> = ({size}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10"/><path d="M12 8v4"/><path d="M12 16h.01"/></svg>
);
