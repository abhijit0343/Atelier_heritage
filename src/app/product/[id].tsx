import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  Dimensions,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Feather } from '@expo/vector-icons';
import { api } from '../../services/api';
import { Product } from '../../types';
import { colors, radii, spacing, typography } from '../../theme';
import { getProductImageSource } from '../../theme/assets';
import { Button, Header, Chip } from '../../components';
import { useCartStore } from '../../store/useCartStore';

const { width } = Dimensions.get('window');

/**
 * Product Details Screen
 * Multi-image gallery carousel, tactile size/variant selector, description, and sticky cart bar
 */
export default function ProductDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { addItem } = useCartStore();

  const [product, setProduct] = useState<Product | null>(null);
  const [selectedVariant, setSelectedVariant] = useState<string>('');
  const [selectedImageIndex, setSelectedImageIndex] = useState<number>(0);
  const [loading, setLoading] = useState<boolean>(true);
  const [adding, setAdding] = useState<boolean>(false);

  useEffect(() => {
    async function fetchDetail() {
      try {
        const res = await api.get(`/products/${id}`);
        const p: Product = res.data.product;
        setProduct(p);
        if (p.variants && p.variants.length > 0) {
          setSelectedVariant(p.variants[0]);
        }
      } catch {
        Alert.alert('Error', 'Unable to retrieve product details.');
      } finally {
        setLoading(false);
      }
    }
    if (id) fetchDetail();
  }, [id]);

  const handleAddToCart = async () => {
    if (!product) return;
    setAdding(true);
    try {
      await addItem(product, selectedVariant, 1);
      Alert.alert(
        'Added to Bag',
        `"${product.name}" has been placed in your atelier bag.`,
        [
          { text: 'Continue Browsing', style: 'cancel' },
          { text: 'View Bag', onPress: () => router.push('/(tabs)/cart' as any) },
        ]
      );
    } catch {
      Alert.alert('Error', 'Failed to add item to bag.');
    } finally {
      setAdding(false);
    }
  };

  if (loading || !product) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <Header showBack title="Atelier Object" />
        <View style={styles.loadingContainer}>
          <Text style={styles.loadingText}>Fetching handcrafted details...</Text>
        </View>
      </SafeAreaView>
    );
  }

  const images = product.images.length > 0 ? product.images : ['product-01.jpg'];

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <Header
        showBack
        subtitle={product.category}
        title="Atelier Object"
        rightAction={
          <TouchableOpacity onPress={() => router.push('/(tabs)/cart' as any)}>
            <Feather name="shopping-bag" size={20} color={colors.primary} />
          </TouchableOpacity>
        }
      />

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {/* Gallery Carousel */}
        <View style={styles.galleryContainer}>
          <Image
            source={getProductImageSource(images[selectedImageIndex])}
            style={styles.mainImage}
            resizeMode="cover"
          />

          {images.length > 1 && (
            <View style={styles.thumbnailStrip}>
              {images.map((img, idx) => (
                <TouchableOpacity
                  key={idx}
                  onPress={() => setSelectedImageIndex(idx)}
                  style={[
                    styles.thumbnail,
                    selectedImageIndex === idx && styles.thumbnailSelected,
                  ]}
                >
                  <Image source={getProductImageSource(img)} style={styles.thumbnailImage} />
                </TouchableOpacity>
              ))}
            </View>
          )}
        </View>

        {/* Object Editorial Description */}
        <View style={styles.detailsSection}>
          <View style={styles.titleRow}>
            <View style={styles.titleGroup}>
              <Text style={styles.categoryKicker}>{product.category}</Text>
              <Text style={styles.title}>{product.name}</Text>
              {product.subtitle ? <Text style={styles.subtitle}>{product.subtitle}</Text> : null}
            </View>
            <View style={styles.priceContainer}>
              <Text style={styles.price}>${product.price.toFixed(2)}</Text>
              {product.originalPrice && (
                <Text style={styles.originalPrice}>${product.originalPrice.toFixed(2)}</Text>
              )}
            </View>
          </View>

          {/* Rating Badge */}
          <View style={styles.ratingRow}>
            <View style={styles.stars}>
              {[1, 2, 3, 4, 5].map((star) => (
                <Feather key={star} name="star" size={14} color={colors.accent} />
              ))}
            </View>
            <Text style={styles.ratingText}>
              {product.rating} ({product.reviewCount} connoisseur reviews)
            </Text>
          </View>

          <View style={styles.divider} />

          {/* Variant Selector */}
          {product.variants.length > 0 && (
            <View style={styles.variantSection}>
              <Text style={styles.sectionLabel}>Select Specification</Text>
              <View style={styles.variantList}>
                {product.variants.map((v) => (
                  <Chip
                    key={v}
                    label={v}
                    selected={selectedVariant === v}
                    onPress={() => setSelectedVariant(v)}
                    style={styles.variantChip}
                  />
                ))}
              </View>
            </View>
          )}

          {/* Material & Craft Description */}
          <View style={styles.descriptionSection}>
            <Text style={styles.sectionLabel}>Studio Note & Provenance</Text>
            <Text style={styles.descriptionText}>{product.description}</Text>
          </View>

          {/* Guarantee Badges */}
          <View style={styles.badgesContainer}>
            <View style={styles.badgeItem}>
              <Feather name="check" size={16} color={colors.accent} />
              <Text style={styles.badgeItemText}>Authentic studio hallmark</Text>
            </View>
            <View style={styles.badgeItem}>
              <Feather name="package" size={16} color={colors.accent} />
              <Text style={styles.badgeItemText}>Insured worldwide transport</Text>
            </View>
          </View>
        </View>
      </ScrollView>

      {/* Sticky Bottom Add-to-Bag Bar */}
      <View style={styles.bottomBar}>
        <View style={styles.bottomPriceGroup}>
          <Text style={styles.bottomLabel}>Investment</Text>
          <Text style={styles.bottomPrice}>${product.price.toFixed(2)}</Text>
        </View>
        <Button
          title="Add to Shopping Bag"
          onPress={handleAddToCart}
          loading={adding}
          size="lg"
          icon={<Feather name="plus" size={18} color={colors.textOnPrimary} />}
          style={styles.addButton}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  loadingContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  loadingText: {
    fontFamily: typography.sansRegular,
    fontSize: typography.sizes.sm,
    color: colors.textMuted,
  },
  scrollContent: {
    paddingBottom: 100,
  },
  galleryContainer: {
    width: '100%',
    backgroundColor: colors.surfaceMuted,
  },
  mainImage: {
    width: width,
    height: width * 0.9,
  },
  thumbnailStrip: {
    flexDirection: 'row',
    padding: spacing.md,
    backgroundColor: colors.surfaceCard,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  thumbnail: {
    width: 56,
    height: 56,
    borderRadius: radii.sm,
    borderWidth: 1,
    borderColor: colors.border,
    marginRight: spacing.sm,
    overflow: 'hidden',
  },
  thumbnailSelected: {
    borderColor: colors.accent,
    borderWidth: 2,
  },
  thumbnailImage: {
    width: '100%',
    height: '100%',
  },
  detailsSection: {
    padding: spacing.lg,
  },
  titleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  titleGroup: {
    flex: 1,
    marginRight: spacing.md,
  },
  categoryKicker: {
    fontFamily: typography.sansMedium,
    fontSize: typography.sizes.xs,
    color: colors.accent,
    textTransform: 'uppercase',
    letterSpacing: 1.5,
    marginBottom: spacing.xxs,
  },
  title: {
    fontFamily: typography.serifBold,
    fontSize: typography.sizes.xxl,
    color: colors.primaryDark,
    lineHeight: typography.lineHeights.xxl,
    marginBottom: spacing.xxs,
  },
  subtitle: {
    fontFamily: typography.sansRegular,
    fontSize: typography.sizes.sm,
    color: colors.textMuted,
  },
  priceContainer: {
    alignItems: 'flex-end',
  },
  price: {
    fontFamily: typography.serifBold,
    fontSize: typography.sizes.xxl,
    color: colors.primary,
  },
  originalPrice: {
    fontFamily: typography.sansRegular,
    fontSize: typography.sizes.xs,
    color: colors.textMuted,
    textDecorationLine: 'line-through',
    marginTop: 2,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: spacing.sm,
  },
  stars: {
    flexDirection: 'row',
    marginRight: spacing.xs,
  },
  ratingText: {
    fontFamily: typography.sansRegular,
    fontSize: typography.sizes.xs,
    color: colors.textMuted,
  },
  divider: {
    height: 1,
    backgroundColor: colors.border,
    marginVertical: spacing.lg,
  },
  variantSection: {
    marginBottom: spacing.lg,
  },
  sectionLabel: {
    fontFamily: typography.sansSemiBold,
    fontSize: typography.sizes.xs,
    color: colors.textSecondary,
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: spacing.sm,
  },
  variantList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  variantChip: {
    marginBottom: spacing.xs,
  },
  descriptionSection: {
    marginBottom: spacing.lg,
  },
  descriptionText: {
    fontFamily: typography.sansRegular,
    fontSize: typography.sizes.md,
    color: colors.textSecondary,
    lineHeight: typography.lineHeights.md + 4,
  },
  badgesContainer: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radii.md,
    padding: spacing.md,
  },
  badgeItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: spacing.xxs,
  },
  badgeItemText: {
    fontFamily: typography.sansRegular,
    fontSize: typography.sizes.sm,
    color: colors.textSecondary,
    marginLeft: spacing.sm,
  },
  bottomBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: colors.background,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  bottomPriceGroup: {
    flex: 1,
  },
  bottomLabel: {
    fontFamily: typography.sansRegular,
    fontSize: typography.sizes.xs,
    color: colors.textMuted,
    textTransform: 'uppercase',
  },
  bottomPrice: {
    fontFamily: typography.serifBold,
    fontSize: typography.sizes.xl,
    color: colors.primaryDark,
  },
  addButton: {
    flex: 1.5,
    backgroundColor: colors.primary,
  },
});
