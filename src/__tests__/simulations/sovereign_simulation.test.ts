import { describe, test, expect, beforeAll, vi } from 'vitest';
import fs from 'fs';
import { ReclaimAPI } from '../../api/gateway';
import { UserRepo, IncidentRepo } from '../../infra/persistence/repository';
import { IncidentManager } from '../../logic/incident/manager';
import { IncidentStatus } from '../../types/incident';

describe('V14.7 PERFORMANCE & CONCURRENCY STRESS (Task 5)', () => {
  let idG = '';

  beforeAll(async () => {
    if (fs.existsSync('data')) fs.rmSync('data', { recursive: true, force: true });
    fs.mkdirSync('data');
    const regG = await ReclaimAPI.Auth.register({ email: 'guarantor@gctu.edu.gh', password: 'Pass123!' }) as any;
    idG = regG.user.id;
    await UserRepo.save(idG, { ...regG.user, trustTier: 'VERIFIED' } as any);
  });

  test('Mass Revocation Propagation Under Load', async () => {
    // 1. Setup: 500 signals staked by one guarantor
    const startSetup = performance.now();
    const batchSize = 500;
    const incidents: any = {};
    for (let i = 0; i < batchSize; i++) {
      const id = `STRESS_INC_${i}`;
      incidents[id] = { id, guaranteeId: idG, status: IncidentStatus.STAKED, reputationImpact: 2.0 };
    }
    await (await import('../../infra/storage/json_db')).JSONDatabase.save('incidents', incidents);
    console.log(`[STRESS] Setup ${batchSize} signals: ${(performance.now() - startSetup).toFixed(2)}ms`);

    // 2. Task 5: Execute mass revocation
    const startRevoke = performance.now();
    await IncidentManager.revokeGuarantorSignals(idG);
    const duration = performance.now() - startRevoke;

    // 3. Validation
    const updated = await IncidentRepo.getAll();
    const affected = updated.filter(i => i.status === IncidentStatus.GUARANTOR_REVOKED);
    
    console.table([{ Operation: 'Bulk_Revocation', Signals: batchSize, Duration_ms: duration.toFixed(2), Threshold_ms: 200 }]);
    expect(affected.length).toBe(batchSize);
    expect(duration).toBeLessThan(200); 
  });
});
