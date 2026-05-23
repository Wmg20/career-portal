import { Pressable, Text, View } from 'react-native';

import { ChevronRightIcon } from '@/components/icons';
import { ms } from '@/lib/scale';
import { text } from '@/lib/typography';

type Props = {
  title: string;
  count?: number;
  action?: string;
  onActionPress?: () => void;
};

export function SectionHeader({ title, count, action, onActionPress }: Props): React.JSX.Element {
  return (
    <View className={`align-middle flex-row items-center justify-between px-${ms(1)}`}>
      <View className="flex-row items-baseline">
        <Text className="text-foreground" style={text.sectionTitle}>
          {title}
        </Text>
        {typeof count === 'number' ? (
          <Text className="ml-2 text-muted" style={text.cardSubtle}>
            {count}
          </Text>
        ) : null}
      </View>
      {action ? (
        <Pressable
          onPress={onActionPress}
          accessibilityRole="button"
          className="flex-row items-center active:opacity-70"
          hitSlop={8}
        >
          <Text className="text-muted" style={text.sectionAction}>
            {action}
          </Text>
          <View className="ml-0.5 opacity-70">
            <ChevronRightIcon size={ms(14)} color="currentColor" />
          </View>
        </Pressable>
      ) : null}
    </View>
  );
}
