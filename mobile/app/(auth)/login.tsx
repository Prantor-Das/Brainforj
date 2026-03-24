import React, { useState, useEffect } from 'react';
import { View, StyleSheet, TouchableOpacity, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import { Feather } from '@expo/vector-icons';
import Animated, { useAnimatedStyle, withTiming, useSharedValue } from 'react-native-reanimated';
import { ThemedText } from '../../components/ui/ThemedText';
import { ScreenContainer } from '../../components/layout/ScreenContainer';
import { Button } from '../../components/ui/Button';
import { TextInput } from '../../components/ui/TextInput';
import { colors, spacing, radius } from '../../theme/tokens';
import { useAuth } from '../../hooks/useAuth';

export default function LoginScreen() {
  const router = useRouter();
  const { login } = useAuth();
  
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  
  const [emailError, setEmailError] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [formError, setFormError] = useState('');
  
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const errorHeight = useSharedValue(0);

  useEffect(() => {
    errorHeight.value = withTiming(formError ? 48 : 0, { duration: 300 });
  }, [formError]);

  const animatedErrorStyle = useAnimatedStyle(() => ({
    height: errorHeight.value,
    opacity: errorHeight.value > 0 ? 1 : 0,
    overflow: 'hidden',
    marginTop: formError ? spacing.md : 0,
  }));

  const validateEmail = () => {
    if (!email) {
      setEmailError('Email is required');
      return false;
    }
    if (!email.includes('@')) {
      setEmailError('Invalid email format');
      return false;
    }
    setEmailError('');
    return true;
  };

  const validatePassword = () => {
    if (!password) {
      setPasswordError('Password is required');
      return false;
    }
    setPasswordError('');
    return true;
  };

  const handleLogin = async () => {
    const isEmailValid = validateEmail();
    const isPasswordValid = validatePassword();
    
    if (!isEmailValid || !isPasswordValid) return;

    try {
      setLoading(true);
      setFormError('');
      await login(email, password);
      // Navigation is handled inside login()
    } catch (e: any) {
      setFormError(e?.message || 'Failed to sign in. Please check your credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScreenContainer scrollable>
      <View style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
            <Feather name="arrow-left" size={24} color={colors.textPrimary} />
          </TouchableOpacity>
        </View>

        <View style={styles.titleSection}>
          <ThemedText variant="h2" style={styles.title}>Welcome back</ThemedText>
          <ThemedText variant="body" style={{ color: colors.textSecondary }}>Sign in to continue</ThemedText>
        </View>

        <View style={styles.form}>
          <TextInput
            label="Email"
            placeholder="name@example.com"
            keyboardType="email-address"
            autoCapitalize="none"
            value={email}
            onChangeText={(text) => {
              setEmail(text);
              if (emailError) setEmailError('');
            }}
            onBlur={validateEmail}
            error={emailError}
            editable={!loading}
          />

          <TextInput
            label="Password"
            placeholder="Enter your password"
            secureTextEntry={!showPassword}
            value={password}
            onChangeText={(text) => {
              setPassword(text);
              if (passwordError) setPasswordError('');
            }}
            onBlur={validatePassword}
            error={passwordError}
            editable={!loading}
            rightIcon={
              <Pressable onPress={() => setShowPassword(!showPassword)} hitSlop={8}>
                <Feather 
                  name={showPassword ? 'eye-off' : 'eye'} 
                  size={20} 
                  color={colors.textSecondary} 
                />
              </Pressable>
            }
          />
          
          <TouchableOpacity style={styles.forgotPassword}>
            <ThemedText variant="small" style={{ color: colors.textSecondary }}>Forgot password?</ThemedText>
          </TouchableOpacity>

          <Animated.View style={[styles.errorBanner, animatedErrorStyle]}>
            <Feather name="alert-circle" size={16} color={colors.error} />
            <ThemedText style={styles.errorBannerText}>{formError}</ThemedText>
          </Animated.View>

          <View style={styles.buttonContainer}>
            <Button
              label="Sign in"
              onPress={handleLogin}
              loading={loading}
              disabled={loading}
            />
          </View>
        </View>

        <View style={styles.footer}>
          <ThemedText style={{ color: colors.textSecondary }}>Don't have an account? </ThemedText>
          <TouchableOpacity onPress={() => router.replace('/register')}>
            <ThemedText style={{ color: colors.primary, fontWeight: '600' }}>Sign up</ThemedText>
          </TouchableOpacity>
        </View>
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: spacing.xl,
  },
  header: {
    height: 56,
    justifyContent: 'center',
    marginBottom: spacing.xs,
  },
  backButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    marginLeft: -8,
  },
  titleSection: {
    marginBottom: spacing.xl,
  },
  title: {
    marginBottom: spacing.xs,
  },
  form: {
    flex: 1,
  },
  forgotPassword: {
    alignSelf: 'flex-end',
    marginTop: -spacing.md,
    marginBottom: spacing.md,
  },
  errorBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(239, 68, 68, 0.1)',
    borderRadius: radius.md,
    paddingHorizontal: spacing.md,
    borderLeftWidth: 3,
    borderLeftColor: colors.error,
  },
  errorBannerText: {
    color: colors.error,
    fontSize: 13,
    marginLeft: spacing.sm,
    flex: 1,
  },
  buttonContainer: {
    marginTop: spacing.xl,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: spacing.xxl,
    marginBottom: spacing.xl,
  },
});
