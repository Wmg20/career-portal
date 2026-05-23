import { memo } from 'react';
import { Pressable, Text, View } from 'react-native';

import { openLink } from '@/lib/openLink';
import { ms } from '@/lib/scale';
import { text, tintedBg, tintedText } from '@/lib/typography';
import type { Company } from '@/types/company';

export const COMPANY_LIST_ITEM_HEIGHT = ms(96);

type Props = {
  company: Company;
  isSaved: boolean;
  onToggleSave: (id: string) => void;
};

function initials(name: string): string {
  return name
    .split(/\s+/)
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();
}

function CompanyListItemBase({
  company,
  isSaved: _isSaved,
  onToggleSave: _onToggleSave,
}: Props): React.JSX.Element {
  const logoBg = tintedBg(company.accentColor);
  const initialsStyle = { ...text.initialsSm, ...tintedText(company.accentColor) };

  return (
    <Pressable
      onPress={() => {
        void openLink(company.careerUrl);
      }}
      accessibilityRole="link"
      accessibilityLabel={`Open ${company.name} careers page`}
      className="bg-surface active:opacity-90"
      style={{
        padding: ms(16),
        marginHorizontal: ms(16),
        marginBottom: ms(8),
        borderRadius: ms(12),
      }}
    >
      <View className="flex-row items-center">
        <View
          className="items-center justify-center"
          style={{
            height: ms(36),
            width: ms(36),
            borderRadius: ms(8),
            ...logoBg,
          }}
        >
          <Text style={initialsStyle}>{initials(company.name)}</Text>
        </View>

        <View className="ml-3 flex-1">
          <Text className="text-foreground" style={text.cardTitle} numberOfLines={1}>
            {company.name}
          </Text>
          <Text className="mt-0.5 text-muted" style={text.cardSubtle} numberOfLines={1}>
            {company.sector} · {company.openings} roles
          </Text>
        </View>

        {/* <Pressable
          accessibilityRole="button"
          accessibilityLabel={isSaved ? 'Remove from tracking' : 'Add to tracking'}
          onPress={() => onToggleSave(company.id)}
          hitSlop={10}
          className={`h-${ms(12)} w-${ms(12)} items-center justify-center rounded-full active:opacity-60`}
        >
          <BookmarkIcon size={ms(16)} color="currentColor" filled={isSaved} />
        </Pressable> */}
      </View>

      {/* <View className="mt-2.5 flex-row items-center gap-1.5">
        {company.platforms.map((p) => (
          <View key={p} className="rounded-md bg-surface-secondary px-2 py-0.5">
            <Text className="text-muted" style={text.cardLabelMedium}>
              {PLATFORM_LABEL[p]}
            </Text>
          </View>
        ))}
      </View> */}
    </Pressable>
  );
}

export const CompanyListItem = memo(
  CompanyListItemBase,
  (prev, next) =>
    prev.company === next.company &&
    prev.isSaved === next.isSaved &&
    prev.onToggleSave === next.onToggleSave,
);
