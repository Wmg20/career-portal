export type ApplicationStage = 'applied' | 'screening' | 'interview' | 'offer' | 'rejected';

export type Application = {
  id: string;
  companyId: string;
  companyName: string;
  role: string;
  stage: ApplicationStage;
  accentColor: string;
  nextActionLabel: string;
  nextActionDate?: string;
};
