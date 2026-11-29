import { create } from 'zustand';
import { User } from '../types';
import { storageService } from '../services/storage';
import { api } from '../services/api';

interface AuthState {
  user: User | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  checkAuth: () => Promise<boolean>;
  sendOtp: (email: string) => Promise<void>;
  verifyOtp: (email: string, code: string, name?: string) => Promise<void>;
  loginWithGoogle: (idToken: string, userInfo?: Partial<User>) => Promise<void>;
  logout: () => Promise<void>;
}

/**
 * Global Authentication Store with Zustand
 * Supports both Google Sign-In and Email OTP Verification
 */
export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isLoading: true,
  isAuthenticated: false,

  checkAuth: async () => {
    set({ isLoading: true });
    try {
      const accessToken = await storageService.getAccessToken();
      if (!accessToken) {
        set({ user: null, isAuthenticated: false, isLoading: false });
        return false;
      }

      const res = await api.get('/auth/profile');
      set({ user: res.data.user, isAuthenticated: true, isLoading: false });
      return true;
    } catch {
      console.log('[Auth] Token check failed or expired, clearing session.');
      await storageService.clearTokens();
      set({ user: null, isAuthenticated: false, isLoading: false });
      return false;
    }
  },

  sendOtp: async (email: string) => {
    await api.post('/auth/send-otp', { email });
  },

  verifyOtp: async (email: string, code: string, name?: string) => {
    set({ isLoading: true });
    try {
      const res = await api.post('/auth/verify-otp', { email, code, name });
      const { accessToken, refreshToken, user } = res.data;
      await storageService.setTokens(accessToken, refreshToken);
      set({ user, isAuthenticated: true, isLoading: false });
    } catch (error) {
      set({ isLoading: false });
      throw error;
    }
  },

  loginWithGoogle: async (idToken: string, userInfo?: Partial<User>) => {
    set({ isLoading: true });
    try {
      const res = await api.post('/auth/google', {
        idToken,
        userInfo,
      });

      const { accessToken, refreshToken, user } = res.data;
      await storageService.setTokens(accessToken, refreshToken);
      set({ user, isAuthenticated: true, isLoading: false });
    } catch (error) {
      set({ isLoading: false });
      throw error;
    }
  },

  logout: async () => {
    try {
      const refreshToken = await storageService.getRefreshToken();
      if (refreshToken) {
        await api.post('/auth/logout', { refreshToken }).catch(() => {});
      }
    } finally {
      await storageService.clearTokens();
      set({ user: null, isAuthenticated: false, isLoading: false });
    }
  },
}));
