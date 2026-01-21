export enum CallType {
  INCOMING = 'INCOMING',
  OUTGOING = 'OUTGOING',
  MISSED = 'MISSED',
  BLOCKED = 'BLOCKED'
}

export enum SecurityStatus {
  SAFE = 'SAFE',
  SUSPICIOUS = 'SUSPICIOUS',
  DANGEROUS = 'DANGEROUS',
  UNKNOWN = 'UNKNOWN'
}

export interface CallLogEntry {
  id: string;
  callerName: string;
  phoneNumber: string;
  timestamp: string;
  duration: string;
  type: CallType;
  spamScore: number; // 0-100
  isVerified: boolean;
  location?: string;
}

export interface DeepfakeAnalysisResult {
  score: number; // 0-100, where 100 is definitely fake
  verdict: string;
  reasoning: string;
  artifacts: string[];
}

export interface PhishingAnalysisResult {
  isPhishing: boolean;
  riskLevel: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  explanation: string;
}
