
import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Medicine, Category, StockStatus } from '../types';
import { Search, Filter, ChevronRight, Hash, Box, Calendar } from 'lucide-react';
import { ALPHABET, CATEGORY_TAG_COLORS } from '../constants';

interface DirectoryProps {
  medicines: Medicine[];
}

const Directory: React.FC<DirectoryProps> = ({ medicines }) => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedLetter, setSelectedLetter] = useState<string | null>(null);
  const [activeFilter, setActiveFilter] = useState<string>('All');

  const filteredMedicines = useMemo(() => {
    return medicines.filter(m => {
      const matchesSearch = m.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                            m.uses.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            m.category.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesLetter = selectedLetter ? m.alphabet_letter === selectedLetter : true;
      const matchesFilter = activeFilter === 'All' || 
                           m.category === activeFilter || 
                           (activeFilter === 'Low Stock' && m.stock_status !== StockStatus.IN_STOCK) ||
                           (activeFilter === 'Expiring' && new Date(m.expiry_date) < new Date(Date.now() + 30 * 24 * 60 * 60 * 1000));
      
      return matchesSearch && matchesLetter && matchesFilter;
    }).sort((a, b) => a.name.localeCompare(b.name));
  }, [medicines, searchTerm, selectedLetter, activeFilter]);

  const groupedMedicines = useMemo(() => {
    const groups: Record<string, Medicine[]> = {};
    filteredMedicines.forEach(m => {
      const letter = m.alphabet_letter;
      if (!groups[letter]) groups[letter] = [];
      groups[letter].push(m);
    });
    return groups;
  }, [filteredMedicines]);

  const categories = ['All', ...Object.values(Category), 'Low Stock', 'Expiring'];

  return (
    <div className="space-y-6 relative pb-20">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="flex-1 space-y-4">
          <h2 className="text-3xl font-bold text-slate-900">Medicine Directory</h2>
          <div className="relative group">
            <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none text-slate-400 group-focus-within:text-indigo-600 transition-colors">
              <Search size={22} />
            </div>
            <input 
              type="text"
              placeholder="Search by name, category, or symptoms..."
              className="w-full bg-white border border-slate-200 h-14 pl-14 pr-4 rounded-2xl outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all shadow-sm"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>
      </div>

      <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setActiveFilter(cat)}
            className={`whitespace-nowrap px-4 py-2 rounded-xl text-sm font-bold transition-all border ${
              activeFilter === cat 
              ? 'bg-indigo-600 text-white border-indigo-600 shadow-lg shadow-indigo-100' 
              : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="flex gap-6">
        {/* Main List */}
        <div className="flex-1 space-y-10 min-h-[60vh]">
          {Object.keys(groupedMedicines).length === 0 ? (
            <div className="bg-white rounded-3xl p-12 text-center border border-slate-200 shadow-sm">
              <div className="bg-slate-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 text-slate-300">
                <Search size={40} />
              </div>
              <h3 className="text-xl font-bold text-slate-800">No medicines found</h3>
              <p className="text-slate-500 mt-2">Try adjusting your search or filters.</p>
              <button 
                onClick={() => {setSearchTerm(''); setSelectedLetter(null); setActiveFilter('All');}}
                className="mt-6 text-indigo-600 font-bold hover:underline"
              >
                Reset All Filters
              </button>
            </div>
          ) : (
            Object.keys(groupedMedicines).sort().map(letter => (
              <div key={letter} id={`letter-${letter}`} className="scroll-mt-24">
                <div className="flex items-center gap-4 mb-4">
                  <div className="bg-indigo-600 text-white w-10 h-10 rounded-xl flex items-center justify-center font-bold text-xl shadow-lg shadow-indigo-100">
                    {letter}
                  </div>
                  <div className="h-px flex-1 bg-slate-200"></div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {groupedMedicines[letter].map(med => (
                    <div 
                      key={med.id}
                      onClick={() => navigate(`/medicine/${med.id}`)}
                      className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md hover:border-indigo-200 transition-all cursor-pointer group"
                    >
                      <div className="flex justify-between items-start mb-3">
                        <div className="flex items-center gap-3">
                          <div className={`w-3 h-3 rounded-full ${CATEGORY_TAG_COLORS[med.category]}`}></div>
                          <h4 className="font-bold text-slate-900 text-lg group-hover:text-indigo-600 transition-colors">{med.name}</h4>
                        </div>
                        <span className={`text-[10px] font-bold px-2 py-1 rounded-full uppercase tracking-wider ${
                          med.stock_status === StockStatus.IN_STOCK ? 'bg-green-50 text-green-700' : 
                          med.stock_status === StockStatus.LOW ? 'bg-amber-50 text-amber-700' : 'bg-rose-50 text-rose-700'
                        }`}>
                          {med.stock_status}
                        </span>
                      </div>
                      <p className="text-slate-500 text-sm line-clamp-2 mb-4 leading-relaxed">
                        {med.uses || "No description provided."}
                      </p>
                      <div className="flex items-center justify-between mt-auto pt-4 border-t border-slate-50">
                        <div className="flex gap-4">
                          <div className="flex items-center gap-1.5 text-xs text-slate-400">
                            <Box size={14} /> {med.quantity} qty
                          </div>
                          <div className="flex items-center gap-1.5 text-xs text-slate-400">
                            <Calendar size={14} /> {new Date(med.expiry_date).toLocaleDateString()}
                          </div>
                        </div>
                        <ChevronRight size={18} className="text-slate-300 group-hover:text-indigo-600 group-hover:translate-x-1 transition-all" />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))
          )}
        </div>

        {/* Sidebar Index */}
        <div className="hidden lg:block sticky top-24 self-start space-y-1">
          <button 
            onClick={() => {
              setSelectedLetter(null);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className={`w-10 h-10 rounded-xl flex items-center justify-center text-xs font-bold transition-all ${!selectedLetter ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-100' : 'text-slate-400 hover:bg-slate-100'}`}
          >
            <Hash size={16} />
          </button>
          {ALPHABET.map(letter => {
            const hasMeds = medicines.some(m => m.alphabet_letter === letter);
            return (
              <button
                key={letter}
                disabled={!hasMeds}
                onClick={() => {
                  setSelectedLetter(letter);
                  document.getElementById(`letter-${letter}`)?.scrollIntoView({ behavior: 'smooth' });
                }}
                className={`w-10 h-10 rounded-xl flex items-center justify-center text-xs font-bold transition-all ${
                  selectedLetter === letter 
                  ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-100' 
                  : hasMeds ? 'text-slate-600 hover:bg-slate-100 cursor-pointer' : 'text-slate-200 cursor-default'
                }`}
              >
                {letter}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Directory;
