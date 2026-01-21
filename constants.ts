import { CallLogEntry, CallType } from './types';

export const MOCK_CALL_LOGS: CallLogEntry[] = [
  {
    id: '1',
    callerName: 'Potential Spam',
    phoneNumber: '+1 (555) 019-2834',
    timestamp: '2023-10-27T14:30:00',
    duration: '0s',
    type: CallType.BLOCKED,
    spamScore: 89,
    isVerified: false,
    location: 'Unknown, US'
  },
  {
    id: '2',
    callerName: 'Alice Smith',
    phoneNumber: '+1 (555) 123-4567',
    timestamp: '2023-10-27T12:15:00',
    duration: '5m 23s',
    type: CallType.INCOMING,
    spamScore: 2,
    isVerified: true,
    location: 'New York, NY'
  },
  {
    id: '3',
    callerName: 'Bank Security (Fake)',
    phoneNumber: '+1 (800) 555-0199',
    timestamp: '2023-10-26T09:45:00',
    duration: '0s',
    type: CallType.MISSED,
    spamScore: 95,
    isVerified: false,
    location: 'Overseas'
  },
  {
    id: '4',
    callerName: 'Bob Jones',
    phoneNumber: '+1 (555) 987-6543',
    timestamp: '2023-10-25T18:20:00',
    duration: '12m 04s',
    type: CallType.OUTGOING,
    spamScore: 0,
    isVerified: true,
    location: 'San Francisco, CA'
  },
  {
    id: '5',
    callerName: 'Unknown Caller',
    phoneNumber: '+1 (555) 000-1111',
    timestamp: '2023-10-25T14:10:00',
    duration: '32s',
    type: CallType.INCOMING,
    spamScore: 45,
    isVerified: false,
    location: 'Chicago, IL'
  }
];

export const NAV_ITEMS = [
  { label: 'Dashboard', id: 'dashboard', icon: 'LayoutDashboard' },
  { label: 'Call Logs', id: 'logs', icon: 'Phone' },
  { label: 'Deepfake Scanner', id: 'scanner', icon: 'ScanFace' },
  { label: 'Cybersecurity Hub', id: 'security', icon: 'ShieldAlert' },
  { label: 'Settings', id: 'settings', icon: 'Settings' },
];
