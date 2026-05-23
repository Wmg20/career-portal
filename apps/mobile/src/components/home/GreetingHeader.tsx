import { Text, View } from 'react-native';

import { BriefcaseIcon, CalendarIcon, UsersIcon } from '@/components/icons';
import { ms } from '@/lib/scale';
import { text } from '@/lib/typography';

type Stat = {
  label: string;
  value: string;
  icon: 'tracked' | 'active' | 'upcoming';
};

const STATS: Stat[] = [
  { label: 'Tracked', value: '24', icon: 'tracked' },
  { label: 'Active', value: '6', icon: 'active' },
  { label: 'Interviews', value: '2', icon: 'upcoming' },
];

function StatIcon({ kind }: { kind: Stat['icon'] }): React.JSX.Element {
  const size = ms(16);
  if (kind === 'tracked') return <UsersIcon size={size} color="currentColor" />;
  if (kind === 'active') return <BriefcaseIcon size={size} color="currentColor" />;
  return <CalendarIcon size={size} color="currentColor" />;
}

function greeting(): string {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 18) return 'Good afternoon';
  return 'Good evening';
}

export function GreetingHeader(): React.JSX.Element {
  return (
    <View className="px-4 pt-5">
      <Text className="text-muted" style={text.greetingLabel}>
        {greeting()}, Ved Prakash
      </Text>
      <Text className="mt-1 text-foreground" style={text.greetingTitle}>
        Your career,{'\n'}at a glance.
      </Text>

      <View className="mt-5 flex-row gap-2">
        {STATS.map((stat) => (
          <View key={stat.label} className="flex-1 rounded-2xl border border-border bg-surface p-3">
            <View className="flex-row items-center justify-between">
              <Text className="text-muted" style={text.statLabel}>
                {stat.label}
              </Text>
              <View className="opacity-70">
                <StatIcon kind={stat.icon} />
              </View>
            </View>
            <Text className="mt-1 text-foreground" style={text.statValue}>
              {stat.value}
            </Text>
          </View>
        ))}
      </View>
    </View>
  );
}
