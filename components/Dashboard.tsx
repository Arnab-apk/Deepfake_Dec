import React from 'react';
import { PhoneMissed, Shield, Activity, Users } from 'lucide-react';

const Dashboard: React.FC = () => {
  return (
    <div className="space-y-6">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Spam Blocked', value: '128', icon: Shield, color: 'text-cyber-accent' },
          { label: 'Deepfakes Detect', value: '3', icon: Activity, color: 'text-red-400' },
          { label: 'Active Calls', value: '0', icon: PhoneMissed, color: 'text-blue-400' },
          { label: 'Contacts Secured', value: '452', icon: Users, color: 'text-green-400' },
        ].map((stat, idx) => (
          <div key={idx} className="bg-cyber-800 border border-cyber-700 p-5 rounded-xl flex items-center justify-between hover:border-cyber-500/30 transition-colors">
            <div>
              <p className="text-gray-400 text-sm font-medium">{stat.label}</p>
              <p className="text-2xl font-bold text-white mt-1">{stat.value}</p>
            </div>
            <div className={`p-3 rounded-lg bg-cyber-900 ${stat.color}`}>
              <stat.icon size={24} />
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Activity */}
        <div className="lg:col-span-2 bg-cyber-800 border border-cyber-700 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-white mb-4">Recent Threat Activity</h3>
          <div className="space-y-4">
            {[
              { type: 'Deepfake', desc: 'Synthetic audio detected in voicemail', time: '2h ago', risk: 'High' },
              { type: 'Spam', desc: 'Blocked call from +1 (555) 019-2834', time: '5h ago', risk: 'Medium' },
              { type: 'Phishing', desc: 'Suspicious link in SMS blocked', time: '1d ago', risk: 'High' },
            ].map((item, i) => (
              <div key={i} className="flex items-start gap-4 p-3 rounded-lg bg-cyber-900/50 border border-cyber-700/50">
                <div className={`w-2 h-2 mt-2 rounded-full ${item.risk === 'High' ? 'bg-red-500' : 'bg-yellow-500'}`} />
                <div className="flex-1">
                  <div className="flex justify-between">
                    <span className="text-white font-medium">{item.type} Attempt</span>
                    <span className="text-xs text-gray-500">{item.time}</span>
                  </div>
                  <p className="text-sm text-gray-400 mt-1">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Security Score */}
        <div className="bg-cyber-800 border border-cyber-700 rounded-xl p-6 flex flex-col items-center justify-center text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-cyber-500/5 to-transparent pointer-events-none" />
          <h3 className="text-lg font-semibold text-white mb-6">Security Score</h3>
          <div className="relative w-40 h-40 flex items-center justify-center mb-4">
            <svg className="w-full h-full transform -rotate-90">
              <circle cx="80" cy="80" r="70" stroke="#1e293b" strokeWidth="12" fill="transparent" />
              <circle cx="80" cy="80" r="70" stroke="#10b981" strokeWidth="12" fill="transparent" strokeDasharray="440" strokeDashoffset="44" strokeLinecap="round" />
            </svg>
            <span className="absolute text-4xl font-bold text-white">90%</span>
          </div>
          <p className="text-sm text-green-400 font-medium px-4 py-1 rounded-full bg-green-500/10 border border-green-500/20">
            Excellent Protection
          </p>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;