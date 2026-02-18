
import React, { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Medicine, StockStatus } from '../types';
import { 
  Plus, 
  Search, 
  Stethoscope, 
  Box, 
  AlertTriangle, 
  Clock, 
  ChevronRight,
  List
} from 'lucide-react';
import { CATEGORY_TAG_COLORS } from '../constants';

interface DashboardProps {
  medicines: Medicine[];
}

const Dashboard: React.FC<DashboardProps> = ({ medicines }) => {
  const navigate = useNavigate();

  const stats = useMemo(() => {
    const now = new Date();
    const thirtyDaysFromNow = new Date(now.getTime() + 30 * 24 * 60 * 60 * 1000);
    
    return {
      total: medicines.length,
      lowStock: medicines.filter(m => m.stock_status === StockStatus.LOW || m.stock_status === StockStatus.OUT_OF_STOCK).length,
      expiringSoon: medicines.filter(m => {
        const expiry = new Date(m.expiry_date);
        return expiry <= thirtyDaysFromNow && expiry >= now;
      }).length,
      expired: medicines.filter(m => new Date(m.expiry_date) < now).length
    };
  }, [medicines]);

  const recentMedicines = useMemo(() => {
    return [...medicines].sort((a, b) => b.created_at - a.created_at).slice(0, 5);
  }, [medicines]);

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold text-slate-900">Dashboard</h2>
          <p className="text-slate-500 mt-1">Manage your medication and supplies efficiently.</p>
        </div>
        <div className="flex gap-2">
           <button 
            onClick={() => navigate('/directory')}
            className="flex-1 md:flex-none flex items-center justify-center gap-2 bg-white border border-slate-200 px-4 py-2.5 rounded-xl text-slate-700 font-semibold hover:bg-slate-50 transition-colors shadow-sm"
          >
            <Search size={18} /> Search
          </button>
          <button 
            onClick={() => navigate('/add')}
            className="flex-1 md:flex-none flex items-center justify-center gap-2 bg-indigo-600 px-4 py-2.5 rounded-xl text-white font-semibold hover:bg-indigo-700 transition-colors shadow-md shadow-indigo-100"
          >
            <Plus size={18} /> Add New
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex flex-col gap-3">
          <div className="bg-indigo-50 text-indigo-600 w-10 h-10 rounded-lg flex items-center justify-center">
            <Box size={20} />
          </div>
          <div>
            <p className="text-slate-500 text-xs font-semibold uppercase tracking-wider">Total Meds</p>
            <p className="text-2xl font-bold text-slate-900">{stats.total}</p>
          </div>
        </div>
        
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex flex-col gap-3">
          <div className="bg-amber-50 text-amber-600 w-10 h-10 rounded-lg flex items-center justify-center">
            <AlertTriangle size={20} />
          </div>
          <div>
            <p className="text-slate-500 text-xs font-semibold uppercase tracking-wider">Low Stock</p>
            <p className="text-2xl font-bold text-slate-900">{stats.lowStock}</p>
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex flex-col gap-3">
          <div className="bg-rose-50 text-rose-600 w-10 h-10 rounded-lg flex items-center justify-center">
            <Clock size={20} />
          </div>
          <div>
            <p className="text-slate-500 text-xs font-semibold uppercase tracking-wider">Expiring Soon</p>
            <p className="text-2xl font-bold text-slate-900">{stats.expiringSoon}</p>
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex flex-col gap-3">
          <div className="bg-slate-50 text-slate-600 w-10 h-10 rounded-lg flex items-center justify-center">
            <Stethoscope size={20} />
          </div>
          <div>
            <p className="text-slate-500 text-xs font-semibold uppercase tracking-wider">Matches Available</p>
            <p className="text-2xl font-bold text-slate-900">{medicines.length > 0 ? "Ready" : "0"}</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Quick Actions Card */}
        <div className="lg:col-span-1 space-y-4">
          <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
            Quick Actions
          </h3>
          <div className="grid grid-cols-1 gap-3">
            <button 
              onClick={() => navigate('/symptoms')}
              className="flex items-center gap-4 p-4 bg-indigo-50 rounded-2xl border border-indigo-100 hover:bg-indigo-100 transition-colors group text-left"
            >
              <div className="bg-indigo-600 text-white p-3 rounded-xl shadow-lg shadow-indigo-200 group-hover:scale-110 transition-transform">
                <Stethoscope size={24} />
              </div>
              <div>
                <p className="font-bold text-indigo-900">Symptom Checker</p>
                <p className="text-xs text-indigo-700/70">Find meds by symptoms</p>
              </div>
              <ChevronRight className="ml-auto text-indigo-400" size={20} />
            </button>

            <button 
              onClick={() => navigate('/directory')}
              className="flex items-center gap-4 p-4 bg-slate-100 rounded-2xl border border-slate-200 hover:bg-slate-200 transition-colors group text-left"
            >
              <div className="bg-slate-800 text-white p-3 rounded-xl shadow-lg shadow-slate-200 group-hover:scale-110 transition-transform">
                <List size={24} />
              </div>
              <div>
                <p className="font-bold text-slate-900">A-Z Directory</p>
                <p className="text-xs text-slate-600">Full medicine database</p>
              </div>
              <ChevronRight className="ml-auto text-slate-400" size={20} />
            </button>
          </div>
        </div>

        {/* Recently Added Table */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold text-slate-900">Recently Added</h3>
            <button onClick={() => navigate('/directory')} className="text-indigo-600 text-sm font-semibold hover:underline">View All</button>
          </div>
          
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            {recentMedicines.length === 0 ? (
              <div className="p-12 text-center">
                <p className="text-slate-400 italic">No medicines added yet.</p>
              </div>
            ) : (
              <table className="w-full text-left">
                <thead className="bg-slate-50 border-b border-slate-100">
                  <tr>
                    <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Medicine</th>
                    <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Category</th>
                    <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Stock</th>
                    <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider"></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {recentMedicines.map((med) => (
                    <tr 
                      key={med.id} 
                      className="hover:bg-slate-50 transition-colors cursor-pointer"
                      onClick={() => navigate(`/medicine/${med.id}`)}
                    >
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className={`w-2 h-2 rounded-full ${CATEGORY_TAG_COLORS[med.category]}`}></div>
                          <span className="font-semibold text-slate-900">{med.name}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className="text-sm text-slate-600">{med.category}</span>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`text-xs font-bold px-2 py-1 rounded-full ${
                          med.stock_status === StockStatus.IN_STOCK ? 'bg-green-100 text-green-700' : 
                          med.stock_status === StockStatus.LOW ? 'bg-amber-100 text-amber-700' : 'bg-rose-100 text-rose-700'
                        }`}>
                          {med.stock_status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <ChevronRight className="inline-block text-slate-300" size={18} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
