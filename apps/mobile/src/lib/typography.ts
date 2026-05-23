import { StyleSheet } from 'react-native';

import { ms, sizes } from './scale';

export const text = StyleSheet.create({
  brandWord: {
    fontFamily: 'Geist_700Bold',
    fontSize: ms(17),
    letterSpacing: -0.4,
  },
  greetingLabel: { fontFamily: 'Geist_500Medium', fontSize: ms(13) },
  greetingTitle: {
    fontFamily: 'Geist_700Bold',
    fontSize: ms(28),
    letterSpacing: -0.8,
    lineHeight: ms(34),
  },
  statLabel: { fontFamily: 'Geist_500Medium', fontSize: ms(11) },
  statValue: {
    fontFamily: 'Geist_600SemiBold',
    fontSize: ms(22),
    letterSpacing: -0.4,
  },
  sectionTitle: {
    fontFamily: 'Geist_600SemiBold',
    fontSize: ms(20),
    letterSpacing: -0.4,
  },
  sectionAction: { fontFamily: 'Geist_500Medium', fontSize: ms(13) },
  cardTitle: {
    fontFamily: 'Geist_600SemiBold',
    fontSize: ms(14),
    letterSpacing: -0.2,
  },
  cardSubtle: { fontFamily: 'Geist_400Regular', fontSize: ms(11) },
  cardBody: { fontFamily: 'Geist_400Regular', fontSize: ms(12) },
  cardLabelStrong: { fontFamily: 'Geist_600SemiBold', fontSize: ms(12) },
  cardLabelMedium: { fontFamily: 'Geist_500Medium', fontSize: ms(12) },
  trackingRole: {
    fontFamily: 'Geist_600SemiBold',
    fontSize: ms(14),
    letterSpacing: -0.2,
  },
  trackingMeta: { fontFamily: 'Geist_400Regular', fontSize: ms(12) },
  trackingMicro: { fontFamily: 'Geist_400Regular', fontSize: ms(11) },
  trackingStage: { fontFamily: 'Geist_500Medium', fontSize: ms(12) },
  feedCompany: {
    fontFamily: 'Geist_600SemiBold',
    fontSize: ms(13),
    letterSpacing: -0.1,
  },
  feedMessage: {
    fontFamily: 'Geist_400Regular',
    fontSize: ms(13),
    lineHeight: ms(18),
  },
  feedTimestamp: { fontFamily: 'Geist_400Regular', fontSize: ms(11) },
  initials: {
    fontFamily: 'Geist_600SemiBold',
    fontSize: ms(14),
    letterSpacing: -0.2,
  },
  initialsSm: {
    fontFamily: 'Geist_600SemiBold',
    fontSize: ms(13),
    letterSpacing: -0.2,
  },
  navLabel: { fontFamily: 'Geist_500Medium', fontSize: ms(10) },
  navLabelActive: {
    fontFamily: 'Geist_600SemiBold',
    fontSize: ms(10),
  },
  emptyTitle: {
    fontFamily: 'Geist_600SemiBold',
    fontSize: ms(15),
    letterSpacing: -0.2,
  },
  emptyBody: {
    fontFamily: 'Geist_400Regular',
    fontSize: ms(13),
    lineHeight: ms(18),
  },
  recentTimestamp: {
    fontFamily: 'Geist_400Regular',
    fontSize: ms(11),
  },
});

export const layout = StyleSheet.create({
  feedRail: { width: ms(28) },
  feedRailLine: { minHeight: ms(28) },
  cardWidth260: { width: sizes.card.trendingWidth },
  cardWidthRecent: { width: sizes.card.recentWidth },
  cardMinH112: { minHeight: sizes.card.quickActionMinHeight },
  hScrollContent16Gap10: { paddingHorizontal: ms(16), gap: ms(10) },
  hScrollContent16Gap12: { paddingHorizontal: ms(16), gap: ms(12) },
  brandDot: {
    width: sizes.brandDot,
    height: sizes.brandDot,
    borderRadius: sizes.brandDot / 2,
    backgroundColor: '#3D8BFD',
  },
  navIconWrap: { width: sizes.navIconWrapW, height: sizes.navIconWrapH },
  bottomNavInner: { paddingTop: ms(4) },
  searchInput: {
    fontFamily: 'Geist_400Regular',
    fontSize: ms(14),
    paddingVertical: 0,
  },
  sectorChipsContent: {
    paddingHorizontal: ms(16),
    gap: ms(8),
  },
  companyListContent: {
    paddingBottom: ms(96),
  },
});

export function tintedBg(hex: string, alphaHex = '1F'): { backgroundColor: string } {
  return { backgroundColor: hex + alphaHex };
}

export function tintedText(hex: string): { color: string } {
  return { color: hex };
}
