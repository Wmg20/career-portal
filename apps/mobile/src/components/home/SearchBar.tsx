import { Pressable, TextInput, View } from 'react-native';

import { SearchIcon, XIcon } from '@/components/icons';
import { ms } from '@/lib/scale';
import { layout } from '@/lib/typography';

const PLACEHOLDER = 'Search companies, roles, or tech…';

type Props = {
  value: string;
  onChangeText: (value: string) => void;
};

export function SearchBar({ value, onChangeText }: Props): React.JSX.Element {
  const hasValue = value.length > 0;

  return (
    <View
      style={{ height: ms(48) }}
      className="flex-row items-center rounded-2xl bg-surface-secondary px-3.5"
    >
      <View className="mr-2 opacity-50">
        <SearchIcon size={ms(16)} color="currentColor" />
      </View>

      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={PLACEHOLDER}
        placeholderTextColor="rgba(113, 113, 122, 0.85)"
        returnKeyType="search"
        accessibilityRole="search"
        accessibilityLabel="Search companies, roles, or tech stacks"
        className="flex-1 text-foreground"
        style={layout.searchInput}
      />

      {hasValue ? (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Clear search"
          onPress={() => onChangeText('')}
          hitSlop={10}
          className="ml-1 h-6 w-6 items-center justify-center rounded-full active:opacity-60"
        >
          <XIcon size={ms(16)} color="currentColor" />
        </Pressable>
      ) : null}
    </View>
  );
}
