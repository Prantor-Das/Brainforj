import { useEffect } from 'react';
import { useSharedValue, useAnimatedStyle, withSpring, withDelay } from 'react-native-reanimated';

export function useSlideUp(delay = 0) {
  const translateY = useSharedValue(20);
  const opacity = useSharedValue(0);

  useEffect(() => {
    translateY.value = withDelay(delay, withSpring(0, { damping: 15, stiffness: 200 }));
    opacity.value = withDelay(delay, withSpring(1, { damping: 15, stiffness: 200 }));
  }, [translateY, opacity, delay]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: translateY.value }],
    opacity: opacity.value,
  }));

  return { animatedStyle };
}
