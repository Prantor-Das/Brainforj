import { useSharedValue, useAnimatedStyle, withSpring } from 'react-native-reanimated';
import { useCallback } from 'react';

export function useAnimatedPress() {
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const handlePressIn = useCallback(() => {
    scale.value = withSpring(0.97, { damping: 15, stiffness: 200, mass: 0.5 });
  }, [scale]);

  const handlePressOut = useCallback(() => {
    scale.value = withSpring(1, { damping: 15, stiffness: 200, mass: 0.5 });
  }, [scale]);

  return { animatedStyle, handlePressIn, handlePressOut };
}
