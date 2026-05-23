import { moderateScale, scale as horizontalScale, verticalScale } from 'react-native-size-matters';

// `react-native-size-matters` scales values against a 350x680 guideline
// (iPhone 5s/SE). On tablets and large phones, naive `scale()` overshoots —
// `moderateScale(size, 0.5)` only applies half of the linear factor, which is
// the right curve for typography, padding and component dimensions across
// phones and tablets.
export const ms = (size: number, factor = 0.35): number => moderateScale(size, factor);

export const hs = horizontalScale;
export const vs = verticalScale;

// Centralised, scaled size tokens. Reference these instead of raw numbers
// so we get consistent scaling across the app.
export const sizes = {
  icon: {
    xs: ms(12),
    sm: ms(14),
    md: ms(18),
    lg: ms(22),
  },
  touch: {
    sm: ms(32),
    md: ms(40),
    lg: ms(44),
    field: ms(48),
  },
  radius: {
    xs: ms(8),
    sm: ms(12),
    md: ms(16),
    lg: ms(20),
    pill: 999,
  },
  card: {
    trendingWidth: ms(260),
    recentWidth: ms(220),
    quickActionWidth: ms(160),
    quickActionMinHeight: ms(112),
  },
  space: {
    xs: ms(4),
    sm: ms(8),
    md: ms(12),
    lg: ms(16),
    xl: ms(24),
    xxl: ms(32),
  },
  hairline: ms(1),
  navIconWrapW: ms(36),
  navIconWrapH: ms(24),
  brandDot: ms(6),
  statusDot: ms(8),
};
