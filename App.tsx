import React, { useState } from 'react';
import { 
  LayoutDashboard, 
  Phone, 
  ScanFace, 
  ShieldAlert, 
  Settings as SettingsIcon, 
  Menu, 
  X,
  ShieldCheck
} from 'lucide-react';
import Dashboard from './components/Dashboard';
import CallLogs from './components/CallLogs';
import DeepfakeAnalyzer from './components/DeepfakeAnalyzer';
import SecurityHub from './components/SecurityHub';
import Settings from './components/Settings';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard />;
      case 'logs':
        return <CallLogs />;
      case 'scanner':
        return <DeepfakeAnalyzer />;
      case 'security':
        return <SecurityHub />;
      case 'settings':
        return <Settings />;
      default:
        return <Dashboard />;
    }
  };

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'logs', label: 'Call Logs', icon: Phone },
    { id: 'scanner', label: 'Deepfake Scanner', icon: ScanFace },
    { id: 'security', label: 'Security Hub', icon: ShieldAlert },
    { id: 'settings', label: 'Settings', icon: SettingsIcon },
  ];

  return (
    <div className="min-h-screen bg-cyber-900 text-gray-100 flex font-sans">
      {/* Sidebar Navigation */}
      <aside className={`
        fixed inset-y-0 left-0 z-50 w-64 bg-cyber-800 border-r border-cyber-700 transform transition-transform duration-300 ease-in-out
        ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'}
        md:relative md:translate-x-0
      `}>
        <div className="h-full flex flex-col">
          <div className="p-6 border-b border-cyber-700 flex items-center gap-3">
            <div className="w-8 h-8 bg-cyber-500 rounded-lg flex items-center justify-center">
              <ShieldCheck className="text-white w-5 h-5" />
            </div>
            <span className="text-lg font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-cyber-accent">
              SecureCaller
            </span>
            <button 
              className="md:hidden ml-auto text-gray-400"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              <X size={24} />
            </button>
          </div>

          <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveTab(item.id);
                    setIsMobileMenuOpen(false);
                  }}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                    isActive 
                      ? 'bg-cyber-500/10 text-cyber-400 border border-cyber-500/20 shadow-[0_0_15px_rgba(59,130,246,0.1)]' 
                      : 'text-gray-400 hover:bg-cyber-700/50 hover:text-gray-200'
                  }`}
                >
                  <Icon size={20} />
                  <span className="font-medium">{item.label}</span>
                </button>
              );
            })}
          </nav>

          <div className="p-4 border-t border-cyber-700">
            <div className="bg-cyber-900/50 rounded-lg p-4 border border-cyber-700">
              <div className="text-xs text-gray-500 uppercase font-semibold mb-2">System Status</div>
              <div className="flex items-center gap-2 text-sm text-green-400">
                <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                Protected
              </div>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden">
        {/* Mobile Header */}
        <header className="md:hidden h-16 bg-cyber-800 border-b border-cyber-700 flex items-center px-4 justify-between shrink-0">
          <div className="flex items-center gap-2">
            <ShieldCheck className="text-cyber-500 w-6 h-6" />
            <span className="font-bold text-white">SecureCaller Pro</span>
          </div>
          <button 
            onClick={() => setIsMobileMenuOpen(true)}
            className="text-gray-300 p-2"
          >
            <Menu size={24} />
          </button>
        </header>

        {/* Content Area */}
        <div className="flex-1 overflow-auto p-4 md:p-8 bg-cyber-900 relative">
          <div className="max-w-6xl mx-auto">
            <div className="mb-8">
              <h1 className="text-2xl md:text-3xl font-bold text-white mb-2">
                {navItems.find(i => i.id === activeTab)?.label}
              </h1>
              <p className="text-gray-400">
                Welcome to your secure command center.
              </p>
            </div>
            
            {renderContent()}
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;