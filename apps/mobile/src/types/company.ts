export type Sector =
  | 'Fintech'
  | 'Banking'
  | 'Accounting'
  | 'Consumer'
  | 'E-commerce'
  | 'Logistics'
  | 'SaaS';

export type Platform = 'mobile' | 'web' | 'backend';

export type Company = {
  id: string;
  name: string;
  careerUrl: string;
  description: string;
  sector: Sector;
  platforms: Platform[];
  openings: number;
  isRemote: boolean;
  techStack: string[];
  accentColor: string;
  trend?: 'up' | 'flat' | 'new';
};
