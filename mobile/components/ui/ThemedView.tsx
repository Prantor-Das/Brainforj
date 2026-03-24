import React from 'react';
import { View, ViewProps } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors } from '../../theme';

interface ThemedViewProps extends ViewProps {
  useSafeArea?: boolean;
}

export function ThemedView({ useSafeArea = false, style, ...props }: ThemedViewProps) {
  const insets = useSafeAreaInsets();
  
  return (
    <View
      style={[
        { backgroundColor: colors.bg0 },
        useSafeArea && {
          paddingTop: insets.top,
          paddingBottom: insets.bottom,
          paddingLeft: insets.left,
          paddingRight: insets.right,
        },
        style,
      ]}
      {...props}
    />
  );
}
