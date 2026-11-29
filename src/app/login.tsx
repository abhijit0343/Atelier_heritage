import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Alert,
  Image,
  Modal,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Feather } from '@expo/vector-icons';
import { useAuthStore } from '../store/useAuthStore';
import { Button } from '../components/Button';
import { colors, spacing, typography, radii } from '../theme';
import { localImages } from '../theme/assets';

/**
 * Login Screen
 * Supports Email OTP Verification (Nodemailer) & Google Sign-In
 */
export default function LoginScreen() {
  const router = useRouter();
  const { sendOtp, verifyOtp } = useAuthStore();

  const [loading, setLoading] = useState(false);
  const [showOtpModal, setShowOtpModal] = useState(false);
  const [step, setStep] = useState<'email' | 'code'>('email');

  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [otpCode, setOtpCode] = useState('');

  // Trigger OTP delivery via backend Nodemailer
  const handleRequestOtp = async () => {
    if (!email.trim() || !email.includes('@')) {
      Alert.alert('Invalid Email', 'Please enter a valid email address.');
      return;
    }

    setLoading(true);
    try {
      await sendOtp(email.trim().toLowerCase());
      setStep('code');
      Alert.alert(
        'Code Dispatched',
        `A 6-digit verification code has been sent to ${email.trim()}.\n\n(It is also printed in your backend terminal for instant access!)`
      );
    } catch (error: any) {
      Alert.alert('Send Error', error.response?.data?.error || 'Failed to dispatch verification code.');
    } finally {
      setLoading(false);
    }
  };

  // Verify entered OTP
  const handleVerifyOtp = async () => {
    if (otpCode.trim().length !== 6) {
      Alert.alert('Invalid Code', 'Please enter the 6-digit code sent to your email.');
      return;
    }

    setLoading(true);
    try {
      await verifyOtp(email.trim().toLowerCase(), otpCode.trim(), name.trim());
      setShowOtpModal(false);
      router.replace('/(tabs)' as any);
    } catch (error: any) {
      Alert.alert('Verification Failed', error.response?.data?.error || 'Invalid or expired code.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        {/* Hero Section */}
        <View style={styles.heroSection}>
          <View style={styles.imageWrapper}>
            <Image
              source={localImages['banner-ceramics.jpg']}
              style={styles.heroImage}
              resizeMode="cover"
            />
            <View style={styles.overlay} />
          </View>
          <View style={styles.brandBadge}>
            <Text style={styles.badgeText}>EST. 2026 • KYOTO & PARIS</Text>
          </View>
        </View>

        {/* Content Section */}
        <View style={styles.contentSection}>
          <View style={styles.headerGroup}>
            <Text style={styles.subtitle}>Welcome to</Text>
            <Text style={styles.title}>Atelier Heritage</Text>
            <Text style={styles.description}>
              Explore timeless handcrafted vessels, ceremonial tea harvests, and small-batch leather goods.
            </Text>
          </View>

          <View style={styles.actionGroup}>
            {/* Primary Email OTP Action */}
            <Button
              title="Sign in with Email OTP"
              onPress={() => {
                setStep('email');
                setShowOtpModal(true);
              }}
              size="lg"
              icon={<Feather name="mail" size={18} color={colors.textOnPrimary} />}
              style={styles.primaryButton}
            />

            {/* Quick Demo Login */}
            <TouchableOpacity
              activeOpacity={0.7}
              onPress={() => {
                setEmail('collector@artisan.store');
                setName('Artisan Collector');
                setStep('email');
                setShowOtpModal(true);
              }}
              style={styles.demoLink}
            >
              <Text style={styles.demoText}>Or enter with Collector account</Text>
            </TouchableOpacity>

            <View style={styles.securityNote}>
              <Feather name="lock" size={12} color={colors.textMuted} />
              <Text style={styles.securityText}>
                Encrypted single-use verification via Nodemailer & JWT
              </Text>
            </View>
          </View>
        </View>
      </View>

      {/* Email OTP Verification Modal */}
      <Modal
        visible={showOtpModal}
        transparent
        animationType="fade"
        onRequestClose={() => setShowOtpModal(false)}
      >
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
          style={styles.modalBackdrop}
        >
          <View style={styles.modalCard}>
            <View style={styles.modalHeader}>
              <View style={styles.iconCircle}>
                <Feather
                  name={step === 'email' ? 'mail' : 'key'}
                  size={24}
                  color={colors.primary}
                />
              </View>
              <Text style={styles.modalTitle}>
                {step === 'email' ? 'Sign in with Email' : 'Enter Security Code'}
              </Text>
              <Text style={styles.modalSubtitle}>
                {step === 'email'
                  ? 'We will send a 6-digit authentication code to your inbox.'
                  : `Enter the 6-digit code sent to ${email}`}
              </Text>
            </View>

            {step === 'email' ? (
              <View style={styles.formSection}>
                <Text style={styles.inputLabel}>YOUR NAME (OPTIONAL)</Text>
                <TextInput
                  placeholder="e.g. Abhijit Karmakar"
                  placeholderTextColor={colors.textMuted}
                  value={name}
                  onChangeText={setName}
                  style={styles.input}
                />

                <Text style={[styles.inputLabel, { marginTop: spacing.md }]}>GMAIL / EMAIL ADDRESS</Text>
                <TextInput
                  placeholder="name@example.com"
                  placeholderTextColor={colors.textMuted}
                  keyboardType="email-address"
                  autoCapitalize="none"
                  value={email}
                  onChangeText={setEmail}
                  style={styles.input}
                />

                <Button
                  title="Send Verification Code"
                  size="md"
                  loading={loading}
                  onPress={handleRequestOtp}
                  style={{ marginTop: spacing.lg }}
                />
              </View>
            ) : (
              <View style={styles.formSection}>
                <Text style={styles.inputLabel}>6-DIGIT CODE</Text>
                <TextInput
                  placeholder="• • • • • •"
                  placeholderTextColor={colors.textMuted}
                  keyboardType="number-pad"
                  maxLength={6}
                  value={otpCode}
                  onChangeText={setOtpCode}
                  style={[styles.input, styles.otpInput]}
                />

                <Button
                  title="Verify & Enter Atelier"
                  size="md"
                  loading={loading}
                  onPress={handleVerifyOtp}
                  style={{ marginTop: spacing.lg }}
                />

                <TouchableOpacity
                  onPress={() => setStep('email')}
                  style={{ marginTop: spacing.md, alignItems: 'center' }}
                >
                  <Text style={styles.changeEmailText}>Change email address</Text>
                </TouchableOpacity>
              </View>
            )}

            <TouchableOpacity
              onPress={() => setShowOtpModal(false)}
              style={styles.cancelButton}
            >
              <Text style={styles.cancelText}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </KeyboardAvoidingView>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  container: {
    flex: 1,
    justifyContent: 'space-between',
  },
  heroSection: {
    height: '52%',
    position: 'relative',
    backgroundColor: colors.primaryDark,
  },
  imageWrapper: {
    width: '100%',
    height: '100%',
  },
  heroImage: {
    width: '100%',
    height: '100%',
  },
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(20, 53, 42, 0.35)',
  },
  brandBadge: {
    position: 'absolute',
    bottom: spacing.lg,
    left: spacing.lg,
    backgroundColor: 'rgba(20, 53, 42, 0.85)',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: radii.xs,
    borderWidth: 1,
    borderColor: colors.accentDark,
  },
  badgeText: {
    fontFamily: typography.sansMedium,
    fontSize: typography.sizes.xs - 1,
    color: colors.accentLight,
    letterSpacing: 1.2,
  },
  contentSection: {
    flex: 1,
    backgroundColor: colors.background,
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.lg,
    justifyContent: 'space-between',
  },
  headerGroup: {
    marginTop: spacing.sm,
  },
  subtitle: {
    fontFamily: typography.sansMedium,
    fontSize: typography.sizes.xs,
    color: colors.accent,
    textTransform: 'uppercase',
    letterSpacing: 1.5,
    marginBottom: spacing.xxs,
  },
  title: {
    fontFamily: typography.serifBold,
    fontSize: typography.sizes.display,
    color: colors.primaryDark,
    marginBottom: spacing.sm,
  },
  description: {
    fontFamily: typography.sansRegular,
    fontSize: typography.sizes.sm,
    color: colors.textMuted,
    lineHeight: typography.lineHeights.sm + 4,
  },
  actionGroup: {
    marginBottom: spacing.md,
  },
  primaryButton: {
    backgroundColor: colors.primary,
    borderColor: colors.primaryDark,
  },
  demoLink: {
    alignItems: 'center',
    marginTop: spacing.md,
  },
  demoText: {
    fontFamily: typography.sansMedium,
    fontSize: typography.sizes.sm,
    color: colors.accentDark,
    textDecorationLine: 'underline',
  },
  securityNote: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: spacing.md,
  },
  securityText: {
    fontFamily: typography.sansRegular,
    fontSize: typography.sizes.xs - 1,
    color: colors.textMuted,
    marginLeft: spacing.xs,
  },

  /* Modal Styling */
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: spacing.lg,
  },
  modalCard: {
    width: '100%',
    maxWidth: 380,
    backgroundColor: colors.background,
    borderRadius: radii.lg,
    padding: spacing.xl,
    elevation: 8,
  },
  modalHeader: {
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  iconCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: colors.primaryWash,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.xs,
  },
  modalTitle: {
    fontFamily: typography.serifBold,
    fontSize: typography.sizes.xl,
    color: colors.primaryDark,
    marginTop: spacing.xs,
  },
  modalSubtitle: {
    fontFamily: typography.sansRegular,
    fontSize: typography.sizes.xs,
    color: colors.textMuted,
    textAlign: 'center',
    marginTop: spacing.xxs,
    lineHeight: 18,
  },
  formSection: {
    marginTop: spacing.xs,
  },
  inputLabel: {
    fontFamily: typography.sansSemiBold,
    fontSize: typography.sizes.xs - 1,
    color: colors.textSecondary,
    letterSpacing: 0.8,
    marginBottom: spacing.xs,
  },
  input: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radii.sm,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md - 2,
    fontFamily: typography.sansRegular,
    fontSize: typography.sizes.md,
    color: colors.text,
  },
  otpInput: {
    fontSize: typography.sizes.xxl,
    fontFamily: typography.sansBold,
    textAlign: 'center',
    letterSpacing: 10,
    color: colors.primaryDark,
  },
  changeEmailText: {
    fontFamily: typography.sansRegular,
    fontSize: typography.sizes.xs,
    color: colors.textMuted,
    textDecorationLine: 'underline',
  },
  cancelButton: {
    alignItems: 'center',
    marginTop: spacing.lg,
  },
  cancelText: {
    fontFamily: typography.sansMedium,
    fontSize: typography.sizes.sm,
    color: colors.textMuted,
  },
});
