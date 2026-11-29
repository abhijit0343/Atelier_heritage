/**
 * Centralized Asset Registry
 * Provides offline bundle-safe image requires with fallback
 */

export const localImages: Record<string, number> = {
  // Banners
  'banner-main.jpg': require('../../assets/images/banners/banner-main.jpg'),
  'banner-ceramics.jpg': require('../../assets/images/banners/banner-ceramics.jpg'),

  // Products
  'product-01.jpg': require('../../assets/images/products/product-01.jpg'),
  'product-02.jpg': require('../../assets/images/products/product-02.jpg'),
  'product-03.jpg': require('../../assets/images/products/product-03.jpg'),
  'product-04.jpg': require('../../assets/images/products/product-04.jpg'),
  'product-05.jpg': require('../../assets/images/products/product-05.jpg'),
  'product-06.jpg': require('../../assets/images/products/product-06.jpg'),
  'product-07.jpg': require('../../assets/images/products/product-07.jpg'),
  'product-08.jpg': require('../../assets/images/products/product-08.jpg'),
  'product-09.jpg': require('../../assets/images/products/product-09.jpg'),
  'product-10.jpg': require('../../assets/images/products/product-10.jpg'),
  'product-11.jpg': require('../../assets/images/products/product-11.jpg'),
  'product-12.jpg': require('../../assets/images/products/product-12.jpg'),
  'product-13.jpg': require('../../assets/images/products/product-13.jpg'),
  'product-14.jpg': require('../../assets/images/products/product-14.jpg'),
  'product-15.jpg': require('../../assets/images/products/product-15.jpg'),
  'product-16.jpg': require('../../assets/images/products/product-16.jpg'),
  'product-17.jpg': require('../../assets/images/products/product-17.jpg'),
  'product-18.jpg': require('../../assets/images/products/product-18.jpg'),
  'product-19.jpg': require('../../assets/images/products/product-19.jpg'),
  'product-20.jpg': require('../../assets/images/products/product-20.jpg'),
};

export function getProductImageSource(imageName?: string) {
  if (imageName && localImages[imageName]) {
    return localImages[imageName];
  }
  // Default to first product if not matched
  return localImages['product-01.jpg'];
}
