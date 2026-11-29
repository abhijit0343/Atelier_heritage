import React, { useEffect } from 'react';
import { View, Text, StyleSheet, ActivityIndicator } from 'react-native';
import { useRouter } from 'expo-router';
import { useAuthStore } from '../store/useAuthStore';
import { colors, spacing, typography } from '../theme';

/**
 * Splash & Auth Gate Screen
 * Evaluates stored token state and navigates to (tabs) or login screen
 */
export default function SplashScreenComponent() {
  const router = useRouter();
  const { checkAuth } = useAuthStore();

  useEffect(() => {
    let mounted = true;

    async function evaluateAuth() {
      // Small intentional pause for splash presence and token read
      await new Promise((res) => setTimeout(res, 500));
      const hasAuth = await checkAuth();

      if (!mounted) return;

      if (hasAuth) {
        router.replace('/(tabs)' as any);
      } else {
        router.replace('/login');
      }
    }

    evaluateAuth();

    return () => {
      mounted = false;
    };
  }, [checkAuth, router]);

  return (
    <View style={styles.container}>
      <View style={styles.center}>
        <Text style={styles.kicker}>MAISON DE L’ARTISAN</Text>
        <Text style={styles.title}>Atelier Heritage</Text>
        <View style={styles.divider} />
        <Text style={styles.tagline}>Curated objects for mindful living</Text>
      </View>

      <View style={styles.footer}>
        <ActivityIndicator size="small" color={colors.accent} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.primaryDark,
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.xxl,
  },
  center: {
    alignItems: 'center',
  },
  kicker: {
    fontFamily: typography.sansMedium,
    fontSize: typography.sizes.xs,
    color: colors.accent,
    letterSpacing: 3,
    marginBottom: spacing.xs,
    textTransform: 'uppercase',
  },
  title: {
    fontFamily: typography.serifBold,
    fontSize: typography.sizes.hero,
    color: colors.textOnPrimary,
    letterSpacing: 1,
  },
  divider: {
    width: 48,
    height: 1,
    backgroundColor: colors.accentDark,
    marginVertical: spacing.lg,
  },
  tagline: {
    fontFamily: typography.sansRegular,
    fontSize: typography.sizes.sm,
    color: '#A2B3AA',
    letterSpacing: 0.5,
  },
  footer: {
    position: 'absolute',
    bottom: spacing.xxxl + spacing.md,
  },
});
