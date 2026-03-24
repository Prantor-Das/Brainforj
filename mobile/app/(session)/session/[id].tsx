import React from 'react';
import { View } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { ScreenContainer } from '../../../components/layout/ScreenContainer';
import { Header } from '../../../components/layout/Header';
import { ThemedText } from '../../../components/ui/ThemedText';
import { ThemedView } from '../../../components/ui/ThemedView';

export default function SessionScreen() {
  const { id } = useLocalSearchParams();

  return (
    <ThemedView useSafeArea style={{ flex: 1 }}>
      <Header title={`Session ${id}`} />
      <ScreenContainer scrollable>
        <View style={{ padding: 16 }}>
          <ThemedText variant="bodyLg">Session IDE and setup will go here.</ThemedText>
        </View>
      </ScreenContainer>
    </ThemedView>
  );
}
