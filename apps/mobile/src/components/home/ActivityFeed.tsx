import { Text, View } from 'react-native';

import { BriefcaseIcon, GlobeIcon, TrendUpIcon, UsersIcon } from '@/components/icons';
import { ACTIVITY } from '@/data/activity';
import { ms } from '@/lib/scale';
import { layout, text, tintedBg } from '@/lib/typography';
import type { ActivityItem, ActivityKind } from '@/types/activity';

function KindIcon({ kind, color }: { kind: ActivityKind; color: string }): React.JSX.Element {
  const size = ms(14);
  if (kind === 'openings') return <BriefcaseIcon size={size} color={color} />;
  if (kind === 'remote') return <GlobeIcon size={size} color={color} />;
  if (kind === 'trend') return <TrendUpIcon size={size} color={color} />;
  return <UsersIcon size={size} color={color} />;
}

function FeedRow({ item, isLast }: { item: ActivityItem; isLast: boolean }): React.JSX.Element {
  const iconBg = tintedBg(item.accentColor);
  return (
    <View className="flex-row">
      <View className="items-center" style={layout.feedRail}>
        <View className="h-7 w-7 items-center justify-center rounded-full" style={iconBg}>
          <KindIcon kind={item.kind} color={item.accentColor} />
        </View>
        {!isLast ? (
          <View className="mt-1 w-px flex-1 bg-border" style={layout.feedRailLine} />
        ) : null}
      </View>
      <View className="ml-3 flex-1 pb-4">
        <View className="flex-row items-baseline justify-between">
          <Text className="text-foreground" style={text.feedCompany}>
            {item.companyName}
          </Text>
          <Text className="text-muted" style={text.feedTimestamp}>
            {item.timestamp}
          </Text>
        </View>
        <Text className="mt-0.5 text-muted" style={text.feedMessage}>
          {item.message}
        </Text>
      </View>
    </View>
  );
}

export function ActivityFeed(): React.JSX.Element {
  return (
    <View className="mx-4 rounded-2xl border border-border bg-surface p-4">
      {ACTIVITY.map((item, index) => (
        <FeedRow key={item.id} item={item} isLast={index === ACTIVITY.length - 1} />
      ))}
    </View>
  );
}
