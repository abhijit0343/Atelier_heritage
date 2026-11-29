import React, { useEffect, useState, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TextInput,
  TouchableOpacity,
  RefreshControl,
  Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Feather } from '@expo/vector-icons';
import { api } from '../../services/api';
import { Product } from '../../types';
import { colors, radii, spacing, typography } from '../../theme';
import { ProductCard, ProductCardSkeleton, Chip, EmptyState } from '../../components';
import { useCartStore } from '../../store/useCartStore';

const { width } = Dimensions.get('window');

type SortOption = 'latest' | 'price_asc' | 'price_desc' | 'rating';

/**
 * Product List Screen
 * Search bar, category filter pills, sort drawer/chips, and paginated product grid
 */
export default function ProductsScreen() {
  const { addItem } = useCartStore();

  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [search, setSearch] = useState<string>('');
  const [sort, setSort] = useState<SortOption>('latest');
  const [loading, setLoading] = useState<boolean>(true);
  const [refreshing, setRefreshing] = useState<boolean>(false);

  const fetchCatalog = useCallback(async () => {
    try {
      const params: Record<string, string> = {};
      if (selectedCategory !== 'All') params.category = selectedCategory;
      if (search.trim()) params.search = search.trim();
      if (sort !== 'latest') params.sort = sort;

      const [prodRes, catRes] = await Promise.all([
        api.get('/products', { params }),
        api.get('/products/categories'),
      ]);

      setProducts(prodRes.data.products);
      setCategories(['All', ...catRes.data.categories]);
    } catch (error) {
      console.error('Error fetching catalog:', error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [selectedCategory, search, sort]);

  useEffect(() => {
    let ignore = false;
    const delayDebounce = setTimeout(async () => {
      try {
        const params: Record<string, string> = {};
        if (selectedCategory !== 'All') params.category = selectedCategory;
        if (search.trim()) params.search = search.trim();
        if (sort !== 'latest') params.sort = sort;

        const [prodRes, catRes] = await Promise.all([
          api.get('/products', { params }),
          api.get('/products/categories'),
        ]);

        if (!ignore) {
          setProducts(prodRes.data.products);
          setCategories(['All', ...catRes.data.categories]);
          setLoading(false);
          setRefreshing(false);
        }
      } catch (err) {
        if (!ignore) {
          console.error('Error fetching catalog:', err);
          setLoading(false);
          setRefreshing(false);
        }
      }
    }, 250);

    return () => {
      ignore = true;
      clearTimeout(delayDebounce);
    };
  }, [selectedCategory, search, sort]);

  const onRefresh = () => {
    setRefreshing(true);
    fetchCatalog();
  };

  const sortLabels: Record<SortOption, string> = {
    latest: 'Latest',
    price_asc: 'Price: Low-High',
    price_desc: 'Price: High-Low',
    rating: 'Top Rated',
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      {/* Search Bar Header */}
      <View style={styles.header}>
        <View style={styles.searchBar}>
          <Feather name="search" size={18} color={colors.textMuted} style={styles.searchIcon} />
          <TextInput
            placeholder="Search ceramics, teas, leather goods..."
            placeholderTextColor={colors.textMuted}
            value={search}
            onChangeText={setSearch}
            style={styles.searchInput}
            clearButtonMode="while-editing"
          />
          {search.length > 0 && (
            <TouchableOpacity onPress={() => setSearch('')}>
              <Feather name="x" size={16} color={colors.textMuted} />
            </TouchableOpacity>
          )}
        </View>
      </View>

      {/* Category Filter Chips */}
      <View style={styles.filterSection}>
        <FlatList
          horizontal
          data={categories}
          keyExtractor={(item) => item}
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoryList}
          renderItem={({ item }) => (
            <Chip
              label={item}
              selected={selectedCategory === item}
              onPress={() => setSelectedCategory(item)}
            />
          )}
        />
      </View>

      {/* Sort Options Strip */}
      <View style={styles.sortStrip}>
        <Text style={styles.resultsCount}>{products.length} Items Found</Text>
        <View style={styles.sortOptions}>
          {(['latest', 'price_asc', 'price_desc', 'rating'] as SortOption[]).map((option) => (
            <TouchableOpacity
              key={option}
              activeOpacity={0.7}
              onPress={() => setSort(option)}
              style={[styles.sortButton, sort === option && styles.sortButtonActive]}
            >
              <Text style={[styles.sortButtonText, sort === option && styles.sortButtonTextActive]}>
                {sortLabels[option]}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Product List */}
      {loading ? (
        <View style={styles.grid}>
          {[1, 2, 3, 4, 5, 6].map((n) => (
            <ProductCardSkeleton key={n} />
          ))}
        </View>
      ) : (
        <FlatList
          data={products}
          keyExtractor={(item) => item._id}
          numColumns={2}
          columnWrapperStyle={styles.columnWrapper}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={onRefresh}
              tintColor={colors.primary}
            />
          }
          ListEmptyComponent={
            <EmptyState
              icon="search"
              title="No Objects Match"
              description="Try adjusting your query or category filter to discover other handcrafted pieces."
              actionTitle="Clear Search"
              onAction={() => {
                setSearch('');
                setSelectedCategory('All');
              }}
            />
          }
          renderItem={({ item }) => (
            <ProductCard
              product={item}
              style={styles.cardItem}
              onAddToCart={(prod) => addItem(prod, prod.variants[0] || '', 1)}
            />
          )}
        />
      )}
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
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radii.sm,
    paddingHorizontal: spacing.md,
    height: 44,
  },
  searchIcon: {
    marginRight: spacing.sm,
  },
  searchInput: {
    flex: 1,
    fontFamily: typography.sansRegular,
    fontSize: typography.sizes.sm,
    color: colors.text,
  },
  filterSection: {
    paddingVertical: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  categoryList: {
    paddingHorizontal: spacing.lg,
  },
  sortStrip: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    backgroundColor: colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  resultsCount: {
    fontFamily: typography.sansMedium,
    fontSize: typography.sizes.xs,
    color: colors.textMuted,
    textTransform: 'uppercase',
  },
  sortOptions: {
    flexDirection: 'row',
  },
  sortButton: {
    marginLeft: spacing.sm,
    paddingVertical: 2,
    paddingHorizontal: 4,
  },
  sortButtonActive: {
    borderBottomWidth: 1,
    borderBottomColor: colors.accent,
  },
  sortButtonText: {
    fontFamily: typography.sansRegular,
    fontSize: typography.sizes.xs,
    color: colors.textMuted,
  },
  sortButtonTextActive: {
    fontFamily: typography.sansSemiBold,
    color: colors.accentDark,
  },
  listContent: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
    paddingBottom: spacing.xxxl,
  },
  columnWrapper: {
    justifyContent: 'space-between',
  },
  cardItem: {
    width: (width - spacing.lg * 2 - spacing.md) / 2,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
  },
});
