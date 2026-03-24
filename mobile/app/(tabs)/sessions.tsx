import React from 'react';
import { View } from 'react-native';
import { ScreenContainer } from '../../components/layout/ScreenContainer';
import { Header } from '../../components/layout/Header';
import { ThemedView } from '../../components/ui/ThemedView';
import { SkeletonLoader } from '../../components/ui/SkeletonLoader';
import { ThemedText } from '../../components/ui/ThemedText';

export default function SessionsScreen() {
  return (
    <ThemedView useSafeArea style={{ flex: 1 }}>
      <Header title="Sessions" showBack={false} />
      <ScreenContainer scrollable>
        <View style={{ padding: 16, gap: 16 }}>
          <ThemedText variant="labelLg">Loading your sessions...</ThemedText>
          {Array.from({ length: 5 }).map((_, i) => (
            <SkeletonLoader key={i} height={80} />
          ))}
        </View>
      </ScreenContainer>
    </ThemedView>
  );
}
