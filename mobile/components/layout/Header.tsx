import React from 'react';
import { View, StyleSheet, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import { Feather } from '@expo/vector-icons';
import { ThemedText } from '../ui/ThemedText';
import { colors, spacing } from '../../theme';

interface HeaderProps {
  title: string;
  showBack?: boolean;
  rightAction?: React.ReactNode;
}

export function Header({ title, showBack = true, rightAction }: HeaderProps) {
  const router = useRouter();

  return (
    <View style={styles.container}>
      {showBack ? (
        <Pressable 
          onPress={() => router.back()} 
          style={styles.backButton}
          hitSlop={8}
        >
          <Feather name="chevron-left" size={24} color={colors.textPrimary} />
        </Pressable>
      ) : (
        <View style={styles.placeholder} />
      )}
      
      <ThemedText variant="h4" style={styles.title} numberOfLines={1}>
        {title}
      </ThemedText>

      <View style={styles.rightAction}>
        {rightAction}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    backgroundColor: colors.bg0,
    borderBottomWidth: 1,
    borderBottomColor: colors.borderSubtle,
    height: 56,
  },
  backButton: {
    padding: spacing.xs,
    marginLeft: -spacing.xs,
  },
  title: {
    flex: 1,
    textAlign: 'center',
  },
  placeholder: {
    width: 32,
  },
  rightAction: {
    width: 32,
    alignItems: 'flex-end',
  },
});
