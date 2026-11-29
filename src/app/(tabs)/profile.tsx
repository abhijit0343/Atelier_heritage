import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  Alert,
} from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Feather } from '@expo/vector-icons';
import { useAuthStore } from '../../store/useAuthStore';
import { colors, radii, spacing, typography } from '../../theme';
import { Button } from '../../components';

/**
 * Profile Screen
 * Google User credentials, account preferences & secure logout trigger
 */
export default function ProfileScreen() {
  const router = useRouter();
  const { user, logout } = useAuthStore();

  const handleLogout = () => {
    Alert.alert('Sign Out', 'Are you sure you want to end your current session?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Sign Out',
        style: 'destructive',
        onPress: async () => {
          await logout();
          router.replace('/login');
        },
      },
    ]);
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.headerSubtitle}>ACCOUNT PROFILE</Text>
        <Text style={styles.headerTitle}>Patron Overview</Text>
      </View>

      <View style={styles.container}>
        {/* User Card */}
        <View style={styles.profileCard}>
          <View style={styles.avatarCircle}>
            {user?.picture ? (
              <Image source={{ uri: user.picture }} style={styles.avatarImage} />
            ) : (
              <Text style={styles.avatarInitial}>
                {user?.name ? user.name.charAt(0).toUpperCase() : 'A'}
              </Text>
            )}
          </View>

          <View style={styles.userInfo}>
            <Text style={styles.userName}>{user?.name || 'Artisan Collector'}</Text>
            <Text style={styles.userEmail}>{user?.email || 'collector@artisan.store'}</Text>
            <View style={styles.verifiedBadge}>
              <Feather name="check-circle" size={12} color={colors.accent} />
              <Text style={styles.verifiedText}>Google Verified Account</Text>
            </View>
          </View>
        </View>

        {/* Studio Commitments & Info */}
        <View style={styles.menuSection}>
          <View style={styles.menuItem}>
            <Feather name="shield" size={18} color={colors.accent} style={styles.menuIcon} />
            <View style={styles.menuTextGroup}>
              <Text style={styles.menuLabel}>Provenance Guarantee</Text>
              <Text style={styles.menuValue}>Direct studio reduction-fired items</Text>
            </View>
          </View>

          <View style={styles.menuItem}>
            <Feather name="truck" size={18} color={colors.accent} style={styles.menuIcon} />
            <View style={styles.menuTextGroup}>
              <Text style={styles.menuLabel}>Packaging Standard</Text>
              <Text style={styles.menuValue}>100% biodegradable wood-wool & paper</Text>
            </View>
          </View>

          <View style={styles.menuItem}>
            <Feather name="lock" size={18} color={colors.accent} style={styles.menuIcon} />
            <View style={styles.menuTextGroup}>
              <Text style={styles.menuLabel}>Token Cryptography</Text>
              <Text style={styles.menuValue}>Hardware Keystore JWT authentication</Text>
            </View>
          </View>
        </View>

        {/* Sign Out Action */}
        <View style={styles.footerSection}>
          <Button
            title="Sign Out of Atelier"
            variant="outline"
            onPress={handleLogout}
            icon={<Feather name="log-out" size={16} color={colors.danger} />}
            textStyle={{ color: colors.danger }}
            style={styles.logoutButton}
          />
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  headerSubtitle: {
    fontFamily: typography.sansMedium,
    fontSize: typography.sizes.xs - 1,
    color: colors.accent,
    letterSpacing: 2,
    textTransform: 'uppercase',
  },
  headerTitle: {
    fontFamily: typography.serifBold,
    fontSize: typography.sizes.xl,
    color: colors.primaryDark,
  },
  container: {
    flex: 1,
    padding: spacing.lg,
    justifyContent: 'space-between',
  },
  profileCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surfaceCard,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radii.md,
    padding: spacing.lg,
  },
  avatarCircle: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: colors.primaryDark,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  avatarImage: {
    width: '100%',
    height: '100%',
  },
  avatarInitial: {
    fontFamily: typography.serifBold,
    fontSize: typography.sizes.xxl,
    color: colors.accentLight,
  },
  userInfo: {
    marginLeft: spacing.md,
    flex: 1,
  },
  userName: {
    fontFamily: typography.serifSemiBold,
    fontSize: typography.sizes.lg,
    color: colors.primaryDark,
  },
  userEmail: {
    fontFamily: typography.sansRegular,
    fontSize: typography.sizes.xs,
    color: colors.textMuted,
    marginVertical: 2,
  },
  verifiedBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: spacing.xxs,
  },
  verifiedText: {
    fontFamily: typography.sansMedium,
    fontSize: typography.sizes.xs - 1,
    color: colors.accentDark,
    marginLeft: 4,
  },
  menuSection: {
    backgroundColor: colors.surfaceCard,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radii.md,
    padding: spacing.md,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.surfaceMuted,
  },
  menuIcon: {
    marginRight: spacing.md,
  },
  menuTextGroup: {
    flex: 1,
  },
  menuLabel: {
    fontFamily: typography.sansSemiBold,
    fontSize: typography.sizes.sm,
    color: colors.text,
  },
  menuValue: {
    fontFamily: typography.sansRegular,
    fontSize: typography.sizes.xs,
    color: colors.textMuted,
    marginTop: 2,
  },
  footerSection: {
    marginTop: spacing.xl,
  },
  logoutButton: {
    borderColor: colors.border,
  },
});
