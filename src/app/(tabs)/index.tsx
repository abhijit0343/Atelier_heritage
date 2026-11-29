import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  RefreshControl,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Feather } from '@expo/vector-icons';
import { api } from '../../services/api';
import { Product } from '../../types';
import { colors, radii, spacing, typography } from '../../theme';
import { localImages } from '../../theme/assets';
import { ProductCard, ProductCardSkeleton, Chip } from '../../components';
import { useCartStore } from '../../store/useCartStore';

const { width } = Dimensions.get('window');

/**
 * Home Screen
 * Featured hero banner, horizontal category chips, and curated product grid
 */
export default function HomeScreen() {
  const router = useRouter();
  const { addItem, fetchCart } = useCartStore();

  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [loading, setLoading] = useState<boolean>(true);
  const [refreshing, setRefreshing] = useState<boolean>(false);

  const loadData = async () => {
    try {
      const [prodRes, catRes] = await Promise.all([
        api.get('/products'),
        api.get('/products/categories'),
      ]);
      setProducts(prodRes.data.products);
      setCategories(['All', ...catRes.data.categories]);
    } catch (error) {
      console.error('Failed to load home data:', error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    let ignore = false;
    async function init() {
      try {
        const [prodRes, catRes] = await Promise.all([
          api.get('/products'),
          api.get('/products/categories'),
        ]);
        if (!ignore) {
          setProducts(prodRes.data.products);
          setCategories(['All', ...catRes.data.categories]);
          setLoading(false);
        }
      } catch (err) {
        if (!ignore) {
          console.error('Failed to load home data:', err);
          setLoading(false);
        }
      }
    }
    init();
    fetchCart();
    return () => {
      ignore = true;
    };
  }, [fetchCart]);

  const handleRefresh = () => {
    setRefreshing(true);
    loadData();
  };

  const filteredProducts =
    selectedCategory === 'All'
      ? products
      : products.filter((p) => p.category === selectedCategory);

  const featuredProduct = products.find((p) => p.featured) || products[0];

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      {/* Editorial Navigation Bar */}
      <View style={styles.header}>
        <View>
          <Text style={styles.brandKicker}>EDITION 2026</Text>
          <Text style={styles.brandTitle}>Atelier Heritage</Text>
        </View>
        <TouchableOpacity
          activeOpacity={0.7}
          onPress={() => router.push('/(tabs)/products' as any)}
          style={styles.searchIconButton}
        >
          <Feather name="search" size={20} color={colors.text} />
        </TouchableOpacity>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={handleRefresh}
            tintColor={colors.primary}
            colors={[colors.primary]}
          />
        }
      >
        {/* Editorial Hero Banner */}
        <TouchableOpacity
          activeOpacity={0.92}
          onPress={() => {
            if (featuredProduct) {
              router.push(`/product/${featuredProduct._id}` as any);
            }
          }}
          style={styles.heroBanner}
        >
          <Image
            source={localImages['banner-main.jpg']}
            style={styles.heroImage}
            resizeMode="cover"
          />
          <View style={styles.heroOverlay}>
            <View style={styles.heroTag}>
              <Text style={styles.heroTagText}>FEATURED COLLECTION</Text>
            </View>
            <Text style={styles.heroTitle}>Masterworks in Clay & Raw Brass</Text>
            <Text style={styles.heroSubtitle}>
              Authentic studio craftsmanship forged for quiet spaces.
            </Text>
          </View>
        </TouchableOpacity>

        {/* Category Chips Carousel */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Curated Categories</Text>
        </View>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoryScroll}
        >
          {categories.map((cat) => (
            <Chip
              key={cat}
              label={cat}
              selected={selectedCategory === cat}
              onPress={() => setSelectedCategory(cat)}
            />
          ))}
        </ScrollView>

        {/* Product Grid */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>
            {selectedCategory === 'All' ? 'Latest Atelier Works' : selectedCategory}
          </Text>
          <Text style={styles.itemCountText}>{filteredProducts.length} objects</Text>
        </View>

        {loading ? (
          <View style={styles.grid}>
            {[1, 2, 3, 4].map((n) => (
              <ProductCardSkeleton key={n} />
            ))}
          </View>
        ) : (
          <View style={styles.grid}>
            {filteredProducts.map((item) => (
              <ProductCard
                key={item._id}
                product={item}
                style={styles.cardItem}
                onAddToCart={(prod) => addItem(prod, prod.variants[0] || '', 1)}
              />
            ))}
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  brandKicker: {
    fontFamily: typography.sansMedium,
    fontSize: typography.sizes.xs - 1,
    color: colors.accent,
    letterSpacing: 2,
    textTransform: 'uppercase',
  },
  brandTitle: {
    fontFamily: typography.serifBold,
    fontSize: typography.sizes.xl,
    color: colors.primaryDark,
  },
  searchIconButton: {
    width: 36,
    height: 36,
    borderRadius: radii.sm,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scrollContent: {
    paddingBottom: spacing.xxxl,
  },
  heroBanner: {
    marginHorizontal: spacing.lg,
    marginTop: spacing.lg,
    height: 220,
    borderRadius: radii.md,
    overflow: 'hidden',
    position: 'relative',
    backgroundColor: colors.primaryDark,
  },
  heroImage: {
    width: '100%',
    height: '100%',
  },
  heroOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(20, 53, 42, 0.45)',
    padding: spacing.lg,
    justifyContent: 'flex-end',
  },
  heroTag: {
    backgroundColor: colors.accent,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xxs,
    borderRadius: radii.xs,
    alignSelf: 'flex-start',
    marginBottom: spacing.xs,
  },
  heroTagText: {
    fontFamily: typography.sansSemiBold,
    fontSize: typography.sizes.xs - 2,
    color: colors.textOnAccent,
    letterSpacing: 1,
  },
  heroTitle: {
    fontFamily: typography.serifBold,
    fontSize: typography.sizes.xxl,
    color: colors.textOnPrimary,
    lineHeight: typography.lineHeights.xxl,
    marginBottom: spacing.xxs,
  },
  heroSubtitle: {
    fontFamily: typography.sansRegular,
    fontSize: typography.sizes.sm,
    color: '#D8E2DC',
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'baseline',
    paddingHorizontal: spacing.lg,
    marginTop: spacing.xl,
    marginBottom: spacing.md,
  },
  sectionTitle: {
    fontFamily: typography.serifBold,
    fontSize: typography.sizes.lg,
    color: colors.primaryDark,
  },
  itemCountText: {
    fontFamily: typography.sansRegular,
    fontSize: typography.sizes.xs,
    color: colors.textMuted,
  },
  categoryScroll: {
    paddingHorizontal: spacing.lg,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.lg,
  },
  cardItem: {
    width: (width - spacing.lg * 2 - spacing.md) / 2,
  },
});
