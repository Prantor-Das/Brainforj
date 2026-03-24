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

export default function RegisterScreen() {
  const router = useRouter();
  const { register } = useAuth();
  
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  
  const [nameError, setNameError] = useState('');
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

  const validateName = () => {
    if (!name.trim()) {
      setNameError('Full name is required');
      return false;
    }
    setNameError('');
    return true;
  };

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
    if (password.length < 8) {
      setPasswordError('Password must be at least 8 characters');
      return false;
    }
    setPasswordError('');
    return true;
  };

  const handleRegister = async () => {
    const isNameValid = validateName();
    const isEmailValid = validateEmail();
    const isPasswordValid = validatePassword();
    
    if (!isNameValid || !isEmailValid || !isPasswordValid) return;

    try {
      setLoading(true);
      setFormError('');
      await register(email, password, name);
      // Navigation is handled inside register()
    } catch (e: any) {
      setFormError(e?.message || 'Failed to create account. Please try again.');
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
          <ThemedText variant="h2" style={styles.title}>Create account</ThemedText>
          <ThemedText variant="body" style={{ color: colors.textSecondary }}>Sign up to get started</ThemedText>
        </View>

        <View style={styles.form}>
          <TextInput
            label="Full name"
            placeholder="John Doe"
            value={name}
            onChangeText={(text) => {
              setName(text);
              if (nameError) setNameError('');
            }}
            onBlur={validateName}
            error={nameError}
            editable={!loading}
          />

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
            placeholder="Create a password"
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

          <Animated.View style={[styles.errorBanner, animatedErrorStyle]}>
            <Feather name="alert-circle" size={16} color={colors.error} />
            <ThemedText style={styles.errorBannerText}>{formError}</ThemedText>
          </Animated.View>

          <View style={styles.buttonContainer}>
            <Button
              label="Sign up"
              onPress={handleRegister}
              loading={loading}
              disabled={loading}
            />
            
            <ThemedText style={styles.termsText}>
              By continuing you agree to our Terms of Service
            </ThemedText>
          </View>
        </View>

        <View style={styles.footer}>
          <ThemedText style={{ color: colors.textSecondary }}>Already have an account? </ThemedText>
          <TouchableOpacity onPress={() => router.replace('/login')}>
            <ThemedText style={{ color: colors.primary, fontWeight: '600' }}>Sign in</ThemedText>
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
  termsText: {
    color: colors.textMuted,
    fontSize: 12,
    textAlign: 'center',
    marginTop: spacing.lg,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: spacing.xxl,
    marginBottom: spacing.xl,
  },
});
