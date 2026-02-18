
import React, { useState, useEffect } from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './components/Dashboard';
import Directory from './components/Directory';
import MedicineForm from './components/MedicineForm';
import MedicineDetails from './components/MedicineDetails';
import SymptomChecker from './components/SymptomChecker';
import { Medicine } from './types';

const STORAGE_KEY = 'medsmart_pro_inventory';

const App: React.FC = () => {
  const [medicines, setMedicines] = useState<Medicine[]>([]);

  // Load from local storage
  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        setMedicines(JSON.parse(stored));
      } catch (e) {
        console.error("Failed to parse storage", e);
      }
    }
  }, []);

  // Save to local storage
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(medicines));
  }, [medicines]);

  const handleSaveMedicine = (medicine: Medicine) => {
    setMedicines(prev => {
      const idx = prev.findIndex(m => m.id === medicine.id);
      if (idx > -1) {
        const updated = [...prev];
        updated[idx] = medicine;
        return updated;
      }
      return [...prev, medicine];
    });
  };

  const handleDeleteMedicine = (id: string) => {
    setMedicines(prev => prev.filter(m => m.id !== id));
  };

  return (
    <HashRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Dashboard medicines={medicines} />} />
          <Route path="/directory" element={<Directory medicines={medicines} />} />
          <Route path="/symptoms" element={<SymptomChecker medicines={medicines} />} />
          <Route 
            path="/add" 
            element={<MedicineForm onSave={handleSaveMedicine} existingMedicines={medicines} />} 
          />
          <Route 
            path="/edit/:id" 
            element={<MedicineForm onSave={handleSaveMedicine} existingMedicines={medicines} />} 
          />
          <Route 
            path="/medicine/:id" 
            element={<MedicineDetails medicines={medicines} onDelete={handleDeleteMedicine} />} 
          />
          <Route path="/settings" element={
            <div className="space-y-8 max-w-2xl mx-auto py-12">
              <h2 className="text-3xl font-bold">Settings</h2>
              <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm space-y-6">
                <div>
                  <h3 className="font-bold text-lg mb-2">Inventory Management</h3>
                  <button 
                    onClick={() => { if(confirm("Erase all data?")) setMedicines([]); }}
                    className="bg-rose-50 text-rose-600 px-6 py-3 rounded-2xl font-bold hover:bg-rose-100 transition-colors"
                  >
                    Clear All Database
                  </button>
                </div>
                <div className="pt-6 border-t border-slate-100">
                  <h3 className="font-bold text-lg mb-2">About MedSmart Pro</h3>
                  <p className="text-slate-500 text-sm leading-relaxed">
                    MedSmart Pro is designed to help you organize your home pharmacy and make quick decisions based on the inventory you already have. 
                    It uses Gemini 3 Flash to help automate data entry and intelligently match symptoms to remedies.
                  </p>
                </div>
              </div>
            </div>
          } />
        </Routes>
      </Layout>
    </HashRouter>
  );
};

export default App;
