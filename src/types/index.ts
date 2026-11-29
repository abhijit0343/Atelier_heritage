export interface User {
  id: string;
  email: string;
  name: string;
  picture?: string;
}

export interface Product {
  _id: string;
  name: string;
  subtitle?: string;
  description: string;
  price: number;
  originalPrice?: number;
  category: string;
  images: string[];
  variants: string[];
  inStock: boolean;
  featured: boolean;
  rating: number;
  reviewCount: number;
}

export interface CartItem {
  _id: string;
  product: Product;
  variant: string;
  quantity: number;
}

export interface Cart {
  _id: string;
  user: string;
  items: CartItem[];
}

export interface ShippingAddress {
  fullName: string;
  phone: string;
  addressLine1: string;
  addressLine2?: string;
  city: string;
  state: string;
  postalCode: string;
}

export interface OrderItem {
  product: string;
  name: string;
  price: number;
  variant: string;
  quantity: number;
  image: string;
}

export interface Order {
  _id: string;
  items: OrderItem[];
  totalAmount: number;
  shippingAddress: ShippingAddress;
  paymentMethod: string;
  status: string;
  createdAt: string;
}

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
}
