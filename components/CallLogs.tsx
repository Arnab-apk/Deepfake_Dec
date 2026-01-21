import React from 'react';
import { PhoneIncoming, PhoneOutgoing, PhoneMissed, Ban, CheckCircle, AlertTriangle } from 'lucide-react';
import { MOCK_CALL_LOGS } from '../constants';
import { CallType } from '../types';

const CallLogs: React.FC = () => {
  const getIcon = (type: CallType) => {
    switch (type) {
      case CallType.INCOMING: return <PhoneIncoming className="text-blue-400" size={18} />;
      case CallType.OUTGOING: return <PhoneOutgoing className="text-green-400" size={18} />;
      case CallType.MISSED: return <PhoneMissed className="text-red-400" size={18} />;
      case CallType.BLOCKED: return <Ban className="text-gray-400" size={18} />;
    }
  };

  return (
    <div className="bg-cyber-800 border border-cyber-700 rounded-xl overflow-hidden">
      <div className="p-6 border-b border-cyber-700 flex justify-between items-center">
        <h2 className="text-xl font-bold text-white">Call History</h2>
        <div className="flex gap-2">
          <select className="bg-cyber-900 border border-cyber-600 text-gray-300 text-sm rounded-lg px-3 py-2 outline-none focus:border-cyber-500">
            <option>All Calls</option>
            <option>Blocked</option>
            <option>Deepfakes</option>
          </select>
        </div>
      </div>
      
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead className="bg-cyber-900/50 text-gray-400 text-sm uppercase">
            <tr>
              <th className="px-6 py-4">Type</th>
              <th className="px-6 py-4">Caller</th>
              <th className="px-6 py-4">Duration</th>
              <th className="px-6 py-4">Time</th>
              <th className="px-6 py-4">Spam Score</th>
              <th className="px-6 py-4 text-right">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-cyber-700">
            {MOCK_CALL_LOGS.map((log) => (
              <tr key={log.id} className="hover:bg-cyber-700/30 transition-colors">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2" title={log.type}>
                    {getIcon(log.type)}
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div>
                    <div className="font-medium text-white">{log.callerName}</div>
                    <div className="text-xs text-gray-500">{log.phoneNumber}</div>
                  </div>
                </td>
                <td className="px-6 py-4 text-gray-300 font-mono text-sm">{log.duration}</td>
                <td className="px-6 py-4 text-gray-400 text-sm">
                  {new Date(log.timestamp).toLocaleDateString()}
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <div className="w-16 h-2 bg-cyber-900 rounded-full overflow-hidden">
                      <div 
                        className={`h-full ${log.spamScore > 80 ? 'bg-red-500' : log.spamScore > 40 ? 'bg-yellow-500' : 'bg-green-500'}`} 
                        style={{ width: `${log.spamScore}%` }}
                      />
                    </div>
                    <span className={`text-xs font-bold ${log.spamScore > 80 ? 'text-red-400' : 'text-gray-400'}`}>
                      {log.spamScore}
                    </span>
                  </div>
                </td>
                <td className="px-6 py-4 text-right">
                  {log.isVerified ? (
                     <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-green-500/10 text-green-400 text-xs font-medium border border-green-500/20">
                       <CheckCircle size={12} /> Verified
                     </span>
                  ) : log.spamScore > 80 ? (
                    <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-red-500/10 text-red-400 text-xs font-medium border border-red-500/20">
                      <AlertTriangle size={12} /> Risk
                    </span>
                  ) : (
                    <span className="text-gray-500 text-xs">-</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default CallLogs;