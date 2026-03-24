import React, { useCallback } from 'react';
import { View, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { useRouter } from 'expo-router';
import Animated from 'react-native-reanimated';
import { useOAuth } from '@clerk/expo';
import * as WebBrowser from 'expo-web-browser';
import * as Linking from 'expo-linking';
import { AntDesign, Feather } from '@expo/vector-icons';
import { ThemedText } from '../../components/ui/ThemedText';
import { ScreenContainer } from '../../components/layout/ScreenContainer';
import { colors, spacing, radius } from '../../theme/tokens';
import { useSlideUp } from '../../hooks/useSlideUp';
import { useFadeIn } from '../../hooks/useFadeIn';

WebBrowser.maybeCompleteAuthSession();

export default function WelcomeScreen() {
  const router = useRouter();
  
  const { startOAuthFlow: startGoogleFlow } = useOAuth({ strategy: 'oauth_google' });
  
  const handleOAuth = useCallback(async (startFlow: any) => {
    try {
      const { createdSessionId, setActive } = await startFlow({
        redirectUrl: Linking.createURL('/(tabs)'),
      });
      if (createdSessionId && setActive) {
        await setActive({ session: createdSessionId });
        router.replace('/(tabs)');
      }
    } catch (err) {
      console.error('OAuth error', err);
    }
  }, [router]);

  // Animations
  const { animatedStyle: textSlideStyle } = useSlideUp(300);
  const { animatedStyle: buttonsFadeStyle } = useFadeIn(400);

  return (
    <ScreenContainer scrollable>
      <View style={styles.container}>
        <Animated.View style={[styles.header, textSlideStyle]}>
          <ThemedText variant="h1" style={styles.title}>
            BRAINFORJ
          </ThemedText>
          <ThemedText variant="body" style={styles.tagline}>
            Master your technical interviews.
          </ThemedText>
        </Animated.View>

        <Animated.View style={[styles.illustrationContainer, buttonsFadeStyle]}>
          <Image 
            source={require('../../assets/images/hero.png')} 
            style={styles.heroImage} 
            resizeMode="cover"
          />
        </Animated.View>

        <Animated.View style={[styles.bottomSheet, buttonsFadeStyle]}>
          <View style={styles.sheetHeader}>
            <View style={styles.badge}>
              <ThemedText style={styles.badgeText}>WELCOME BACK</ThemedText>
            </View>
            <ThemedText style={styles.sheetSubtitle}>
              Choose a social provider and jump right into your personalized interview experience.
            </ThemedText>
          </View>

          <View style={styles.buttonStack}>
            <OAuthButton 
              icon={<AntDesign name="google" size={20} color={colors.textPrimary} />}
              label="Continue with Google"
              onPress={() => handleOAuth(startGoogleFlow)}
              variant="outline"
            />
            
            <OAuthButton 
              icon={<Feather name="mail" size={20} color={colors.textPrimary} />}
              label="Continue with Email"
              onPress={() => router.push('/login')}
              variant="outline"
            />
          </View>



          <ThemedText style={styles.termsText}>
            By continuing, you agree to our Terms and Privacy Policy.
          </ThemedText>
        </Animated.View>
      </View>
    </ScreenContainer>
  );
}

function OAuthButton({ icon, label, onPress, variant }: { icon: any, label: string, onPress: () => void, variant: 'outline' | 'solid' }) {
  const isOutline = variant === 'outline';
  return (
    <TouchableOpacity 
      style={[
        styles.oauthBtn, 
        isOutline ? styles.oauthOutline : styles.oauthSolid
      ]} 
      onPress={onPress}
      activeOpacity={0.8}
    >
      <View style={styles.btnLeft}>
        {icon}
      </View>
      <View style={styles.btnCenter}>
        <ThemedText style={[styles.btnLabel, isOutline ? {} : { color: '#000', fontWeight: 'bold' }]}>
          {label}
        </ThemedText>
      </View>
      <View style={styles.btnRight}>
        <Feather name="chevron-right" size={18} color={isOutline ? colors.textSecondary : '#000'} />
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.xxl,
  },
  header: {
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  title: {
    letterSpacing: 2,
    marginBottom: spacing.xs,
  },
  tagline: {
    color: colors.textSecondary,
    fontSize: 14,
  },
  illustrationContainer: {
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  heroImage: {
    width: '100%',
    height: 240,
    borderRadius: radius.xl,
  },
  bottomSheet: {
    backgroundColor: 'rgba(255, 255, 255, 0.03)',
    borderRadius: 32,
    padding: spacing.xl,
    paddingTop: spacing.lg,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.05)',
  },
  sheetHeader: {
    alignItems: 'center',
    marginBottom: spacing.xl,
  },
  badge: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: radius.pill,
    marginBottom: spacing.md,
  },
  badgeText: {
    fontSize: 10,
    fontWeight: 'bold',
    letterSpacing: 1.5,
    color: colors.textSecondary,
  },
  sheetSubtitle: {
    textAlign: 'center',
    color: colors.textSecondary,
    fontSize: 13,
    lineHeight: 20,
    paddingHorizontal: spacing.sm,
  },
  buttonStack: {
    marginBottom: spacing.xl,
  },
  oauthBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 56,
    borderRadius: radius.lg,
    marginBottom: spacing.sm,
    paddingHorizontal: spacing.lg,
  },
  oauthOutline: {
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
    backgroundColor: 'transparent',
  },
  oauthSolid: {
    backgroundColor: '#fff',
  },
  btnLeft: {
    width: 24,
    alignItems: 'flex-start',
  },
  btnCenter: {
    flex: 1,
    alignItems: 'center',
  },
  btnLabel: {
    fontSize: 15,
    fontWeight: '500',
  },
  btnRight: {
    width: 24,
    alignItems: 'flex-end',
  },
  fallbackLogin: {
    marginBottom: spacing.xl,
  },
  termsText: {
    color: colors.textMuted,
    fontSize: 11,
    textAlign: 'center',
  },
});
