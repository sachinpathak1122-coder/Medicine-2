
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Medicine, MatchResult, StockStatus } from '../types';
import { matchSymptomsWithMedicines } from '../services/geminiService';
import { 
  Stethoscope, 
  Search, 
  Plus, 
  X, 
  Loader2, 
  AlertCircle,
  ChevronRight,
  Zap
} from 'lucide-react';
import { CATEGORY_TAG_COLORS } from '../constants';

interface SymptomCheckerProps {
  medicines: Medicine[];
}

const SymptomChecker: React.FC<SymptomCheckerProps> = ({ medicines }) => {
  const navigate = useNavigate();
  const [input, setInput] = useState('');
  const [symptoms, setSymptoms] = useState<string[]>([]);
  const [results, setResults] = useState<MatchResult[]>([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);

  const handleAddSymptom = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim() && !symptoms.includes(input.trim().toLowerCase())) {
      setSymptoms([...symptoms, input.trim().toLowerCase()]);
      setInput('');
    }
  };

  const removeSymptom = (s: string) => {
    setSymptoms(symptoms.filter(symp => symp !== s));
  };

  const handleMatch = async () => {
    if (symptoms.length === 0) return;
    setLoading(true);
    setSearched(true);
    try {
      const matchResults = await matchSymptomsWithMedicines(symptoms, medicines);
      setResults(matchResults);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in duration-500">
      <div className="text-center space-y-2">
        <div className="bg-indigo-100 text-indigo-600 w-16 h-16 rounded-3xl flex items-center justify-center mx-auto mb-4 shadow-lg shadow-indigo-50">
          <Stethoscope size={32} />
        </div>
        <h2 className="text-3xl font-bold text-slate-900">Symptom Matcher</h2>
        <p className="text-slate-500 max-w-md mx-auto">
          Enter your symptoms to find potential remedies from your stored medicine cabinet.
        </p>
      </div>

      <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-xl space-y-6">
        <form onSubmit={handleAddSymptom} className="relative group">
          <input 
            type="text"
            className="w-full bg-slate-50 border border-slate-200 h-16 pl-6 pr-32 rounded-2xl outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all font-medium text-lg"
            placeholder="Type a symptom (e.g. fever, headache)..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          <button 
            type="submit"
            className="absolute right-3 top-3 bottom-3 bg-indigo-600 text-white px-6 rounded-xl font-bold flex items-center gap-2 hover:bg-indigo-700 transition-all shadow-md shadow-indigo-100 active:scale-95"
          >
            <Plus size={20} /> Add
          </button>
        </form>

        <div className="flex flex-wrap gap-2 min-h-[44px]">
          {symptoms.length === 0 ? (
            <p className="text-slate-400 italic text-sm py-2">No symptoms added yet.</p>
          ) : (
            symptoms.map(s => (
              <span key={s} className="bg-indigo-100 text-indigo-700 font-bold text-sm px-4 py-2 rounded-full flex items-center gap-2 shadow-sm border border-indigo-200 animate-in zoom-in duration-300">
                {s}
                <button onClick={() => removeSymptom(s)} className="hover:text-indigo-900">
                  <X size={14} />
                </button>
              </span>
            ))
          )}
        </div>

        <button 
          onClick={handleMatch}
          disabled={loading || symptoms.length === 0}
          className="w-full bg-slate-900 text-white py-5 rounded-2xl font-bold text-lg flex items-center justify-center gap-3 hover:bg-slate-800 transition-all shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? <Loader2 className="animate-spin" size={24} /> : <Zap size={24} />}
          Find Matches in My Inventory
        </button>
      </div>

      {searched && !loading && (
        <div className="space-y-6 animate-in slide-in-from-top-4 duration-500">
          <h3 className="text-xl font-bold text-slate-900">Recommended Results</h3>
          
          {results.length === 0 ? (
            <div className="bg-amber-50 border border-amber-200 p-8 rounded-3xl text-center space-y-3">
              <AlertCircle size={40} className="mx-auto text-amber-500" />
              <p className="text-amber-800 font-bold text-lg">No direct matches found</p>
              <p className="text-amber-600 text-sm max-w-sm mx-auto">
                None of your currently stored medicines directly match these symptoms. 
                Please consult a healthcare professional for a proper diagnosis.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4">
              {results.map(result => {
                const med = medicines.find(m => m.id === result.medicineId);
                if (!med) return null;
                return (
                  <div 
                    key={med.id}
                    onClick={() => navigate(`/medicine/${med.id}`)}
                    className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-lg transition-all cursor-pointer flex flex-col md:flex-row gap-6"
                  >
                    <div className="flex-1 space-y-2">
                      <div className="flex items-center gap-3">
                        <div className={`w-3 h-3 rounded-full ${CATEGORY_TAG_COLORS[med.category]}`}></div>
                        <h4 className="font-bold text-slate-900 text-xl">{med.name}</h4>
                        <span className="text-sm font-medium text-slate-400 ml-2">{med.category}</span>
                      </div>
                      <p className="text-slate-600 text-sm leading-relaxed">{result.reason}</p>
                      
                      <div className="flex gap-4 pt-2">
                        <span className={`text-[10px] font-bold px-2 py-1 rounded-full uppercase ${
                          med.stock_status === StockStatus.IN_STOCK ? 'bg-green-50 text-green-700' : 
                          med.stock_status === StockStatus.LOW ? 'bg-amber-50 text-amber-700' : 'bg-rose-50 text-rose-700'
                        }`}>
                          {med.stock_status}
                        </span>
                        <span className="text-[10px] font-bold px-2 py-1 rounded-full uppercase bg-slate-100 text-slate-500">
                          {med.form_factor}
                        </span>
                      </div>
                    </div>

                    <div className="flex flex-row md:flex-col items-center justify-between md:justify-center md:items-end gap-2 border-t md:border-t-0 md:border-l border-slate-100 pt-4 md:pt-0 md:pl-6">
                      <div className="text-right">
                        <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Match Relevance</p>
                        <p className="text-4xl font-black text-indigo-600">{result.matchPercentage}%</p>
                      </div>
                      <ChevronRight size={24} className="text-slate-300" />
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default SymptomChecker;
