import React from 'react';
import { View, StyleSheet, Dimensions } from 'react-native';
import { colors, radii, spacing } from '../theme';

const { width } = Dimensions.get('window');
const CARD_WIDTH = (width - spacing.lg * 2 - spacing.md) / 2;

export const ProductCardSkeleton: React.FC = () => {
  return (
    <View style={styles.card}>
      <View style={styles.imagePlaceholder} />
      <View style={styles.details}>
        <View style={styles.categoryLine} />
        <View style={styles.titleLine} />
        <View style={styles.priceLine} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    width: CARD_WIDTH,
    backgroundColor: colors.surfaceCard,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radii.md,
    overflow: 'hidden',
    marginBottom: spacing.md,
  },
  imagePlaceholder: {
    width: '100%',
    aspectRatio: 1,
    backgroundColor: colors.surfaceMuted,
  },
  details: {
    padding: spacing.md,
  },
  categoryLine: {
    width: '40%',
    height: 10,
    backgroundColor: colors.surfaceMuted,
    borderRadius: radii.xs,
    marginBottom: spacing.sm,
  },
  titleLine: {
    width: '80%',
    height: 14,
    backgroundColor: colors.surfaceMuted,
    borderRadius: radii.xs,
    marginBottom: spacing.md,
  },
  priceLine: {
    width: '50%',
    height: 16,
    backgroundColor: colors.surfaceMuted,
    borderRadius: radii.xs,
  },
});
