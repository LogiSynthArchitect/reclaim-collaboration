import * as RNW from 'react-native-web';

/**
 * SOVEREIGN BRIDGE: Unified Mobile-to-Web Translator
 * This satisfies libraries (like react-native-svg) that look for 
 * mobile-only internals while running in a Capacitor WebView.
 */

// 1. Fake the Fabric/TurboModule Registries
export const TurboModuleRegistry = {
  get: () => null,
  getEnforcing: () => null,
};

export const codegenNativeComponent = () => null;

// 2. Re-export everything from react-native-web
// This allows this file to fully replace 'react-native'
export * from 'react-native-web';

// 3. Handle default export
export default RNW.default || RNW;
