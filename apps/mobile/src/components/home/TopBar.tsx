import { Avatar } from 'heroui-native';
import { Pressable, Text, View } from 'react-native';

import { ms } from '@/lib/scale';
import { text } from '@/lib/typography';

type Props = {
  insetTop: number;
};

export function TopBar({ insetTop }: Props): React.JSX.Element {
  return (
    <View className="bg-background px-4 pb-2" style={{ paddingTop: insetTop + ms(6) }}>
      <View className="flex-row items-center justify-between" style={{ height: ms(36) }}>
        <Text className="text-foreground" accessibilityRole="header" style={text.brandWord}>
          careerly
        </Text>

        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Open profile"
          hitSlop={4}
          className="h-11 w-11 items-center justify-center active:opacity-70"
        >
          <Avatar size="sm" color="default" className="bg-background-secondary p-2">
            <Avatar.Fallback>SS</Avatar.Fallback>
          </Avatar>
        </Pressable>
      </View>
    </View>
  );
}
