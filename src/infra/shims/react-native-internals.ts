/**
 * SOVEREIGN SHIM: Mobile-to-Web Bridge
 * This fakes mobile-only internal utilities to satisfy the bundler.
 */
const noop = () => null;
export default noop;
export const codegenNativeComponent = noop;
