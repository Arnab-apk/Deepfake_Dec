import React from 'react';
import { ToggleLeft, ToggleRight, Smartphone, Eye, Globe } from 'lucide-react';

const Settings: React.FC = () => {
  return (
    <div className="max-w-4xl space-y-8">
      
      {/* Privacy Section */}
      <section className="bg-cyber-800 border border-cyber-700 rounded-xl overflow-hidden">
        <div className="p-6 border-b border-cyber-700">
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <Eye className="text-cyber-accent" /> Privacy & Blocking
          </h2>
          <p className="text-gray-400 text-sm mt-1">Manage how SecureCaller handles unknown numbers.</p>
        </div>
        <div className="p-6 space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-white font-medium">Block High-Risk Numbers</div>
              <div className="text-sm text-gray-500">Automatically decline calls with Spam Score > 80</div>
            </div>
            <button className="text-cyber-500"><ToggleRight size={40} /></button>
          </div>
          <div className="flex items-center justify-between">
            <div>
              <div className="text-white font-medium">Deepfake Scanning</div>
              <div className="text-sm text-gray-500">Analyze incoming audio for synthetic patterns</div>
            </div>
            <button className="text-cyber-500"><ToggleRight size={40} /></button>
          </div>
        </div>
      </section>

      {/* Network Section */}
      <section className="bg-cyber-800 border border-cyber-700 rounded-xl overflow-hidden">
        <div className="p-6 border-b border-cyber-700">
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <Globe className="text-purple-400" /> Network Security
          </h2>
          <p className="text-gray-400 text-sm mt-1">VPN and encryption settings.</p>
        </div>
        <div className="p-6 space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-white font-medium">Secure VPN Tunnel</div>
              <div className="text-sm text-gray-500">Route all call data through encrypted servers</div>
            </div>
            <button className="text-cyber-500"><ToggleRight size={40} /></button>
          </div>
        </div>
      </section>
      
      {/* Device Info */}
      <section className="bg-cyber-800 border border-cyber-700 rounded-xl overflow-hidden opacity-75">
        <div className="p-6 border-b border-cyber-700">
           <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <Smartphone className="text-gray-400" /> Linked Device
          </h2>
        </div>
        <div className="p-6">
           <div className="flex items-center gap-4">
             <div className="w-12 h-12 bg-gray-700 rounded-lg flex items-center justify-center">
               <Smartphone className="text-white" />
             </div>
             <div>
               <div className="text-white font-medium">Pixel 8 Pro</div>
               <div className="text-sm text-green-400">Online • Battery 84%</div>
             </div>
             <button className="ml-auto px-4 py-2 text-sm bg-cyber-700 hover:bg-cyber-600 text-white rounded-lg transition-colors">
               Manage
             </button>
           </div>
        </div>
      </section>

    </div>
  );
};

export default Settings;