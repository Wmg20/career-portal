import { defaultConfig } from '@tamagui/config/v5';
import { createTamagui } from 'tamagui';

import { ms } from './src/lib/scale';

// Scale dimensional tokens (space, size, radius) through react-native-size-matters'
// moderateScale so Tamagui's $4 / $5 / etc. adapt to device width instead of being
// fixed pixel values. Evaluated once at app start (per device).
function scaleNumericTokens<T extends Record<string, number>>(group: T): T {
  const out = {} as Record<string, number>;
  for (const key in group) {
    out[key] = ms(group[key] as number);
  }
  return out as T;
}

const scaledTokens = {
  ...defaultConfig.tokens,
  space: scaleNumericTokens(defaultConfig.tokens.space),
  size: scaleNumericTokens(defaultConfig.tokens.size),
  radius: scaleNumericTokens(defaultConfig.tokens.radius),
};

export const tamaguiConfig = createTamagui({
  ...defaultConfig,
  tokens: scaledTokens,
});

export default tamaguiConfig;

export type Conf = typeof tamaguiConfig;

declare module 'tamagui' {
  // eslint-disable-next-line @typescript-eslint/no-empty-object-type
  interface TamaguiCustomConfig extends Conf {}
}
