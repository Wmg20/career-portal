import { Skeleton } from 'heroui-native';
import { useState } from 'react';
import { ScrollView, View } from 'react-native';

import { CompanyCard } from '@/components/CompanyCard';
import { COMPANIES } from '@/data/companies';
import { ms, sizes } from '@/lib/scale';
import { layout } from '@/lib/typography';

type Props = {
  isLoading?: boolean;
};

export function TrendingCarousel({ isLoading = false }: Props): React.JSX.Element {
  const [saved, setSaved] = useState<Set<string>>(new Set(['razorpay']));

  const toggleSave = (id: string): void => {
    setSaved((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  if (isLoading) {
    return (
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={layout.hScrollContent16Gap12}
      >
        {[0, 1, 2].map((i) => (
          <View
            key={i}
            className="rounded-2xl border border-border bg-surface p-4"
            style={layout.cardWidth260}
          >
            <View className="flex-row items-center">
              <Skeleton className="h-11 w-11 rounded-xl" />
              <View className="ml-3 flex-1">
                <Skeleton className="h-3.5 w-2/3 rounded-md" />
                <View className="mt-1.5">
                  <Skeleton className="h-3 w-1/3 rounded-md" />
                </View>
              </View>
            </View>
            <View className="mt-4 flex-row gap-2">
              <Skeleton className="h-6 w-20 rounded-full" />
              <Skeleton className="h-6 w-16 rounded-full" />
            </View>
            <View className="mt-3 flex-row gap-1.5">
              <Skeleton className="h-5 w-12 rounded-full" />
              <Skeleton className="h-5 w-14 rounded-full" />
              <Skeleton className="h-5 w-10 rounded-full" />
            </View>
          </View>
        ))}
      </ScrollView>
    );
  }

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      decelerationRate="fast"
      snapToInterval={sizes.card.trendingWidth + ms(12)}
      snapToAlignment="start"
      contentContainerStyle={layout.hScrollContent16Gap12}
    >
      {COMPANIES.map((company) => (
        <CompanyCard
          key={company.id}
          company={company}
          isSaved={saved.has(company.id)}
          onToggleSave={toggleSave}
        />
      ))}
    </ScrollView>
  );
}
