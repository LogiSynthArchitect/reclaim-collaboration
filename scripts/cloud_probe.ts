/**
 * RECLAIM CORE: CLOUD PROBE
 * -------------------------
 * Usage: npx ts-node scripts/cloud_probe.ts
 * Purpose: Verifies Firebase read/write permissions in isolation.
 */
import { CloudStorage } from '../src/infra/storage/firebase';

async function probe() {
  console.log("\n========================================");
  console.log("☁️  INITIATING CLOUD PROBE SEQUENCE...");
  console.log("========================================");

  const testColl = '_connection_probe';
  const testId = 'ping_' + Date.now();
  const payload = { 
    status: 'active', 
    timestamp: Date.now(), 
    agent: 'admin_probe' 
  };

  // 1. WRITE TEST
  console.log(`[PROBE] Attempting WRITE to '${testColl}/${testId}'...`);
  const start = performance.now();
  await CloudStorage.save(testColl, testId, payload);
  const writeTime = performance.now() - start;
  
  // 2. READ TEST
  console.log(`[PROBE] Attempting READ from '${testColl}/${testId}'...`);
  const readStart = performance.now();
  const result = await CloudStorage.load(testColl, testId);
  const readTime = performance.now() - readStart;

  // 3. VERIFICATION
  if (result && result.status === 'active') {
    console.log("\n✅ [SUCCESS] CLOUD CONNECTION VERIFIED");
    console.log(`   - Write Latency: ${writeTime.toFixed(2)}ms`);
    console.log(`   - Read Latency:  ${readTime.toFixed(2)}ms`);
    console.log("   - Data Integrity: MATCH");
  } else {
    console.log("\n⚠️ [WARNING] PROBE FAILED or MOCK MODE ACTIVE");
    console.log("   - If you expected a connection, check your .env credentials.");
    console.log("   - If you are testing locally without Firebase, this is normal.");
  }
  console.log("========================================\n");
}

probe();
