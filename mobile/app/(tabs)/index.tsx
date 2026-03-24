import React from 'react';
import { View } from 'react-native';
import { ScreenContainer } from '../../components/layout/ScreenContainer';
import { Header } from '../../components/layout/Header';
import { ThemedView } from '../../components/ui/ThemedView';
import { ThemedText } from '../../components/ui/ThemedText';
import { Surface } from '../../components/ui/Surface';
import { Badge } from '../../components/ui/Badge';
import { SectionHeader } from '../../components/layout/SectionHeader';
import { PressableRow } from '../../components/ui/PressableRow';
import { Feather } from '@expo/vector-icons';
import { colors } from '../../theme';

export default function DashboardScreen() {
  return (
    <ThemedView useSafeArea style={{ flex: 1 }}>
      <Header title="Dashboard" showBack={false} />
      <ScreenContainer scrollable>
        <View style={{ padding: 16, gap: 24 }}>
          <Surface variant="elevated">
            <ThemedText variant="h3" style={{ marginBottom: 8 }}>Welcome back</ThemedText>
            <ThemedText variant="body" style={{ color: colors.textSecondary }}>
              Ready to crush some coding interviews?
            </ThemedText>
            <Badge label="PRO" color="primary" style={{ marginTop: 16 }} />
          </Surface>

          <View>
            <SectionHeader title="Recent Activity" actionLabel="See all" onAction={() => {}} />
            <View style={{ gap: 8 }}>
              <PressableRow
                title="Two Sum"
                subtitle="Completed • Easy"
                leftIcon={<Feather name="check-circle" size={20} color={colors.success} />}
                onPress={() => {}}
              />
              <PressableRow
                title="LRU Cache"
                subtitle="In Progress • Medium"
                leftIcon={<Feather name="code" size={20} color={colors.warning} />}
                onPress={() => {}}
              />
            </View>
          </View>
        </View>
      </ScreenContainer>
    </ThemedView>
  );
}
