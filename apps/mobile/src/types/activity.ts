export type ActivityKind = 'openings' | 'remote' | 'trend' | 'team';

export type ActivityItem = {
  id: string;
  companyId: string;
  companyName: string;
  accentColor: string;
  kind: ActivityKind;
  message: string;
  timestamp: string;
};
