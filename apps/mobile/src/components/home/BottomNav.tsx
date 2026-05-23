import { Pressable, Text, View } from 'react-native';

import { BookmarkIcon, BriefcaseIcon, CompassIcon, HomeIcon, UserIcon } from '@/components/icons';
import { ms } from '@/lib/scale';
import { layout, text } from '@/lib/typography';

type TabId = 'home' | 'discover' | 'tracker' | 'saved' | 'profile';

type Tab = {
  id: TabId;
  label: string;
};

const TABS: Tab[] = [
  { id: 'home', label: 'Home' },
  { id: 'discover', label: 'Discover' },
  { id: 'tracker', label: 'Tracker' },
  { id: 'saved', label: 'Saved' },
  { id: 'profile', label: 'Profile' },
];

type Props = {
  active: TabId;
  insetBottom: number;
  onChange?: (id: TabId) => void;
};

function TabIcon({ id, active }: { id: TabId; active: boolean }): React.JSX.Element {
  const size = ms(18);
  const color = 'currentColor';
  if (id === 'home') return <HomeIcon size={size} color={color} filled={active} />;
  if (id === 'discover') return <CompassIcon size={size} color={color} filled={active} />;
  if (id === 'tracker') return <BriefcaseIcon size={size} color={color} />;
  if (id === 'saved') return <BookmarkIcon size={size} color={color} filled={active} />;
  return <UserIcon size={size} color={color} filled={active} />;
}

export function BottomNav({ active, insetBottom, onChange }: Props): React.JSX.Element {
  return (
    <View
      className="border-t border-border/70 bg-background/95 px-2"
      style={[layout.bottomNavInner, { paddingBottom: Math.max(insetBottom, ms(4)) }]}
    >
      <View className="flex-row">
        {TABS.map((tab) => {
          const isActive = tab.id === active;
          return (
            <Pressable
              key={tab.id}
              accessibilityRole="tab"
              accessibilityState={{ selected: isActive }}
              accessibilityLabel={tab.label}
              onPress={() => onChange?.(tab.id)}
              className="flex-1 items-center justify-center py-1 active:opacity-70"
            >
              <View
                className={`items-center justify-center rounded-full ${isActive ? 'bg-surface-secondary' : ''}`}
                style={layout.navIconWrap}
              >
                <View className={isActive ? 'opacity-100' : 'opacity-55'}>
                  <TabIcon id={tab.id} active={isActive} />
                </View>
              </View>
              <Text
                className={`mt-0.5 ${isActive ? 'text-foreground' : 'text-muted'}`}
                style={isActive ? text.navLabelActive : text.navLabel}
              >
                {tab.label}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}
