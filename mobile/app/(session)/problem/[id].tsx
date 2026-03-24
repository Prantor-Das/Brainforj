import React from 'react';
import { View } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { ScreenContainer } from '../../../components/layout/ScreenContainer';
import { Header } from '../../../components/layout/Header';
import { ThemedText } from '../../../components/ui/ThemedText';
import { ThemedView } from '../../../components/ui/ThemedView';

export default function ProblemScreen() {
  const { id } = useLocalSearchParams();

  return (
    <ThemedView useSafeArea style={{ flex: 1 }}>
      <Header title={`Problem ${id}`} />
      <ScreenContainer scrollable>
        <View style={{ padding: 16 }}>
          <ThemedText variant="bodyLg">Problem description and tests will go here.</ThemedText>
        </View>
      </ScreenContainer>
    </ThemedView>
  );
}
