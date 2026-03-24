import React from 'react';
import { View, Pressable, StyleSheet, ViewProps } from 'react-native';
import { ThemedText } from '../ui/ThemedText';
import { colors, spacing } from '../../theme';

interface SectionHeaderProps extends ViewProps {
  title: string;
  actionLabel?: string;
  onAction?: () => void;
}

export function SectionHeader({ title, actionLabel, onAction, style, ...props }: SectionHeaderProps) {
  return (
    <View style={[styles.container, style]} {...props}>
      <ThemedText variant="h4">{title}</ThemedText>
      {actionLabel && onAction && (
        <Pressable onPress={onAction} hitSlop={8}>
          <ThemedText variant="label" style={{ color: colors.primary }}>
            {actionLabel}
          </ThemedText>
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
});
