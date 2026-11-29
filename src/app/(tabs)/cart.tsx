import React, { useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Image,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Feather } from '@expo/vector-icons';
import { useCartStore } from '../../store/useCartStore';
import { colors, radii, spacing, typography } from '../../theme';
import { getProductImageSource } from '../../theme/assets';
import { Button, QuantityStepper, EmptyState } from '../../components';
import { CartItem } from '../../types';

/**
 * Cart Screen
 * Quantity stepper, swipe/tap to remove, live subtotal, and checkout trigger
 */
export default function CartScreen() {
  const router = useRouter();
  const { cart, fetchCart, updateItemQuantity, removeItem, clearCart } =
    useCartStore();

  useEffect(() => {
    fetchCart();
  }, [fetchCart]);

  const items = cart?.items || [];
  const subtotal = items.reduce(
    (sum, item) => sum + (item.product?.price || 0) * item.quantity,
    0
  );
  const estimatedShipping = items.length > 0 ? (subtotal > 150 ? 0 : 15.0) : 0;
  const total = subtotal + estimatedShipping;

  const handleClear = () => {
    Alert.alert('Empty Cart', 'Are you sure you wish to clear all atelier pieces?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Empty', style: 'destructive', onPress: clearCart },
    ]);
  };

  const renderCartItem = ({ item }: { item: CartItem }) => {
    if (!item.product) return null;

    return (
      <View style={styles.itemRow}>
        <Image
          source={getProductImageSource(item.product.images?.[0])}
          style={styles.itemImage}
        />
        <View style={styles.itemDetails}>
          <View style={styles.itemHeader}>
            <Text numberOfLines={1} style={styles.itemTitle}>
              {item.product.name}
            </Text>
            <TouchableOpacity
              onPress={() => removeItem(item._id)}
              hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
            >
              <Feather name="trash-2" size={16} color={colors.textMuted} />
            </TouchableOpacity>
          </View>

          {item.variant ? <Text style={styles.itemVariant}>{item.variant}</Text> : null}

          <View style={styles.itemFooter}>
            <Text style={styles.itemPrice}>
              ${(item.product.price * item.quantity).toFixed(2)}
            </Text>

            <QuantityStepper
              quantity={item.quantity}
              onIncrement={() => updateItemQuantity(item._id, item.quantity + 1)}
              onDecrement={() => updateItemQuantity(item._id, item.quantity - 1)}
            />
          </View>
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      {/* Editorial Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.headerSubtitle}>YOUR SELECTION</Text>
          <Text style={styles.headerTitle}>Shopping Bag</Text>
        </View>
        {items.length > 0 && (
          <TouchableOpacity onPress={handleClear}>
            <Text style={styles.clearText}>Clear</Text>
          </TouchableOpacity>
        )}
      </View>

      {items.length === 0 ? (
        <EmptyState
          icon="shopping-bag"
          title="Your Bag is Empty"
          description="You haven’t selected any handcrafted works yet. Explore our latest studio firings and tea harvests."
          actionTitle="Explore Catalog"
          onAction={() => router.push('/(tabs)/products' as any)}
        />
      ) : (
        <View style={styles.container}>
          <FlatList
            data={items}
            keyExtractor={(item) => item._id}
            renderItem={renderCartItem}
            contentContainerStyle={styles.listContent}
            showsVerticalScrollIndicator={false}
          />

          {/* Subtotal & Checkout Bottom Bar */}
          <View style={styles.summaryCard}>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Subtotal</Text>
              <Text style={styles.summaryValue}>${subtotal.toFixed(2)}</Text>
            </View>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Standard Shipping</Text>
              <Text style={styles.summaryValue}>
                {estimatedShipping === 0 ? 'Complimentary' : `$${estimatedShipping.toFixed(2)}`}
              </Text>
            </View>
            <View style={[styles.summaryRow, styles.totalRow]}>
              <Text style={styles.totalLabel}>Estimated Total</Text>
              <Text style={styles.totalValue}>${total.toFixed(2)}</Text>
            </View>

            <Button
              title="Proceed to Checkout"
              size="lg"
              onPress={() => router.push('/checkout' as any)}
              style={styles.checkoutButton}
            />
          </View>
        </View>
      )}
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
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'baseline',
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
  clearText: {
    fontFamily: typography.sansRegular,
    fontSize: typography.sizes.sm,
    color: colors.textMuted,
  },
  listContent: {
    padding: spacing.lg,
  },
  itemRow: {
    flexDirection: 'row',
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  itemImage: {
    width: 80,
    height: 80,
    borderRadius: radii.sm,
    backgroundColor: colors.surfaceMuted,
  },
  itemDetails: {
    flex: 1,
    marginLeft: spacing.md,
    justifyContent: 'space-between',
  },
  itemHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  itemTitle: {
    fontFamily: typography.serifSemiBold,
    fontSize: typography.sizes.md,
    color: colors.primaryDark,
    flex: 1,
    marginRight: spacing.sm,
  },
  itemVariant: {
    fontFamily: typography.sansRegular,
    fontSize: typography.sizes.xs,
    color: colors.textMuted,
  },
  itemFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: spacing.xs,
  },
  itemPrice: {
    fontFamily: typography.serifBold,
    fontSize: typography.sizes.md,
    color: colors.primary,
  },
  summaryCard: {
    backgroundColor: colors.surfaceCard,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    padding: spacing.lg,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: spacing.xs,
  },
  summaryLabel: {
    fontFamily: typography.sansRegular,
    fontSize: typography.sizes.sm,
    color: colors.textSecondary,
  },
  summaryValue: {
    fontFamily: typography.sansMedium,
    fontSize: typography.sizes.sm,
    color: colors.text,
  },
  totalRow: {
    borderTopWidth: 1,
    borderTopColor: colors.border,
    paddingTop: spacing.sm,
    marginTop: spacing.xs,
    marginBottom: spacing.md,
  },
  totalLabel: {
    fontFamily: typography.serifSemiBold,
    fontSize: typography.sizes.lg,
    color: colors.primaryDark,
  },
  totalValue: {
    fontFamily: typography.serifBold,
    fontSize: typography.sizes.xl,
    color: colors.primary,
  },
  checkoutButton: {
    backgroundColor: colors.primary,
  },
});
