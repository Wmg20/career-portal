import { Pressable, Text, View } from 'react-native';

import { SearchInboxIcon } from '@/components/icons';
import { ms } from '@/lib/scale';
import { text } from '@/lib/typography';

type Props = {
  title: string;
  body: string;
  ctaLabel?: string;
  onCtaPress?: () => void;
};

export function EmptyState({ title, body, ctaLabel, onCtaPress }: Props): React.JSX.Element {
  return (
    <View className="mx-4 items-center rounded-2xl border border-dashed border-border bg-surface px-6 py-8">
      <View className="h-11 w-11 items-center justify-center rounded-2xl bg-surface-secondary">
        <SearchInboxIcon size={ms(20)} color="currentColor" />
      </View>
      <Text className="mt-4 text-center text-foreground" style={text.emptyTitle}>
        {title}
      </Text>
      <Text className="mt-1.5 text-center text-muted" style={text.emptyBody}>
        {body}
      </Text>
      {ctaLabel ? (
        <Pressable
          accessibilityRole="button"
          onPress={onCtaPress}
          className="mt-4 rounded-full bg-foreground px-4 py-2 active:opacity-80"
        >
          <Text className="text-background" style={text.cardLabelMedium}>
            {ctaLabel}
          </Text>
        </Pressable>
      ) : null}
    </View>
  );
}
