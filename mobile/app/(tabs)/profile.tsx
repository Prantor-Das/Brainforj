import React from 'react';
import { View } from 'react-native';
import { ScreenContainer } from '../../components/layout/ScreenContainer';
import { Header } from '../../components/layout/Header';
import { ThemedView } from '../../components/ui/ThemedView';
import { ThemedText } from '../../components/ui/ThemedText';

export default function ProfileScreen() {
  return (
    <ThemedView useSafeArea style={{ flex: 1 }}>
      <Header title="Profile" showBack={false} />
      <ScreenContainer>
        <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
          <ThemedText variant="bodySecondary">Profile settings coming soon.</ThemedText>
        </View>
      </ScreenContainer>
    </ThemedView>
  );
}
