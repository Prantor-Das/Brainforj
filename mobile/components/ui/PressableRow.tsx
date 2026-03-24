import React from 'react';
import { Pressable, View, StyleSheet, StyleProp, ViewStyle } from 'react-native';
import { ThemedText } from './ThemedText';
import { Feather } from '@expo/vector-icons';
import { colors, spacing, radius } from '../../theme';

interface PressableRowProps {
  title: string;
  subtitle?: string;
  leftIcon?: React.ReactNode;
  onPress: () => void;
  style?: StyleProp<ViewStyle>;
}

export function PressableRow({ title, subtitle, leftIcon, onPress, style }: PressableRowProps) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.container,
        pressed && styles.pressed,
        style,
      ]}
    >
      {leftIcon && <View style={styles.leftIconContainer}>{leftIcon}</View>}
      <View style={styles.textContainer}>
        <ThemedText variant="body">{title}</ThemedText>
        {subtitle && (
          <ThemedText variant="caption" style={{ marginTop: 2 }}>
            {subtitle}
          </ThemedText>
        )}
      </View>
      <Feather name="chevron-right" size={20} color={colors.textMuted} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.md,
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.borderSubtle,
    width: '100%',
  },
  pressed: {
    backgroundColor: colors.surfaceHover,
  },
  leftIconContainer: {
    marginRight: spacing.md,
    width: 24,
    alignItems: 'center',
  },
  textContainer: {
    flex: 1,
  },
});
