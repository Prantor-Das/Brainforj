import { Stack } from 'expo-router';
import { colors } from '../../theme';

export default function SessionLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: colors.bg0 },
        animation: 'slide_from_bottom',
      }}
    >
      <Stack.Screen name="session/[id]" />
      <Stack.Screen name="problem/[id]" />
    </Stack>
  );
}
