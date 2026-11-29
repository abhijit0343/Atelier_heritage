/**
 * Safe Google Sign-In wrapper
 * In Expo Go, native binary modules like RNGoogleSignin are not included in the pre-built Expo Go client.
 * This wrapper safely checks if the native TurboModule is available before attempting to configure or call it.
 */

let GoogleSigninModule: typeof import('@react-native-google-signin/google-signin').GoogleSignin | null = null;
let statusCodesModule: typeof import('@react-native-google-signin/google-signin').statusCodes | null = null;

try {
  const gsignin = require('@react-native-google-signin/google-signin');
  GoogleSigninModule = gsignin.GoogleSignin;
  statusCodesModule = gsignin.statusCodes;
} catch (e) {
  // TurboModule not present in standard Expo Go
}

export const GoogleSignin = GoogleSigninModule;
export const statusCodes = statusCodesModule || {
  SIGN_IN_CANCELLED: 'SIGN_IN_CANCELLED',
  IN_PROGRESS: 'IN_PROGRESS',
  PLAY_SERVICES_NOT_AVAILABLE: 'PLAY_SERVICES_NOT_AVAILABLE',
};

export function configureGoogleSignIn() {
  if (!GoogleSignin) {
    return;
  }
  try {
    GoogleSignin.configure({
      webClientId: process.env.EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID || '',
      iosClientId: process.env.EXPO_PUBLIC_GOOGLE_IOS_CLIENT_ID,
      offlineAccess: true,
      forceCodeForRefreshToken: true,
    });
  } catch (error) {
    console.warn('[GoogleSignin Config] Note:', error);
  }
}
