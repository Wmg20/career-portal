import { Chip } from 'heroui-native';
import { Pressable, Text, View } from 'react-native';

import { BookmarkIcon, GlobeIcon } from '@/components/icons';
import { openLink } from '@/lib/openLink';
import { ms } from '@/lib/scale';
import { layout, text, tintedBg, tintedText } from '@/lib/typography';
import type { Company } from '@/types/company';

type Props = {
  company: Company;
  isSaved?: boolean;
  onToggleSave?: (id: string) => void;
};

function initials(name: string): string {
  return name
    .split(/\s+/)
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();
}

export function CompanyCard({ company, isSaved = false, onToggleSave }: Props): React.JSX.Element {
  const logoBg = tintedBg(company.accentColor);
  const initialsColor = { ...text.initials, ...tintedText(company.accentColor) };

  return (
    <Pressable
      onPress={() => {
        void openLink(company.careerUrl);
      }}
      accessibilityRole="link"
      accessibilityLabel={`Open ${company.name} careers page`}
      className="active:opacity-90"
    >
      <View className="rounded-2xl border border-border bg-surface p-4" style={layout.cardWidth260}>
        <View className="flex-row items-start justify-between">
          <View className="flex-row items-center">
            <View className="h-11 w-11 items-center justify-center rounded-xl" style={logoBg}>
              <Text style={initialsColor}>{initials(company.name)}</Text>
            </View>
            <View className="ml-3">
              <Text className="text-foreground" style={text.cardTitle}>
                {company.name}
              </Text>
              <Text className="mt-0.5 text-muted" style={text.cardSubtle}>
                {company.sector}
              </Text>
            </View>
          </View>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={isSaved ? 'Remove bookmark' : 'Save company'}
            onPress={() => onToggleSave?.(company.id)}
            hitSlop={8}
            className="h-8 w-8 items-center justify-center rounded-full active:opacity-60"
          >
            <BookmarkIcon size={ms(16)} color="currentColor" filled={isSaved} />
          </Pressable>
        </View>

        <View className="mt-3 flex-row items-center gap-2">
          <View className="flex-row items-center rounded-full bg-surface-secondary px-2.5 py-1">
            <Text className="text-foreground" style={text.cardLabelStrong}>
              {company.openings}
            </Text>
            <Text className="ml-1 text-muted" style={text.cardBody}>
              openings
            </Text>
          </View>
          {company.isRemote ? (
            <View className="flex-row items-center rounded-full bg-surface-secondary px-2.5 py-1">
              <GlobeIcon size={ms(12)} color="currentColor" />
              <Text className="ml-1 text-foreground" style={text.cardLabelMedium}>
                Remote
              </Text>
            </View>
          ) : null}
        </View>

        <View className="mt-3 flex-row items-center gap-1.5">
          {company.techStack.slice(0, 2).map((tech) => (
            <Chip key={tech} size="sm" variant="soft" color="default">
              <Chip.Label>{tech}</Chip.Label>
            </Chip>
          ))}
          {company.techStack.length > 2 ? (
            <Text className="text-muted" style={text.cardSubtle}>
              +{company.techStack.length - 2}
            </Text>
          ) : null}
        </View>
      </View>
    </Pressable>
  );
}
