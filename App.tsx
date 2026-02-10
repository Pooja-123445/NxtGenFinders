
import React, { useState } from 'react';
import Assistant from './components/Assistant';
import { AppTab } from './types';
import { FEATURE_INFO } from './constants';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<AppTab>(AppTab.DASHBOARD);

  const renderDashboard = () => (
    <div className="space-y-6">
      <header className="px-4 pt-6">
        <div className="flex items-center justify-between mb-2">
          <h1 className="text-2xl font-bold text-slate-800">Hello, Farmer Friend!</h1>
          <button className="w-10 h-10 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center">
            <i className="fas fa-user"></i>
          </button>
        </div>
        <p className="text-slate-500 text-sm">GramPulse is monitoring your village today.</p>
      </header>

      {/* Feature Grid */}
      <div className="grid grid-cols-2 gap-4 px-4">
        {FEATURE_INFO.map(feature => (
          <button 
            key={feature.id}
            onClick={() => setActiveTab(feature.id as AppTab)}
            className={`${feature.bg} p-5 rounded-3xl border border-white flex flex-col items-start gap-3 text-left transition-transform active:scale-95 shadow-sm`}
          >
            <div className={`w-10 h-10 rounded-xl bg-white shadow-sm flex items-center justify-center ${feature.color}`}>
              {feature.icon}
            </div>
            <div>
              <h3 className="font-semibold text-slate-800 text-sm">{feature.title}</h3>
              <p className="text-xs text-slate-500 mt-1">{feature.description}</p>
            </div>
          </button>
        ))}
      </div>

      {/* Quick Action Assistant */}
      <div className="px-4 pb-24">
        <div className="bg-emerald-600 rounded-3xl p-6 text-white shadow-lg relative overflow-hidden group">
          <div className="relative z-10">
            <h2 className="text-xl font-bold mb-2">Need Help?</h2>
            <p className="text-emerald-100 text-sm mb-4">Ask about seeds, soil, or any government subsidy program.</p>
            <button 
              onClick={() => setActiveTab(AppTab.WEATHER)} // Redirecting conceptually to 'Ask Me'
              className="bg-white text-emerald-600 px-6 py-2 rounded-full font-bold text-sm shadow-md"
            >
              Talk to GramPulse
            </button>
          </div>
          <i className="fas fa-robot text-8xl absolute -right-4 -bottom-4 text-emerald-500 opacity-20 transform -rotate-12"></i>
        </div>
      </div>
    </div>
  );

  const renderAssistantView = (title: string, subtitle: string) => (
    <div className="flex flex-col h-full bg-slate-50">
      <div className="p-4 pt-8 bg-white border-b border-slate-100 flex items-center gap-4">
        <button 
          onClick={() => setActiveTab(AppTab.DASHBOARD)}
          className="w-10 h-10 rounded-full flex items-center justify-center bg-slate-100 text-slate-600"
        >
          <i className="fas fa-arrow-left"></i>
        </button>
        <div>
          <h1 className="text-xl font-bold text-slate-800">{title}</h1>
          <p className="text-xs text-slate-500">{subtitle}</p>
        </div>
      </div>
      <div className="flex-1 overflow-hidden p-4 pb-24">
        <Assistant />
      </div>
    </div>
  );

  return (
    <div className="min-h-screen max-w-md mx-auto bg-slate-50 flex flex-col relative shadow-2xl overflow-hidden">
      {/* Dynamic Content */}
      <main className="flex-1 overflow-y-auto">
        {activeTab === AppTab.DASHBOARD && renderDashboard()}
        {activeTab === AppTab.WEATHER && renderAssistantView('Weather Advice', 'Personalized climate insights')}
        {activeTab === AppTab.CROPS && renderAssistantView('Crop Expert', 'Smart seed selection')}
        {activeTab === AppTab.WATER && renderAssistantView('Irrigation Help', 'Optimize your water usage')}
        {activeTab === AppTab.SCHEMES && renderAssistantView('Scheme Finder', 'Benefit from government aid')}
      </main>

      {/* Bottom Nav */}
      <nav className="fixed bottom-0 w-full max-w-md bg-white border-t border-slate-200 px-6 py-3 flex justify-between items-center z-50 rounded-t-3xl shadow-[0_-4px_20px_rgba(0,0,0,0.05)]">
        <NavItem 
          active={activeTab === AppTab.DASHBOARD} 
          icon="fas fa-home" 
          label="Home" 
          onClick={() => setActiveTab(AppTab.DASHBOARD)} 
        />
        <NavItem 
          active={activeTab === AppTab.WEATHER} 
          icon="fas fa-cloud-sun" 
          label="Weather" 
          onClick={() => setActiveTab(AppTab.WEATHER)} 
        />
        <NavItem 
          active={activeTab === AppTab.CROPS} 
          icon="fas fa-leaf" 
          label="Crops" 
          onClick={() => setActiveTab(AppTab.CROPS)} 
        />
        <NavItem 
          active={activeTab === AppTab.WATER} 
          icon="fas fa-tint" 
          label="Water" 
          onClick={() => setActiveTab(AppTab.WATER)} 
        />
        <NavItem 
          active={activeTab === AppTab.SCHEMES} 
          icon="fas fa-landmark" 
          label="Schemes" 
          onClick={() => setActiveTab(AppTab.SCHEMES)} 
        />
      </nav>
    </div>
  );
};

const NavItem: React.FC<{ active: boolean; icon: string; label: string; onClick: () => void }> = ({ active, icon, label, onClick }) => (
  <button 
    onClick={onClick}
    className={`flex flex-col items-center gap-1 transition-all ${active ? 'text-emerald-600 scale-110' : 'text-slate-400 hover:text-slate-600'}`}
  >
    <div className={`${active ? 'bg-emerald-50 w-8 h-8 rounded-lg flex items-center justify-center' : ''}`}>
      <i className={`${icon} text-lg`}></i>
    </div>
    <span className="text-[10px] font-medium">{label}</span>
  </button>
);

export default App;
