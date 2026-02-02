/**
 * SOVEREIGN UNIVERSAL BRIDGE
 * Targets: react-native-reanimated, react-native-web internals
 * Purpose: Satisfy deep imports that do not exist on Web.
 */

// 1. Identity Functions (Pass-through)
const identity = (e) => e;
export const findNodeHandle = identity;
export const findHostInstance_DEPRECATED = identity;

// 2. Mock Registries
export const TurboModuleRegistry = {
  get: () => ({}),
  getEnforcing: () => ({}),
};

// 3. Mock Fabric
export const ReactFabric = {
  measure: () => {},
};

// 4. Default Export (Safe Fallback)
export default {
  findNodeHandle,
  findHostInstance_DEPRECATED,
  TurboModuleRegistry,
  ReactFabric,
};
