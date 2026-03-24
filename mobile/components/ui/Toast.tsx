import React, { useEffect, useRef } from 'react';
import { Animated, StyleSheet, Dimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Feather } from '@expo/vector-icons';
import { ThemedText } from './ThemedText';
import { colors, radius, shadows, spacing } from '../../theme';

export type ToastVariant = 'success' | 'error' | 'info';

export interface ToastProps {
  message: string;
  variant?: ToastVariant;
  onHide?: () => void;
  visible: boolean;
}

const { width } = Dimensions.get('window');

const variantConfig: Record<ToastVariant, { color: string; icon: keyof typeof Feather.glyphMap }> = {
  success: { color: colors.success, icon: 'check-circle' },
  error: { color: colors.error, icon: 'alert-circle' },
  info: { color: colors.primary, icon: 'info' },
};

export function Toast({ message, variant = 'info', visible, onHide }: ToastProps) {
  const insets = useSafeAreaInsets();
  const translateY = useRef(new Animated.Value(-100)).current;

  useEffect(() => {
    if (visible) {
      Animated.spring(translateY, {
        toValue: insets.top + spacing.md,
        useNativeDriver: true,
        damping: 15,
      }).start();

      const timer = setTimeout(() => {
        if (onHide) onHide();
      }, 3000);

      return () => clearTimeout(timer);
    } else {
      Animated.timing(translateY, {
        toValue: -150,
        duration: 250,
        useNativeDriver: true,
      }).start();
    }
  }, [visible, insets.top, onHide, translateY]);

  const config = variantConfig[variant];

  return (
    <Animated.View
      style={[
        styles.container,
        {
          transform: [{ translateY }],
          borderLeftColor: config.color,
        },
      ]}
    >
      <Feather name={config.icon} size={20} color={config.color} />
      <ThemedText variant="body" style={styles.message}>
        {message}
      </ThemedText>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 0,
    left: spacing.md,
    right: spacing.md,
    backgroundColor: colors.surface,
    padding: spacing.md,
    borderRadius: radius.md,
    borderLeftWidth: 4,
    flexDirection: 'row',
    alignItems: 'center',
    zIndex: 1000,
    ...shadows.md,
  },
  message: {
    marginLeft: spacing.sm,
    flex: 1,
  },
});
