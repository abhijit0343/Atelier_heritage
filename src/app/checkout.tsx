import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Feather } from '@expo/vector-icons';
import { api } from '../services/api';
import { useCartStore } from '../store/useCartStore';
import { useAuthStore } from '../store/useAuthStore';
import { colors, radii, spacing, typography } from '../theme';
import { Button, Header, Input } from '../components';

/**
 * Checkout Screen
 * Keyboard-safe address input form, order summary calculation, and Cash on Delivery order creation
 */
export default function CheckoutScreen() {
  const router = useRouter();
  const { cart, clearCart } = useCartStore();
  const { user } = useAuthStore();

  const [fullName, setFullName] = useState(user?.name || '');
  const [phone, setPhone] = useState('+1 (555) 234-5678');
  const [addressLine1, setAddressLine1] = useState('742 Evergreen Terrace');
  const [addressLine2, setAddressLine2] = useState('Apt 4B');
  const [city, setCity] = useState('Kyoto Arts District');
  const [state, setState] = useState('Prefecture');
  const [postalCode, setPostalCode] = useState('604-8001');

  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const items = cart?.items || [];
  const subtotal = items.reduce(
    (sum, item) => sum + (item.product?.price || 0) * item.quantity,
    0
  );
  const shipping = subtotal > 150 ? 0 : 15.0;
  const totalAmount = subtotal + shipping;

  const validateForm = () => {
    const errs: Record<string, string> = {};
    if (!fullName.trim()) errs.fullName = 'Full recipient name is required';
    if (!phone.trim()) errs.phone = 'Phone number is required';
    if (!addressLine1.trim()) errs.addressLine1 = 'Street address is required';
    if (!city.trim()) errs.city = 'City is required';
    if (!state.trim()) errs.state = 'State / Prefecture is required';
    if (!postalCode.trim()) errs.postalCode = 'Postal code is required';

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handlePlaceOrder = async () => {
    if (!validateForm()) {
      Alert.alert('Incomplete Details', 'Please complete all required shipping fields.');
      return;
    }

    if (items.length === 0) {
      Alert.alert('Empty Bag', 'Your shopping bag has no items.');
      router.replace('/(tabs)/products' as any);
      return;
    }

    setLoading(true);
    try {
      const orderPayload = {
        items: items.map((item) => ({
          product: item.product._id,
          name: item.product.name,
          price: item.product.price,
          variant: item.variant,
          quantity: item.quantity,
          image: item.product.images[0] || '',
        })),
        totalAmount,
        shippingAddress: {
          fullName,
          phone,
          addressLine1,
          addressLine2,
          city,
          state,
          postalCode,
        },
        paymentMethod: 'COD',
      };

      const res = await api.post('/orders', orderPayload);
      await clearCart();

      Alert.alert(
        'Order Confirmed',
        `Thank you for your patronage. Order #${res.data.order._id.slice(-6).toUpperCase()} has been registered.`,
        [
          {
            text: 'View Acquisitions',
            onPress: () => router.replace('/(tabs)/orders' as any),
          },
        ]
      );
    } catch (error: any) {
      Alert.alert('Checkout Failed', error.response?.data?.error || error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <Header showBack title="Atelier Checkout" subtitle="SECURE ORDER" />

      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.keyboardContainer}
      >
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          {/* Shipping Address Section */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>1. Consignment Address</Text>
            <Input
              label="Recipient Full Name"
              value={fullName}
              onChangeText={setFullName}
              error={errors.fullName}
              placeholder="e.g. Eleanor Vance"
            />
            <Input
              label="Telephone Contact"
              value={phone}
              onChangeText={setPhone}
              keyboardType="phone-pad"
              error={errors.phone}
              placeholder="+1 (555) 000-0000"
            />
            <Input
              label="Street Address"
              value={addressLine1}
              onChangeText={setAddressLine1}
              error={errors.addressLine1}
              placeholder="House, studio number, street name"
            />
            <Input
              label="Suite / Unit (Optional)"
              value={addressLine2}
              onChangeText={setAddressLine2}
              placeholder="Apartment, suite, or floor"
            />

            <View style={styles.row}>
              <Input
                label="City"
                value={city}
                onChangeText={setCity}
                error={errors.city}
                containerStyle={styles.halfInput}
              />
              <Input
                label="Postal Code"
                value={postalCode}
                onChangeText={setPostalCode}
                error={errors.postalCode}
                containerStyle={styles.halfInput}
              />
            </View>

            <Input
              label="State / Province"
              value={state}
              onChangeText={setState}
              error={errors.state}
            />
          </View>

          {/* Payment Method Section */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>2. Settlement Method</Text>
            <View style={styles.codCard}>
              <View style={styles.codHeader}>
                <Feather name="check-circle" size={18} color={colors.primary} />
                <Text style={styles.codTitle}>Cash on Consignment (COD)</Text>
              </View>
              <Text style={styles.codDescription}>
                Inspect and approve your handcrafted pieces in person upon courier arrival before payment.
              </Text>
            </View>
          </View>

          {/* Order Summary Section */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>3. Order Consignment Summary</Text>
            <View style={styles.summaryCard}>
              {items.map((item, idx) => (
                <View key={idx} style={styles.summaryItem}>
                  <Text numberOfLines={1} style={styles.summaryItemName}>
                    {item.quantity}x {item.product.name}
                  </Text>
                  <Text style={styles.summaryItemPrice}>
                    ${(item.product.price * item.quantity).toFixed(2)}
                  </Text>
                </View>
              ))}

              <View style={styles.divider} />

              <View style={styles.calcRow}>
                <Text style={styles.calcLabel}>Subtotal</Text>
                <Text style={styles.calcValue}>${subtotal.toFixed(2)}</Text>
              </View>
              <View style={styles.calcRow}>
                <Text style={styles.calcLabel}>Courier Insurance & Transport</Text>
                <Text style={styles.calcValue}>
                  {shipping === 0 ? 'Complimentary' : `$${shipping.toFixed(2)}`}
                </Text>
              </View>
              <View style={[styles.calcRow, styles.totalRow]}>
                <Text style={styles.totalLabel}>Total Payable</Text>
                <Text style={styles.totalValue}>${totalAmount.toFixed(2)}</Text>
              </View>
            </View>
          </View>

          <Button
            title={`Confirm Consignment • $${totalAmount.toFixed(2)}`}
            size="lg"
            onPress={handlePlaceOrder}
            loading={loading}
            style={styles.submitButton}
          />
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  keyboardContainer: {
    flex: 1,
  },
  scrollContent: {
    padding: spacing.lg,
    paddingBottom: spacing.huge,
  },
  section: {
    marginBottom: spacing.xl,
  },
  sectionTitle: {
    fontFamily: typography.serifBold,
    fontSize: typography.sizes.lg,
    color: colors.primaryDark,
    marginBottom: spacing.md,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  halfInput: {
    width: '48%',
  },
  codCard: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.primaryLight,
    borderRadius: radii.md,
    padding: spacing.md,
  },
  codHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.xs,
  },
  codTitle: {
    fontFamily: typography.sansSemiBold,
    fontSize: typography.sizes.md,
    color: colors.primaryDark,
    marginLeft: spacing.sm,
  },
  codDescription: {
    fontFamily: typography.sansRegular,
    fontSize: typography.sizes.sm,
    color: colors.textSecondary,
    lineHeight: typography.lineHeights.sm + 2,
  },
  summaryCard: {
    backgroundColor: colors.surfaceCard,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radii.md,
    padding: spacing.md,
  },
  summaryItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: spacing.xs,
  },
  summaryItemName: {
    fontFamily: typography.sansRegular,
    fontSize: typography.sizes.sm,
    color: colors.textSecondary,
    flex: 1,
    marginRight: spacing.md,
  },
  summaryItemPrice: {
    fontFamily: typography.sansMedium,
    fontSize: typography.sizes.sm,
    color: colors.text,
  },
  divider: {
    height: 1,
    backgroundColor: colors.border,
    marginVertical: spacing.sm,
  },
  calcRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: spacing.xxs,
  },
  calcLabel: {
    fontFamily: typography.sansRegular,
    fontSize: typography.sizes.sm,
    color: colors.textMuted,
  },
  calcValue: {
    fontFamily: typography.sansMedium,
    fontSize: typography.sizes.sm,
    color: colors.text,
  },
  totalRow: {
    borderTopWidth: 1,
    borderTopColor: colors.border,
    paddingTop: spacing.sm,
    marginTop: spacing.xs,
  },
  totalLabel: {
    fontFamily: typography.serifBold,
    fontSize: typography.sizes.lg,
    color: colors.primaryDark,
  },
  totalValue: {
    fontFamily: typography.serifBold,
    fontSize: typography.sizes.xl,
    color: colors.primary,
  },
  submitButton: {
    marginTop: spacing.sm,
  },
});
