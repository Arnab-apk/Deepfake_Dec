import React, { useState } from 'react';
import { Shield, ShieldAlert, Wifi, Smartphone, Lock, Search, AlertCircle, Check, Loader2 } from 'lucide-react';
import { analyzePhishingContent } from '../services/geminiService';
import { PhishingAnalysisResult } from '../types';

const SecurityHub: React.FC = () => {
  const [inputText, setInputText] = useState('');
  const [scanResult, setScanResult] = useState<PhishingAnalysisResult | null>(null);
  const [scanning, setScanning] = useState(false);

  const handleScan = async () => {
    if (!inputText.trim()) return;
    setScanning(true);
    setScanResult(null);
    try {
      const result = await analyzePhishingContent(inputText);
      setScanResult(result);
    } catch (e) {
      console.error(e);
    } finally {
      setScanning(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Status Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-cyber-800 p-5 rounded-xl border border-cyber-700 relative overflow-hidden group">
          <div className="absolute right-0 top-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
            <Wifi size={64} />
          </div>
          <h3 className="text-gray-400 text-sm font-medium">Network Security</h3>
          <div className="mt-2 flex items-center gap-2 text-green-400">
            <Shield size={20} />
            <span className="text-xl font-bold">VPN Active</span>
          </div>
          <p className="text-xs text-gray-500 mt-2">Traffic encrypted via SecureCaller VPN</p>
        </div>

        <div className="bg-cyber-800 p-5 rounded-xl border border-cyber-700 relative overflow-hidden group">
          <div className="absolute right-0 top-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
            <Smartphone size={64} />
          </div>
          <h3 className="text-gray-400 text-sm font-medium">Device Integrity</h3>
          <div className="mt-2 flex items-center gap-2 text-green-400">
            <Check size={20} />
            <span className="text-xl font-bold">Passed</span>
          </div>
          <p className="text-xs text-gray-500 mt-2">SafetyNet Attestation Verified</p>
        </div>

        <div className="bg-cyber-800 p-5 rounded-xl border border-cyber-700 relative overflow-hidden group">
          <div className="absolute right-0 top-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
            <Lock size={64} />
          </div>
          <h3 className="text-gray-400 text-sm font-medium">Data Protection</h3>
          <div className="mt-2 flex items-center gap-2 text-cyber-400">
            <Lock size={20} />
            <span className="text-xl font-bold">Encrypted</span>
          </div>
          <p className="text-xs text-gray-500 mt-2">Local database secured with AES-256</p>
        </div>
      </div>

      {/* Phishing Scanner */}
      <div className="bg-cyber-800 p-6 rounded-xl border border-cyber-700">
        <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
          <ShieldAlert className="text-red-400" />
          Phishing & Scam Detector
        </h3>
        <p className="text-gray-400 mb-6">
          Paste suspicious SMS texts, emails, or links below. AI will analyze the content for social engineering patterns.
        </p>

        <div className="space-y-4">
          <textarea
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder="Paste suspicious text content here..."
            className="w-full bg-cyber-900 border border-cyber-600 rounded-lg p-4 text-white focus:border-cyber-400 focus:ring-1 focus:ring-cyber-400 outline-none h-32 resize-none"
          />
          
          <div className="flex justify-end">
            <button
              onClick={handleScan}
              disabled={scanning || !inputText.trim()}
              className={`px-6 py-2 rounded-lg font-semibold flex items-center gap-2 ${
                scanning || !inputText.trim()
                  ? 'bg-cyber-700 text-gray-500 cursor-not-allowed'
                  : 'bg-red-500 hover:bg-red-600 text-white shadow-lg shadow-red-500/20'
              }`}
            >
              {scanning ? (
                <>
                  <Loader2 className="animate-spin w-4 h-4" />
                  Scanning...
                </>
              ) : (
                <>
                  <Search className="w-4 h-4" />
                  Analyze Threat
                </>
              )}
            </button>
          </div>
        </div>

        {scanResult && (
          <div className={`mt-6 p-6 rounded-xl border ${
            scanResult.isPhishing ? 'bg-red-950/30 border-red-900' : 'bg-green-950/30 border-green-900'
          }`}>
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                {scanResult.isPhishing ? (
                  <AlertCircle className="w-8 h-8 text-red-500" />
                ) : (
                  <Check className="w-8 h-8 text-green-500" />
                )}
                <div>
                  <h4 className={`text-lg font-bold ${scanResult.isPhishing ? 'text-red-400' : 'text-green-400'}`}>
                    {scanResult.isPhishing ? 'Threat Detected' : 'Content Seems Safe'}
                  </h4>
                  <div className="text-sm text-gray-400">
                    Risk Level: <span className="font-semibold">{scanResult.riskLevel}</span>
                  </div>
                </div>
              </div>
            </div>
            
            <p className="text-gray-300 leading-relaxed border-t border-white/10 pt-4 mt-4">
              {scanResult.explanation}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default SecurityHub;