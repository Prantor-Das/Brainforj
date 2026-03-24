import React from 'react';
import { View, StyleSheet, ViewStyle } from 'react-native';
import { ThemedText } from './ThemedText';
import { colors, radius, spacing } from '../../theme';

type BadgeColor = 'primary' | 'success' | 'warning' | 'error' | 'muted';

interface BadgeProps {
  label: string;
  color?: BadgeColor;
  style?: ViewStyle;
}

const badgeColors: Record<BadgeColor, { bg: string; text: string }> = {
  primary: { bg: colors.primaryMuted, text: colors.primary },
  success: { bg: 'rgba(34, 197, 94, 0.15)', text: colors.success },
  warning: { bg: 'rgba(245, 158, 11, 0.15)', text: colors.warning },
  error: { bg: 'rgba(239, 68, 68, 0.15)', text: colors.error },
  muted: { bg: colors.bg3, text: colors.textSecondary },
};

export function Badge({ label, color = 'primary', style }: BadgeProps) {
  const scheme = badgeColors[color];
  return (
    <View style={[styles.container, { backgroundColor: scheme.bg }, style]}>
      <ThemedText variant="caption" style={{ color: scheme.text, fontWeight: '600' }}>
        {label}
      </ThemedText>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
    borderRadius: radius.pill,
    alignSelf: 'flex-start',
  },
});
