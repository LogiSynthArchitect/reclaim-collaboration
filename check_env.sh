#!/bin/bash
echo "--- SOVEREIGN DIAGNOSTIC PROTOCOL ---"

# 1. IDENTIFY RUNTIME
if [ -f "app.json" ] && grep -q "expo" package.json; then
  echo "[DETECTED] EXPO MANAGED WORKFLOW"
elif [ -d "android" ] && [ -d "ios" ]; then
  echo "[DETECTED] REACT NATIVE CLI (BARE)"
else
  echo "[WARNING] UNKNOWN PROJECT STRUCTURE"
fi

# 2. CHECK PACKAGE MANAGER
echo -n "PACKAGE MANAGER: "
pnpm --version || echo "pnpm NOT FOUND (CRITICAL FAIL)"

# 3. AUDIT CONFIGURATION FILES
echo "[CONFIG AUDIT]"
[ -f "babel.config.js" ] && echo "✅ babel.config.js found" || echo "❌ babel.config.js MISSING"
[ -f "metro.config.js" ] && echo "✅ metro.config.js found" || echo "❌ metro.config.js MISSING"
[ -f "index.js" ] && echo "✅ index.js (Entry) found" || echo "❌ index.js MISSING"

# 4. CHECK DEPENDENCIES
echo "[DEPENDENCY CHECK]"
grep -E "tamagui|@tamagui|react-native-web" package.json

echo "--- END DIAGNOSTIC ---"
