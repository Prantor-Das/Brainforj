import React from 'react';
import { View } from 'react-native';
import { ThemedText } from '../../components/ui/ThemedText';
import { ScreenContainer } from '../../components/layout/ScreenContainer';

export default function AuthScreen() {
  return (
    <ScreenContainer>
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <ThemedText variant="h1">Sign in to Brainforj</ThemedText>
      </View>
    </ScreenContainer>
  );
}
