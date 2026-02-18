
import React from 'react';
import { NavLink } from 'react-router-dom';
import { Home, ClipboardList, Activity, PlusCircle, Settings, ShieldAlert } from 'lucide-react';
import { DISCLAIMER_TEXT } from '../constants';

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      {/* Navbar */}
      <header className="sticky top-0 z-50 bg-white border-b border-slate-200 shadow-sm px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white">
            <Activity size={24} />
          </div>
          <div>
            <h1 className="font-bold text-lg leading-tight">MedSmart Pro</h1>
            <p className="text-[10px] text-slate-400 font-medium uppercase tracking-wider">Health Management</p>
          </div>
        </div>
        
        <nav className="hidden md:flex items-center gap-6">
          <NavLink to="/" className={({ isActive }) => `flex items-center gap-1.5 font-medium transition-colors ${isActive ? 'text-indigo-600' : 'text-slate-500 hover:text-indigo-600'}`}>
            <Home size={18} /> Dashboard
          </NavLink>
          <NavLink to="/directory" className={({ isActive }) => `flex items-center gap-1.5 font-medium transition-colors ${isActive ? 'text-indigo-600' : 'text-slate-500 hover:text-indigo-600'}`}>
            <ClipboardList size={18} /> A-Z Directory
          </NavLink>
          <NavLink to="/symptoms" className={({ isActive }) => `flex items-center gap-1.5 font-medium transition-colors ${isActive ? 'text-indigo-600' : 'text-slate-500 hover:text-indigo-600'}`}>
            <Activity size={18} /> Symptom Match
          </NavLink>
        </nav>

        <NavLink to="/add" className="bg-indigo-600 text-white px-4 py-2 rounded-lg font-semibold flex items-center gap-2 hover:bg-indigo-700 transition-all shadow-md hover:shadow-lg active:scale-95">
          <PlusCircle size={20} />
          <span className="hidden sm:inline">Add Medicine</span>
        </NavLink>
      </header>

      {/* Main Content */}
      <main className="flex-1 container mx-auto px-4 py-8 max-w-5xl">
        {children}
      </main>

      {/* Footer Disclaimer */}
      <footer className="bg-white border-t border-slate-200 p-6 mt-auto">
        <div className="container mx-auto max-w-5xl flex flex-col md:flex-row items-center gap-4 text-center md:text-left">
          <div className="bg-amber-50 p-3 rounded-full text-amber-600">
            <ShieldAlert size={24} />
          </div>
          <div className="flex-1">
            <h3 className="font-bold text-sm text-slate-800 uppercase tracking-wide">Legal Disclaimer</h3>
            <p className="text-xs text-slate-500 mt-1 leading-relaxed">
              {DISCLAIMER_TEXT}
            </p>
          </div>
          <div className="flex gap-4">
             <NavLink to="/settings" className="text-slate-400 hover:text-slate-600 transition-colors">
               <Settings size={20} />
             </NavLink>
          </div>
        </div>
      </footer>

      {/* Mobile Bottom Bar */}
      <nav className="md:hidden sticky bottom-0 z-50 bg-white border-t border-slate-200 flex justify-around items-center h-16 px-2">
        <NavLink to="/" className={({ isActive }) => `flex flex-col items-center gap-1 text-[10px] font-medium transition-colors ${isActive ? 'text-indigo-600' : 'text-slate-400'}`}>
          <Home size={20} /> Dashboard
        </NavLink>
        <NavLink to="/directory" className={({ isActive }) => `flex flex-col items-center gap-1 text-[10px] font-medium transition-colors ${isActive ? 'text-indigo-600' : 'text-slate-400'}`}>
          <ClipboardList size={20} /> Directory
        </NavLink>
        <NavLink to="/symptoms" className={({ isActive }) => `flex flex-col items-center gap-1 text-[10px] font-medium transition-colors ${isActive ? 'text-indigo-600' : 'text-slate-400'}`}>
          <Activity size={20} /> Match
        </NavLink>
        <NavLink to="/settings" className={({ isActive }) => `flex flex-col items-center gap-1 text-[10px] font-medium transition-colors ${isActive ? 'text-indigo-600' : 'text-slate-400'}`}>
          <Settings size={20} /> Settings
        </NavLink>
      </nav>
    </div>
  );
};

export default Layout;
