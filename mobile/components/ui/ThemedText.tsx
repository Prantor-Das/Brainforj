import React from 'react';
import { Text, TextProps, StyleSheet } from 'react-native';
import { typography } from '../../theme';

interface ThemedTextProps extends TextProps {
  variant?: keyof typeof typography;
}

export function ThemedText({ variant = 'body', style, ...props }: ThemedTextProps) {
  return (
    <Text style={[typography[variant], style]} {...props} />
  );
}
