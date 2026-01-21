import React, { useState, useCallback } from 'react';
import { Upload, AlertTriangle, CheckCircle, FileAudio, FileVideo, Loader2 } from 'lucide-react';
import { analyzeDeepfakeMedia } from '../services/geminiService';
import { DeepfakeAnalysisResult } from '../types';

const DeepfakeAnalyzer: React.FC = () => {
  const [file, setFile] = useState<File | null>(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [result, setResult] = useState<DeepfakeAnalysisResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
      setResult(null);
      setError(null);
    }
  };

  const handleAnalyze = useCallback(async () => {
    if (!file) return;

    setAnalyzing(true);
    setError(null);

    try {
      const reader = new FileReader();
      reader.onloadend = async () => {
        const base64String = reader.result as string;
        // Extract base64 part
        const base64Data = base64String.split(',')[1];
        const mimeType = file.type;

        try {
          const analysis = await analyzeDeepfakeMedia(base64Data, mimeType);
          setResult(analysis);
        } catch (err) {
          setError("Failed to analyze media. Please check your API key and try again.");
        } finally {
          setAnalyzing(false);
        }
      };
      reader.readAsDataURL(file);
    } catch (err) {
      setError("Error reading file.");
      setAnalyzing(false);
    }
  }, [file]);

  return (
    <div className="space-y-6">
      <div className="bg-cyber-800 p-6 rounded-xl border border-cyber-700">
        <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
          <Upload className="text-cyber-accent" />
          Deepfake Analyzer
        </h2>
        <p className="text-gray-400 mb-6">
          Upload suspicious audio recordings or video clips. Our AI engine (powered by Gemini) will analyze the file for synthetic speech patterns, artifacts, and manipulation traces.
        </p>

        <div className="border-2 border-dashed border-cyber-500/50 rounded-xl p-8 flex flex-col items-center justify-center bg-cyber-900/50 hover:bg-cyber-900/80 transition-colors">
          <input 
            type="file" 
            id="media-upload" 
            accept="audio/*,video/*" 
            className="hidden" 
            onChange={handleFileChange}
          />
          
          {!file ? (
            <label htmlFor="media-upload" className="cursor-pointer flex flex-col items-center">
              <div className="w-16 h-16 bg-cyber-700 rounded-full flex items-center justify-center mb-4">
                <Upload className="w-8 h-8 text-cyber-400" />
              </div>
              <span className="text-lg font-medium text-white">Click to upload Audio/Video</span>
              <span className="text-sm text-gray-500 mt-2">MP3, WAV, MP4, WEBM (Max 10MB)</span>
            </label>
          ) : (
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 bg-cyber-700 rounded-full flex items-center justify-center mb-4">
                {file.type.startsWith('audio') ? (
                  <FileAudio className="w-8 h-8 text-cyber-accent" />
                ) : (
                  <FileVideo className="w-8 h-8 text-purple-400" />
                )}
              </div>
              <span className="text-lg font-medium text-white">{file.name}</span>
              <button 
                onClick={() => setFile(null)} 
                className="text-sm text-red-400 hover:text-red-300 mt-2 underline"
              >
                Remove
              </button>
            </div>
          )}
        </div>

        {file && !result && (
          <div className="mt-6 flex justify-center">
            <button
              onClick={handleAnalyze}
              disabled={analyzing}
              className={`px-8 py-3 rounded-lg font-semibold flex items-center gap-2 ${
                analyzing 
                  ? 'bg-cyber-700 cursor-not-allowed text-gray-400' 
                  : 'bg-cyber-500 hover:bg-cyber-400 text-white shadow-lg shadow-cyber-500/20'
              }`}
            >
              {analyzing ? (
                <>
                  <Loader2 className="animate-spin w-5 h-5" />
                  Analyzing Artifacts...
                </>
              ) : (
                'Run Deepfake Scan'
              )}
            </button>
          </div>
        )}

        {error && (
          <div className="mt-6 p-4 bg-red-900/20 border border-red-800 rounded-lg text-red-200">
            {error}
          </div>
        )}
      </div>

      {result && (
        <div className={`p-6 rounded-xl border ${result.score > 50 ? 'bg-red-950/30 border-red-900' : 'bg-green-950/30 border-green-900'}`}>
          <div className="flex items-start justify-between mb-6">
            <div>
              <h3 className="text-xl font-bold text-white mb-1">Analysis Report</h3>
              <p className="text-sm text-gray-400">Scan completed successfully</p>
            </div>
            <div className={`px-4 py-2 rounded-full font-bold border ${
              result.score > 50 
                ? 'bg-red-500/10 text-red-400 border-red-500/20' 
                : 'bg-green-500/10 text-green-400 border-green-500/20'
            }`}>
              {result.verdict.toUpperCase()}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="col-span-1 bg-cyber-900/50 p-4 rounded-lg flex flex-col items-center justify-center text-center">
              <div className="text-sm text-gray-400 mb-2">Confidence Score</div>
              <div className={`text-4xl font-black ${result.score > 70 ? 'text-red-500' : result.score > 30 ? 'text-yellow-400' : 'text-green-500'}`}>
                {result.score}/100
              </div>
              <div className="text-xs text-gray-500 mt-2">Higher is more likely fake</div>
            </div>

            <div className="col-span-1 md:col-span-2 space-y-4">
              <div>
                <h4 className="font-semibold text-white mb-2 flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 text-yellow-500" />
                  Reasoning
                </h4>
                <p className="text-gray-300 text-sm leading-relaxed">
                  {result.reasoning}
                </p>
              </div>

              {result.artifacts.length > 0 && (
                <div>
                  <h4 className="font-semibold text-white mb-2">Detected Artifacts</h4>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {result.artifacts.map((artifact, idx) => (
                      <li key={idx} className="bg-cyber-800/50 px-3 py-2 rounded text-sm text-gray-300 border border-cyber-700/50 flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-cyber-accent"></span>
                        {artifact}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default DeepfakeAnalyzer;
