import type { Application } from '@/types/application';

export const APPLICATIONS: Application[] = [
  {
    id: 'app-razorpay-be',
    companyId: 'razorpay',
    companyName: 'Razorpay',
    role: 'Senior Backend Engineer',
    stage: 'interview',
    accentColor: '#3D8BFD',
    nextActionLabel: 'Technical interview',
    nextActionDate: 'Tomorrow · 4:00 PM',
  },
  {
    id: 'app-cred-ios',
    companyId: 'cred',
    companyName: 'CRED',
    role: 'iOS Engineer',
    stage: 'screening',
    accentColor: '#1F1F1F',
    nextActionLabel: 'Recruiter call',
    nextActionDate: 'Fri · 11:30 AM',
  },
  {
    id: 'app-swiggy-ml',
    companyId: 'swiggy',
    companyName: 'Swiggy',
    role: 'ML Platform Engineer',
    stage: 'applied',
    accentColor: '#FC8019',
    nextActionLabel: 'Awaiting response',
  },
  {
    id: 'app-phonepe-sre',
    companyId: 'phonepe',
    companyName: 'PhonePe',
    role: 'Staff SRE',
    stage: 'offer',
    accentColor: '#5F259F',
    nextActionLabel: 'Offer review',
    nextActionDate: 'Mon · EOD',
  },
];
