
import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Medicine, StockStatus } from '../types';
import { 
  ArrowLeft, 
  Edit3, 
  Trash2, 
  ExternalLink, 
  ShieldAlert, 
  MapPin, 
  Package, 
  Calendar,
  Layers,
  Activity,
  AlertTriangle
} from 'lucide-react';
import { CATEGORY_COLORS, CATEGORY_TAG_COLORS } from '../constants';

interface MedicineDetailsProps {
  medicines: Medicine[];
  onDelete: (id: string) => void;
}

const MedicineDetails: React.FC<MedicineDetailsProps> = ({ medicines, onDelete }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const medicine = medicines.find(m => m.id === id);

  if (!medicine) {
    return (
      <div className="text-center py-20 space-y-4">
        <p className="text-slate-400">Medicine not found.</p>
        <button onClick={() => navigate('/directory')} className="text-indigo-600 font-bold underline">Go Back</button>
      </div>
    );
  }

  const isExpired = new Date(medicine.expiry_date) < new Date();
  const isExpiringSoon = !isExpired && new Date(medicine.expiry_date) < new Date(Date.now() + 30 * 24 * 60 * 60 * 1000);

  const handleDelete = () => {
    if (confirm("Are you sure you want to remove this medicine?")) {
      onDelete(medicine.id);
      navigate('/directory');
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-500 pb-20">
      {/* Header & Controls */}
      <div className="flex flex-col md:flex-row justify-between items-start gap-4">
        <button 
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-slate-500 hover:text-slate-800 transition-colors font-semibold"
        >
          <ArrowLeft size={20} /> Back to Directory
        </button>
        <div className="flex gap-2 w-full md:w-auto">
          <button 
            onClick={() => navigate(`/edit/${medicine.id}`)}
            className="flex-1 md:flex-none flex items-center justify-center gap-2 bg-white border border-slate-200 px-4 py-2 rounded-xl font-bold text-slate-700 hover:bg-slate-50 shadow-sm"
          >
            <Edit3 size={18} /> Edit
          </button>
          <button 
            onClick={handleDelete}
            className="flex-1 md:flex-none flex items-center justify-center gap-2 bg-white border border-rose-100 px-4 py-2 rounded-xl font-bold text-rose-600 hover:bg-rose-50 shadow-sm"
          >
            <Trash2 size={18} /> Delete
          </button>
        </div>
      </div>

      {/* Hero Card */}
      <div className="bg-white rounded-[2rem] border border-slate-200 shadow-xl overflow-hidden">
        {isExpired && (
          <div className="bg-rose-600 text-white px-6 py-3 flex items-center justify-center gap-3 font-black uppercase tracking-widest text-sm animate-pulse">
            <ShieldAlert size={20} /> Expired Medicine - Do Not Use
          </div>
        )}
        {isExpiringSoon && (
          <div className="bg-amber-500 text-white px-6 py-3 flex items-center justify-center gap-3 font-black uppercase tracking-widest text-sm">
            <AlertTriangle size={20} /> Expiring Soon
          </div>
        )}
        
        <div className="p-8 md:p-12">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <span className={`px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-widest border-2 ${CATEGORY_COLORS[medicine.category]}`}>
                  {medicine.category}
                </span>
                <span className="bg-slate-100 text-slate-600 px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-widest border-2 border-slate-200">
                  {medicine.form_factor}
                </span>
              </div>
              <h1 className="text-5xl font-black text-slate-900 leading-none">{medicine.name}</h1>
              <p className="text-xl text-slate-500 italic font-medium">{medicine.drug_class}</p>
            </div>

            <div className="flex flex-col items-end gap-3">
              <div className="text-right">
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Inventory Status</p>
                <p className={`text-2xl font-black ${
                  medicine.stock_status === StockStatus.IN_STOCK ? 'text-green-600' : 
                  medicine.stock_status === StockStatus.LOW ? 'text-amber-500' : 'text-rose-600'
                }`}>
                  {medicine.stock_status}
                </p>
              </div>
              {medicine.price && (
                <div className="text-right">
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Typical Price</p>
                  <p className="text-2xl font-black text-slate-900">{medicine.price}</p>
                </div>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Left Column: Details */}
            <div className="space-y-10">
              <section className="space-y-3">
                <h3 className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-indigo-600">
                  <Activity size={16} /> Uses & Benefits
                </h3>
                <p className="text-slate-700 leading-relaxed text-lg">{medicine.uses}</p>
                <div className="mt-4 p-4 bg-indigo-50/50 rounded-2xl border border-indigo-100/50">
                  <p className="text-sm font-bold text-indigo-900 mb-1">Key Benefits:</p>
                  <p className="text-sm text-indigo-700">{medicine.benefits}</p>
                </div>
              </section>

              <section className="space-y-3">
                <h3 className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-slate-600">
                  <ShieldAlert size={16} /> Common Side Effects
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed">{medicine.side_effects}</p>
              </section>

              <section className="space-y-3">
                <h3 className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-rose-600">
                  <AlertTriangle size={16} /> Important Warnings
                </h3>
                <div className="p-6 bg-rose-50 rounded-2xl border border-rose-100 text-rose-900 text-sm font-semibold leading-relaxed">
                  {medicine.warnings}
                </div>
              </section>
            </div>

            {/* Right Column: Practical Info */}
            <div className="space-y-8 bg-slate-50 p-8 rounded-3xl border border-slate-100">
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">Quantity</p>
                  <div className="flex items-center gap-2 text-slate-900">
                    <Package size={20} className="text-indigo-600" />
                    <span className="text-xl font-bold">{medicine.quantity} units</span>
                  </div>
                </div>
                <div>
                  <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">Expiry</p>
                  <div className="flex items-center gap-2 text-slate-900">
                    <Calendar size={20} className="text-indigo-600" />
                    <span className={`text-xl font-bold ${isExpired ? 'text-rose-600' : ''}`}>{new Date(medicine.expiry_date).toLocaleDateString()}</span>
                  </div>
                </div>
                <div className="col-span-2">
                  <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">Storage Location</p>
                  <div className="flex items-center gap-2 text-slate-900">
                    <MapPin size={20} className="text-indigo-600" />
                    <span className="text-xl font-bold">{medicine.storage_location || "Not specified"}</span>
                  </div>
                </div>
              </div>

              <div className="h-px bg-slate-200"></div>

              <div className="space-y-4">
                <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">Ingredients</p>
                <p className="text-sm font-bold text-slate-700">{medicine.ingredients}</p>
              </div>

              <div className="space-y-4">
                <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">Dosage Information</p>
                <div className="p-4 bg-white rounded-xl border border-slate-200">
                  <p className="text-sm font-bold text-slate-900">{medicine.dosage}</p>
                  <p className="text-[10px] text-amber-600 mt-2 flex items-center gap-1 font-bold italic">
                    <ShieldAlert size={12} /> Informational only. Consult professional advice.
                  </p>
                </div>
              </div>

              {medicine.reference_links && medicine.reference_links.length > 0 && (
                <div className="space-y-3">
                  <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">Trusted References</p>
                  <div className="flex flex-wrap gap-2">
                    {medicine.reference_links.map((link, idx) => (
                      <a 
                        key={idx} 
                        href={link} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="flex items-center gap-1.5 text-xs font-bold text-indigo-600 hover:text-indigo-800 bg-white px-3 py-1.5 rounded-lg border border-indigo-100 transition-colors"
                      >
                        Source {idx + 1} <ExternalLink size={12} />
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {medicine.personal_notes && (
            <div className="mt-12 p-8 bg-amber-50/30 rounded-3xl border border-amber-100/50">
              <h4 className="text-xs font-black uppercase tracking-widest text-amber-700 mb-3">Personal Notes</h4>
              <p className="text-slate-700 italic leading-relaxed">{medicine.personal_notes}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default MedicineDetails;
