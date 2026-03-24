import { fontSizes, fontWeights, colors } from './tokens';
import { TextStyle } from 'react-native';

export const typography: Record<string, TextStyle> = {
  h1: { fontFamily: 'Inter', fontSize: fontSizes.xxl, fontWeight: fontWeights.bold, color: colors.textPrimary },
  h2: { fontFamily: 'Inter', fontSize: fontSizes.xl, fontWeight: fontWeights.semibold, color: colors.textPrimary },
  h3: { fontFamily: 'Inter', fontSize: fontSizes.lg, fontWeight: fontWeights.semibold, color: colors.textPrimary },
  h4: { fontFamily: 'Inter', fontSize: fontSizes.md, fontWeight: fontWeights.semibold, color: colors.textPrimary },
  bodyLg: { fontFamily: 'Inter', fontSize: fontSizes.md, fontWeight: fontWeights.regular, color: colors.textPrimary },
  body: { fontFamily: 'Inter', fontSize: fontSizes.base, fontWeight: fontWeights.regular, color: colors.textPrimary },
  bodySm: { fontFamily: 'Inter', fontSize: fontSizes.sm, fontWeight: fontWeights.regular, color: colors.textPrimary },
  labelLg: { fontFamily: 'Inter', fontSize: fontSizes.base, fontWeight: fontWeights.semibold, color: colors.textPrimary },
  label: { fontFamily: 'Inter', fontSize: fontSizes.sm, fontWeight: fontWeights.semibold, color: colors.textPrimary },
  labelSm: { fontFamily: 'Inter', fontSize: fontSizes.xs, fontWeight: fontWeights.semibold, color: colors.textPrimary },
  caption: { fontFamily: 'Inter', fontSize: fontSizes.xs, fontWeight: fontWeights.regular, color: colors.textMuted },
};
