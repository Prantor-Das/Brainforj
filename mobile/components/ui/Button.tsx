import React from 'react';
import { ActivityIndicator, StyleSheet, Text, TextStyle, ViewStyle, Pressable } from 'react-native';
import Animated from 'react-native-reanimated';
import { useAnimatedPress } from '../../hooks/useAnimatedPress';
import { colors, radius, fontSizes, fontWeights } from '../../theme/tokens';

interface ButtonProps {
  label: string;
  onPress: () => void;
  variant?: 'primary' | 'ghost' | 'danger' | 'subtle';
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  loading?: boolean;
  style?: ViewStyle;
}

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export function Button({
  label,
  onPress,
  variant = 'primary',
  size = 'lg',
  disabled = false,
  loading = false,
  style,
}: ButtonProps) {
  const { animatedStyle, handlePressIn, handlePressOut } = useAnimatedPress();

  const getVariantStyles = (): { bg: string; text: string; border?: string } => {
    switch (variant) {
      case 'ghost':
        return { bg: 'transparent', text: colors.primary, border: colors.primary };
      case 'danger':
        return { bg: colors.error, text: '#FFF' };
      case 'subtle':
        return { bg: colors.bg2, text: colors.textPrimary };
      case 'primary':
      default:
        return { bg: colors.primary, text: '#FFF' };
    }
  };

  const getSizeStyles = (): { height: number; fontSize: number } => {
    switch (size) {
      case 'sm':
        return { height: 40, fontSize: fontSizes.sm };
      case 'md':
        return { height: 48, fontSize: fontSizes.base };
      case 'lg':
      default:
        return { height: 56, fontSize: fontSizes.md };
    }
  };

  const variantStyles = getVariantStyles();
  const sizeStyles = getSizeStyles();
  const isDisabled = disabled || loading;

  const buttonStyles = [
    styles.container,
    {
      backgroundColor: variantStyles.bg,
      height: sizeStyles.height,
      borderColor: variantStyles.border || 'transparent',
      borderWidth: variantStyles.border ? 1 : 0,
      opacity: isDisabled ? 0.4 : 1,
    },
    style,
    animatedStyle,
  ];

  return (
    <AnimatedPressable
      onPress={onPress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      disabled={isDisabled}
      style={buttonStyles}
    >
      {loading ? (
        <ActivityIndicator color={variantStyles.text} />
      ) : (
        <Text
          style={[
            styles.label,
            { color: variantStyles.text, fontSize: sizeStyles.fontSize },
          ]}
        >
          {label}
        </Text>
      )}
    </AnimatedPressable>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: radius.lg,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    width: '100%',
  },
  label: {
    fontWeight: fontWeights.semibold,
  },
});
