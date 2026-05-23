import { Pressable, ScrollView, Text, View } from 'react-native';

import {
  ArrowRightIcon,
  BookmarkIcon,
  BriefcaseIcon,
  GlobeIcon,
  SparkIcon,
} from '@/components/icons';
import { ms } from '@/lib/scale';
import { layout, text, tintedBg } from '@/lib/typography';

type ActionKind = 'discover' | 'saved' | 'tracker' | 'remote';

type Action = {
  id: string;
  label: string;
  hint: string;
  icon: ActionKind;
  tint: string;
};

const ACTIONS: Action[] = [
  { id: 'discover', label: 'Discover', hint: '120 companies', icon: 'discover', tint: '#7C5CFF' },
  { id: 'saved', label: 'Saved', hint: '4 lists', icon: 'saved', tint: '#10B981' },
  { id: 'tracker', label: 'Tracker', hint: '6 active', icon: 'tracker', tint: '#3D8BFD' },
  { id: 'remote', label: 'Remote', hint: '38 jobs', icon: 'remote', tint: '#F59E0B' },
];

function ActionIcon({ kind, color }: { kind: ActionKind; color: string }): React.JSX.Element {
  const size = ms(18);
  if (kind === 'discover') return <SparkIcon size={size} color={color} />;
  if (kind === 'saved') return <BookmarkIcon size={size} color={color} />;
  if (kind === 'tracker') return <BriefcaseIcon size={size} color={color} />;
  return <GlobeIcon size={size} color={color} />;
}

export function QuickActions(): React.JSX.Element {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={layout.hScrollContent16Gap10}
    >
      {ACTIONS.map((action) => {
        const iconWrap = tintedBg(action.tint);
        return (
          <Pressable
            key={action.id}
            accessibilityRole="button"
            accessibilityLabel={action.label}
            className="active:opacity-80"
          >
            <View
              className="w-[160px] rounded-2xl border border-border bg-surface p-4"
              style={layout.cardMinH112}
            >
              <View className="h-9 w-9 items-center justify-center rounded-xl" style={iconWrap}>
                <ActionIcon kind={action.icon} color={action.tint} />
              </View>
              <View className="mt-5 flex-row items-end justify-between">
                <View className="flex-1">
                  <Text className="text-foreground" style={text.cardTitle}>
                    {action.label}
                  </Text>
                  <Text className="mt-0.5 text-muted" style={text.cardBody}>
                    {action.hint}
                  </Text>
                </View>
                <View className="opacity-60">
                  <ArrowRightIcon size={ms(14)} color="currentColor" />
                </View>
              </View>
            </View>
          </Pressable>
        );
      })}
    </ScrollView>
  );
}
