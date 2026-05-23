import { Pressable, Text, View } from 'react-native';

import { ArrowRightIcon, CalendarIcon } from '@/components/icons';
import { APPLICATIONS } from '@/data/applications';
import { ms } from '@/lib/scale';
import { text, tintedBg, tintedText } from '@/lib/typography';
import type { Application, ApplicationStage } from '@/types/application';

const STAGE_LABEL: Record<ApplicationStage, string> = {
  applied: 'Applied',
  screening: 'Screening',
  interview: 'Interview',
  offer: 'Offer',
  rejected: 'Rejected',
};

const STAGE_COLOR: Record<ApplicationStage, string> = {
  applied: '#6B7280',
  screening: '#3D8BFD',
  interview: '#F59E0B',
  offer: '#10B981',
  rejected: '#EF4444',
};

function initials(name: string): string {
  return name
    .split(/\s+/)
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();
}

function TrackingItem({ application }: { application: Application }): React.JSX.Element {
  const stageColor = STAGE_COLOR[application.stage];
  const logoBg = tintedBg(application.accentColor);
  const initialsStyle = { ...text.initialsSm, ...tintedText(application.accentColor) };
  const stageDot = { backgroundColor: stageColor };
  const stageText = { ...text.trackingStage, ...tintedText(stageColor) };

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`Open ${application.role} at ${application.companyName}`}
      className="active:opacity-90"
    >
      <View className="flex-row items-center rounded-2xl border border-border bg-surface p-3">
        <View className="h-11 w-11 items-center justify-center rounded-xl" style={logoBg}>
          <Text style={initialsStyle}>{initials(application.companyName)}</Text>
        </View>
        <View className="ml-3 flex-1">
          <View className="flex-row items-center">
            <Text className="text-foreground" style={text.trackingRole} numberOfLines={1}>
              {application.role}
            </Text>
          </View>
          <View className="mt-1 flex-row items-center">
            <Text className="text-muted" style={text.trackingMeta}>
              {application.companyName}
            </Text>
            <View className="mx-1.5 h-1 w-1 rounded-full bg-muted opacity-50" />
            <View className="flex-row items-center">
              <View className="mr-1 h-1.5 w-1.5 rounded-full" style={stageDot} />
              <Text style={stageText}>{STAGE_LABEL[application.stage]}</Text>
            </View>
          </View>
          {application.nextActionDate ? (
            <View className="mt-2 flex-row items-center">
              <View className="opacity-60">
                <CalendarIcon size={ms(12)} color="currentColor" />
              </View>
              <Text className="ml-1 text-muted" style={text.trackingMicro}>
                {application.nextActionLabel} · {application.nextActionDate}
              </Text>
            </View>
          ) : (
            <Text className="mt-1.5 text-muted" style={text.trackingMicro}>
              {application.nextActionLabel}
            </Text>
          )}
        </View>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Open application"
          hitSlop={8}
          className="ml-2 h-8 w-8 items-center justify-center rounded-full bg-surface-secondary active:opacity-70"
        >
          <ArrowRightIcon size={ms(14)} color="currentColor" />
        </Pressable>
      </View>
    </Pressable>
  );
}

export function TrackingList(): React.JSX.Element {
  return (
    <View className="px-4">
      <View className="gap-2">
        {APPLICATIONS.map((app) => (
          <TrackingItem key={app.id} application={app} />
        ))}
      </View>
    </View>
  );
}
