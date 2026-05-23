import { Pressable, ScrollView, Text, View } from 'react-native';

import { ChevronRightIcon, GlobeIcon } from '@/components/icons';
import { RECENT_COMPANIES, type RecentCompany } from '@/data/recent';
import { openLink } from '@/lib/openLink';
import { ms, sizes } from '@/lib/scale';
import { layout, text, tintedBg, tintedText } from '@/lib/typography';

function initials(name: string): string {
  return name
    .split(/\s+/)
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();
}

function RecentCard({ company }: { company: RecentCompany }): React.JSX.Element {
  const logoBg = tintedBg(company.accentColor);
  const initialsStyle = { ...text.initialsSm, ...tintedText(company.accentColor) };

  return (
    <Pressable
      onPress={() => {
        void openLink(company.careerUrl);
      }}
      accessibilityRole="link"
      accessibilityLabel={`Open ${company.name} careers page`}
      className="active:opacity-90"
    >
      <View
        className="rounded-2xl border border-border bg-surface p-4"
        style={layout.cardWidthRecent}
      >
        <View className="flex-row items-center justify-between">
          <View className="h-10 w-10 items-center justify-center rounded-xl" style={logoBg}>
            <Text style={initialsStyle}>{initials(company.name)}</Text>
          </View>
          <Text className="text-muted" style={text.recentTimestamp}>
            {company.addedAt}
          </Text>
        </View>

        <Text className="mt-3 text-foreground" style={text.cardTitle} numberOfLines={1}>
          {company.name}
        </Text>
        <Text className="text-muted" style={text.cardSubtle} numberOfLines={1}>
          {company.sector}
        </Text>

        <View className="mt-3 flex-row items-center justify-between">
          <View className="flex-row items-center rounded-full bg-surface-secondary px-2.5 py-1">
            <Text className="text-foreground" style={text.cardLabelStrong}>
              {company.openings}
            </Text>
            <Text className="ml-1 text-muted" style={text.cardBody}>
              open
            </Text>
          </View>
          {company.isRemote ? (
            <View className="opacity-70">
              <GlobeIcon size={ms(14)} color="currentColor" />
            </View>
          ) : (
            <View className="opacity-50">
              <ChevronRightIcon size={ms(14)} color="currentColor" />
            </View>
          )}
        </View>
      </View>
    </Pressable>
  );
}

export function RecentlyAdded(): React.JSX.Element {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      decelerationRate="fast"
      snapToInterval={sizes.card.recentWidth + ms(12)}
      snapToAlignment="start"
      contentContainerStyle={layout.hScrollContent16Gap12}
    >
      {RECENT_COMPANIES.map((company) => (
        <RecentCard key={company.id} company={company} />
      ))}
    </ScrollView>
  );
}
