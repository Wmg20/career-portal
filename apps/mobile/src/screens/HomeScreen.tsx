import { useCallback, useMemo, useState } from 'react';
import { View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { BottomNav } from '@/components/home/BottomNav';
import { CompanyList, type SectorFilter, type SortKey } from '@/components/home/CompanyList';
import { TopBar } from '@/components/home/TopBar';
import { TamaguiDemo } from '@/components/TamaguiDemo';
import { COMPANIES } from '@/data/companies';
import type { Company } from '@/types/company';

const TREND_RANK: Record<NonNullable<Company['trend']>, number> = {
  up: 0,
  new: 1,
  flat: 2,
};

export function HomeScreen(): React.JSX.Element {
  const insets = useSafeAreaInsets();

  const [query, setQuery] = useState('');
  const [sector, setSector] = useState<SectorFilter>('All');
  const [sort, setSort] = useState<SortKey>('roles');
  const [savedIds, setSavedIds] = useState<Set<string>>(() => new Set());

  const filtered = useMemo<Company[]>(() => {
    const q = query.trim().toLowerCase();
    const list = COMPANIES.filter((c) => {
      if (sector !== 'All' && c.sector !== sector) return false;
      if (!q) return true;
      return (
        c.name.toLowerCase().includes(q) ||
        c.sector.toLowerCase().includes(q) ||
        c.techStack.some((t) => t.toLowerCase().includes(q))
      );
    });

    const sorted = [...list];
    if (sort === 'roles') {
      sorted.sort((a, b) => b.openings - a.openings);
    } else if (sort === 'name') {
      sorted.sort((a, b) => a.name.localeCompare(b.name));
    } else {
      sorted.sort(
        (a, b) => (a.trend ? TREND_RANK[a.trend] : 99) - (b.trend ? TREND_RANK[b.trend] : 99),
      );
    }
    return sorted;
  }, [query, sector, sort]);

  const toggleSave = useCallback((id: string) => {
    setSavedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }, []);

  return (
    <View className="flex-1 bg-background">
      <TopBar insetTop={insets.top} />

      <TamaguiDemo />

      <CompanyList
        data={filtered}
        totalCount={COMPANIES.length}
        query={query}
        onQueryChange={setQuery}
        sector={sector}
        onSectorChange={setSector}
        sort={sort}
        onSortChange={setSort}
        savedIds={savedIds}
        onToggleSave={toggleSave}
      />

      <BottomNav active="home" insetBottom={insets.bottom} />
    </View>
  );
}
