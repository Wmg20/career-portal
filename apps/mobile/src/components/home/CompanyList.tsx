import { useCallback } from 'react';
import {
  FlatList,
  type ListRenderItem,
  Platform as RNPlatform,
  Pressable,
  ScrollView,
  Text,
  View,
} from 'react-native';

import { COMPANY_LIST_ITEM_HEIGHT, CompanyListItem } from '@/components/CompanyListItem';
import { GreetingHeader } from '@/components/home/GreetingHeader';
import { SearchBar } from '@/components/home/SearchBar';
import { SectionHeader } from '@/components/home/SectionHeader';
import { layout, text } from '@/lib/typography';
import type { Company, Sector } from '@/types/company';

export type SectorFilter = Sector | 'All';
export type SortKey = 'roles' | 'name' | 'trending';

const SECTORS: SectorFilter[] = [
  'All',
  'Fintech',
  'Banking',
  'Accounting',
  'Consumer',
  'E-commerce',
  'Logistics',
  'SaaS',
];

const SORT_LABEL: Record<SortKey, string> = {
  roles: 'Most roles',
  name: 'A → Z',
  trending: 'Trending',
};

const SORT_CYCLE: SortKey[] = ['roles', 'trending', 'name'];

type Props = {
  data: Company[];
  totalCount: number;
  query: string;
  onQueryChange: (value: string) => void;
  sector: SectorFilter;
  onSectorChange: (value: SectorFilter) => void;
  sort: SortKey;
  onSortChange: (value: SortKey) => void;
  savedIds: Set<string>;
  onToggleSave: (id: string) => void;
};

function ListEmpty(): React.JSX.Element {
  return (
    <View className="mx-4 mt-2 items-center rounded-2xl border border-border bg-surface px-6 py-10">
      <Text className="text-foreground" style={text.emptyTitle}>
        No companies match
      </Text>
      <Text className="mt-1 text-center text-muted" style={text.emptyBody}>
        Try clearing the search or selecting a different sector.
      </Text>
    </View>
  );
}

export function CompanyList({
  data,
  totalCount,
  query,
  onQueryChange,
  sector,
  onSectorChange,
  sort,
  onSortChange,
  savedIds,
  onToggleSave,
}: Props): React.JSX.Element {
  const renderItem: ListRenderItem<Company> = useCallback(
    ({ item }) => (
      <CompanyListItem company={item} isSaved={savedIds.has(item.id)} onToggleSave={onToggleSave} />
    ),
    [savedIds, onToggleSave],
  );

  const keyExtractor = useCallback((item: Company) => item.id, []);

  const getItemLayout = useCallback(
    (_: ArrayLike<Company> | null | undefined, index: number) => ({
      length: COMPANY_LIST_ITEM_HEIGHT,
      offset: COMPANY_LIST_ITEM_HEIGHT * index,
      index,
    }),
    [],
  );

  const cycleSort = useCallback(() => {
    const idx = SORT_CYCLE.indexOf(sort);
    onSortChange(SORT_CYCLE[(idx + 1) % SORT_CYCLE.length] ?? 'roles');
  }, [sort, onSortChange]);

  const ListHeader = useCallback(
    () => (
      <View>
        <GreetingHeader />

        <View className="mt-5 px-4">
          <SearchBar value={query} onChangeText={onQueryChange} />
        </View>

        <View className="mt-6 flex-row items-center align-top justify-between px-4">
          <View>
            <SectionHeader title="Browse companies" count={totalCount} />
          </View>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={`Sort: ${SORT_LABEL[sort]}. Tap to change.`}
            onPress={cycleSort}
            hitSlop={8}
            className="flex-row items-center rounded-full bg-surface-secondary px-3 py-1.5 active:opacity-70"
          >
            <Text className="text-foreground" style={text.cardLabelMedium}>
              {SORT_LABEL[sort]}
            </Text>
          </Pressable>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={layout.sectorChipsContent}
          className="mt-3 mb-2"
        >
          {SECTORS.map((s) => {
            const active = s === sector;
            return (
              <Pressable
                key={s}
                accessibilityRole="button"
                accessibilityState={{ selected: active }}
                onPress={() => onSectorChange(s)}
                className={`rounded-full border px-3 py-1.5 ${
                  active ? 'border-foreground bg-foreground' : 'border-border bg-surface'
                } active:opacity-80`}
              >
                <Text
                  className={active ? 'text-background' : 'text-foreground'}
                  style={text.cardLabelMedium}
                >
                  {s}
                </Text>
              </Pressable>
            );
          })}
        </ScrollView>
      </View>
    ),
    [totalCount, query, onQueryChange, sector, sort, cycleSort, onSectorChange],
  );

  return (
    <FlatList
      data={data}
      renderItem={renderItem}
      keyExtractor={keyExtractor}
      getItemLayout={getItemLayout}
      ListHeaderComponent={ListHeader}
      ListEmptyComponent={ListEmpty}
      showsVerticalScrollIndicator={false}
      keyboardShouldPersistTaps="handled"
      removeClippedSubviews={RNPlatform.OS !== 'web'}
      initialNumToRender={6}
      maxToRenderPerBatch={8}
      windowSize={7}
      contentContainerStyle={layout.companyListContent}
    />
  );
}
