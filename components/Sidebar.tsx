
import React from 'react';
import { AppTab } from '../types';
import { LayoutDashboard, UserCircle, FileText, BrainCircuit, Map, Home } from 'lucide-react';

interface SidebarProps {
  activeTab: AppTab;
  onTabChange: (tab: AppTab) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeTab, onTabChange }) => {
  const items = [
    { id: AppTab.WELCOME, label: 'Overview', icon: Home },
    { id: AppTab.PROFILE, label: 'User Profile', icon: UserCircle },
    { id: AppTab.RESUME, label: 'Resume Analyzer', icon: FileText },
    { id: AppTab.QUIZ, label: 'Aptitude Quiz', icon: BrainCircuit },
    { id: AppTab.DASHBOARD, label: 'Skill Analytics', icon: LayoutDashboard },
    { id: AppTab.ROADMAP, label: 'Career Roads', icon: Map },
  ];

  return (
    <div className="w-64 bg-white border-r h-screen fixed left-0 top-0 flex flex-col p-4 shadow-sm z-50">
      <div className="flex items-center gap-3 mb-8 px-2">
        <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-indigo-200">
          <BrainCircuit size={24} />
        </div>
        <h1 className="font-bold text-xl tracking-tight text-slate-800">PathFinder<span className="text-indigo-600">AI</span></h1>
      </div>
      
      <nav className="flex-1 space-y-1">
        {items.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onTabChange(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all ${
                isActive 
                ? 'bg-indigo-50 text-indigo-700' 
                : 'text-slate-500 hover:bg-slate-50 hover:text-slate-800'
              }`}
            >
              <Icon size={18} className={isActive ? 'text-indigo-600' : 'text-slate-400'} />
              {item.label}
            </button>
          );
        })}
      </nav>

      <div className="mt-auto pt-6 border-t border-slate-100">
        <div className="bg-slate-50 rounded-lg p-4">
          <p className="text-xs text-slate-400 font-medium uppercase tracking-wider mb-2">Powered by</p>
          <p className="text-sm font-semibold text-slate-700">Google Gemini Pro</p>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
