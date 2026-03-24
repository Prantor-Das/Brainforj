import React, { useState, forwardRef, useEffect } from 'react';
import { View, TextInput as RNTextInput, TextInputProps, StyleSheet, Text } from 'react-native';
import Animated, { useAnimatedStyle, withTiming, useSharedValue } from 'react-native-reanimated';
import { colors, radius, fontSizes, spacing } from '../../theme/tokens';

export interface CustomTextInputProps extends TextInputProps {
  label?: string;
  error?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  helperText?: string;
}

export const TextInput = forwardRef<RNTextInput, CustomTextInputProps>(
  ({ label, error, leftIcon, rightIcon, helperText, onFocus, onBlur, ...props }, ref) => {
    const [isFocused, setIsFocused] = useState(false);
    
    const focusAnim = useSharedValue(0);
    const errorAnim = useSharedValue(error ? 1 : 0);
    
    useEffect(() => {
      focusAnim.value = withTiming(isFocused ? 1 : 0, { duration: 200 });
    }, [isFocused]);
    
    useEffect(() => {
      errorAnim.value = withTiming(error ? 1 : 0, { duration: 200 });
    }, [error]);
    
    const containerStyle = useAnimatedStyle(() => {
      const isErr = errorAnim.value > 0.5;
      const isFoc = focusAnim.value > 0.5;
      
      return {
        borderColor: isErr 
          ? colors.error 
          : isFoc ? colors.primary : colors.borderSubtle,
        shadowColor: colors.primary,
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: isFoc && !isErr ? 0.2 : 0,
        shadowRadius: isFoc && !isErr ? 8 : 0,
        elevation: isFoc && !isErr ? 4 : 0,
      };
    });
    
    const errorStyle = useAnimatedStyle(() => {
      return {
        opacity: errorAnim.value,
        transform: [{ translateY: withTiming(error ? 0 : -5, { duration: 200 }) }]
      };
    });

    const handleFocus = (e: any) => {
      setIsFocused(true);
      if (onFocus) onFocus(e);
    };

    const handleBlur = (e: any) => {
      setIsFocused(false);
      if (onBlur) onBlur(e);
    };

    return (
      <View style={styles.wrapper}>
        {label && <Text style={styles.label}>{label}</Text>}
        
        <Animated.View style={[styles.inputContainer, containerStyle]}>
          {leftIcon && <View style={styles.leftIcon}>{leftIcon}</View>}
          
          <RNTextInput
            ref={ref}
            style={[styles.input, { color: colors.textPrimary }]}
            placeholderTextColor={colors.textSecondary}
            onFocus={handleFocus}
            onBlur={handleBlur}
            {...props}
          />
          
          {rightIcon && <View style={styles.rightIcon}>{rightIcon}</View>}
        </Animated.View>

        {(error || helperText) ? (
          <View style={styles.textBottomContainer}>
            {error ? (
              <Animated.Text style={[styles.errorText, errorStyle]}>
                {error}
              </Animated.Text>
            ) : helperText ? (
              <Text style={styles.helperText}>{helperText}</Text>
            ) : null}
          </View>
        ) : null}
      </View>
    );
  }
);

const styles = StyleSheet.create({
  wrapper: {
    width: '100%',
    marginBottom: spacing.md,
  },
  label: {
    color: colors.textSecondary,
    fontSize: fontSizes.sm,
    marginBottom: spacing.sm,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.bg2,
    borderWidth: 1,
    borderRadius: radius.lg,
    height: 56,
    paddingHorizontal: spacing.md,
  },
  input: {
    flex: 1,
    height: '100%',
    fontSize: fontSizes.base,
  },
  leftIcon: {
    marginRight: spacing.sm,
  },
  rightIcon: {
    marginLeft: spacing.sm,
  },
  textBottomContainer: {
    marginTop: spacing.xs,
    minHeight: 18,
  },
  errorText: {
    color: colors.error,
    fontSize: 12,
  },
  helperText: {
    color: colors.textSecondary,
    fontSize: 12,
  },
});
