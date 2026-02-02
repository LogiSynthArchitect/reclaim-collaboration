import { CloudStorage } from './firebase';
import { IncidentRepo } from '../persistence/repository';
import { GeminiService } from '../../services/ai/gemini';
import { IncidentStatus } from '../../types/incident';

/**
 * RECLAIM CORE: JSON DB (BRIDGE V6.4)
 * Implementation: Added appendLog security adapter.
 */
const IS_NODE = typeof process !== 'undefined' && process.versions && process.versions.node;

export class JSONDatabase {
  private static dirtyCollections: Set<string> = new Set();
  private static syncInProgress = false;

  private static async getImpl() {
    if (IS_NODE) return (await import('./json_db_node_impl.ts')).JSONDatabase;
    return null;
  }

  static async save(collection: string, data: any): Promise<void> {
    const impl = await this.getImpl();
    if (impl) { await impl.save(collection, data); this.dirtyCollections.add(collection); }
    else localStorage.setItem(`RECLAIM_DB_${collection}`, JSON.stringify(data));
  }

  static async load(collection: string): Promise<any> {
    const impl = await this.getImpl();
    if (impl) return await impl.load(collection);
    const data = localStorage.getItem(`RECLAIM_DB_${collection}`);
    return data ? JSON.parse(data) : null;
  }

  static async update(collection: string, operation: (data: any) => any | Promise<any>): Promise<void> {
    const impl = await this.getImpl();
    if (impl) { await impl.update(collection, operation); this.dirtyCollections.add(collection); }
    else {
      const data = await this.load(collection) || {};
      const newData = await operation(JSON.parse(JSON.stringify(data)));
      await this.save(collection, newData);
    }
  }

  /**
   * SECURITY_LOG_ADAPTER (Task 1 Fix)
   * Logic: appends to a log array safely.
   */
  static async appendLog(collection: string, entry: any): Promise<void> {
    await this.update(collection, (data: any) => {
      const logs = Array.isArray(data) ? data : [];
      logs.push(entry);
      return logs;
    });
  }

  /**
   * RECONCILIATION_HEARTBEAT (Task 2 & 7)
   * logic: background worker to re-attempt audits for pending signals.
   */
  static startResyncHeartbeat() {
    if (this.syncInProgress) return;
    setInterval(async () => {
      this.syncInProgress = true;
      
      // 1. Reconcile Cloud Sync
      for (const collection of this.dirtyCollections) {
        try {
          const data = await this.load(collection);
          await CloudStorage.save(collection, 'RECONCILE_HEAD', data);
          this.dirtyCollections.delete(collection);
        } catch (e) {}
      }

      // 2. Task 2: Re-attempt PENDING_AUDIT signals
      try {
        const incidents = await IncidentRepo.getAll();
        const pending = incidents.filter(i => i.status === IncidentStatus.PENDING_AUDIT);
        for (const inc of pending) {
          try {
            const audit = await GeminiService.auditBroadcast(inc);
            inc.status = inc.guaranteeId ? IncidentStatus.STAKED : IncidentStatus.OPEN;
            inc.visibilityScore = audit.visibilityScore;
            inc.proofEntropyScore = audit.proofEntropyScore;
            await IncidentRepo.save(inc.id, inc);
            console.log(`[DIAGNOSTIC] Retroactive Audit Success: ${inc.id}`);
          } catch (ae) { /* Still unreachable */ }
        }
      } catch (e) {}

      this.syncInProgress = false;
    }, 60000);
  }
}
