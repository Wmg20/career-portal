import { COMPANIES } from '@/data/companies';
import type { Company } from '@/types/company';

export type RecentCompany = Company & {
  addedAt: string;
};

const RECENT_OVERRIDES: Pick<RecentCompany, 'id' | 'addedAt'>[] = [
  { id: 'meesho', addedAt: '2d ago' },
  { id: 'phonepe', addedAt: '4d ago' },
  { id: 'cred', addedAt: '5d ago' },
  { id: 'zomato', addedAt: '1w ago' },
];

export const RECENT_COMPANIES: RecentCompany[] = RECENT_OVERRIDES.flatMap(({ id, addedAt }) => {
  const match = COMPANIES.find((company) => company.id === id);
  if (!match) return [];
  return [{ ...match, addedAt }];
});
