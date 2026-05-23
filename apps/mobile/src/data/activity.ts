import type { ActivityItem } from '@/types/activity';

export const ACTIVITY: ActivityItem[] = [
  {
    id: 'act-1',
    companyId: 'zomato',
    companyName: 'Zomato',
    accentColor: '#E23744',
    kind: 'openings',
    message: '12 new roles across platform & infra',
    timestamp: '12m',
  },
  {
    id: 'act-2',
    companyId: 'meesho',
    companyName: 'Meesho',
    accentColor: '#9333EA',
    kind: 'remote',
    message: 'Opened remote-first roles',
    timestamp: '1h',
  },
  {
    id: 'act-3',
    companyId: 'razorpay',
    companyName: 'Razorpay',
    accentColor: '#3D8BFD',
    kind: 'trend',
    message: 'Hiring up 38% this week',
    timestamp: '3h',
  },
  {
    id: 'act-4',
    companyId: 'phonepe',
    companyName: 'PhonePe',
    accentColor: '#5F259F',
    kind: 'team',
    message: '8 senior payments roles open',
    timestamp: '6h',
  },
  {
    id: 'act-5',
    companyId: 'swiggy',
    companyName: 'Swiggy',
    accentColor: '#FC8019',
    kind: 'openings',
    message: 'ML platform roles reopened',
    timestamp: 'Yesterday',
  },
];
