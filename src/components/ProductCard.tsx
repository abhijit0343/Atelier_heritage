import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet, ViewStyle } from 'react-native';
import { useRouter } from 'expo-router';
import { Feather } from '@expo/vector-icons';
import { Product } from '../types';
import { colors, radii, spacing, typography } from '../theme';
import { getProductImageSource } from '../theme/assets';

interface ProductCardProps {
  product: Product;
  onAddToCart?: (product: Product) => void;
  style?: ViewStyle;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onAddToCart,
  style,
}) => {
  const router = useRouter();

  return (
    <TouchableOpacity
      activeOpacity={0.88}
      onPress={() => router.push(`/product/${product._id}` as any)}
      style={[styles.container, style]}
    >
      <View style={styles.imageContainer}>
        <Image
          source={getProductImageSource(product.images[0])}
          style={styles.image}
          resizeMode="cover"
        />
        {product.featured && (
          <View style={styles.badge}>
            <Text style={styles.badgeText}>Heritage</Text>
          </View>
        )}
      </View>

      <View style={styles.details}>
        <Text style={styles.category}>{product.category}</Text>
        <Text numberOfLines={1} style={styles.title}>
          {product.name}
        </Text>
        <Text numberOfLines={1} style={styles.subtitle}>
          {product.subtitle || product.description}
        </Text>

        <View style={styles.footer}>
          <View style={styles.priceContainer}>
            <Text style={styles.price}>${product.price.toFixed(2)}</Text>
            {product.originalPrice && (
              <Text style={styles.originalPrice}>${product.originalPrice.toFixed(2)}</Text>
            )}
          </View>

          {onAddToCart && (
            <TouchableOpacity
              activeOpacity={0.8}
              onPress={() => onAddToCart(product)}
              style={styles.addButton}
              hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
            >
              <Feather name="plus" size={16} color={colors.textOnPrimary} />
            </TouchableOpacity>
          )}
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.surfaceCard,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radii.md,
    overflow: 'hidden',
    marginBottom: spacing.md,
  },
  imageContainer: {
    width: '100%',
    aspectRatio: 1,
    backgroundColor: colors.surfaceMuted,
    position: 'relative',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  badge: {
    position: 'absolute',
    top: spacing.sm,
    left: spacing.sm,
    backgroundColor: colors.primaryDark,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xxs,
    borderRadius: radii.xs,
  },
  badgeText: {
    fontFamily: typography.sansMedium,
    fontSize: typography.sizes.xs - 1,
    color: colors.accentLight,
    textTransform: 'uppercase',
    letterSpacing: 0.8,
  },
  details: {
    padding: spacing.md,
  },
  category: {
    fontFamily: typography.sansMedium,
    fontSize: typography.sizes.xs,
    color: colors.accent,
    textTransform: 'uppercase',
    letterSpacing: 0.8,
    marginBottom: spacing.xxs,
  },
  title: {
    fontFamily: typography.serifSemiBold,
    fontSize: typography.sizes.lg,
    color: colors.primaryDark,
    marginBottom: spacing.xxs,
  },
  subtitle: {
    fontFamily: typography.sansRegular,
    fontSize: typography.sizes.xs,
    color: colors.textMuted,
    marginBottom: spacing.sm,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: spacing.xs,
    paddingTop: spacing.xs,
    borderTopWidth: 1,
    borderTopColor: colors.surfaceMuted,
  },
  priceContainer: {
    flexDirection: 'row',
    alignItems: 'baseline',
  },
  price: {
    fontFamily: typography.serifBold,
    fontSize: typography.sizes.lg,
    color: colors.primary,
  },
  originalPrice: {
    fontFamily: typography.sansRegular,
    fontSize: typography.sizes.xs,
    color: colors.textMuted,
    textDecorationLine: 'line-through',
    marginLeft: spacing.xs,
  },
  addButton: {
    backgroundColor: colors.primary,
    width: 28,
    height: 28,
    borderRadius: radii.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
