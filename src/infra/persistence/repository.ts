import { CampusUser } from '../../types/user';
import { Incident, MESH_ERROR_CODE, IncidentStatus } from '../../types/incident';
import { JSONDatabase } from '../storage/json_db';
import { CloudStorage } from '../storage/firebase';

/**
 * RECLAIM_REPOSITORY V4.0 (VOUCH_QUERY_UPLINK)
 * Task 3: Enabling targeted incident filtering for the Trust Mesh.
 */
export class Repository<T extends { id: string, _version?: number }> {
  constructor(private readonly COLLECTION: string) {}

  async getAll(): Promise<T[]> {
    const data = await JSONDatabase.load(this.COLLECTION);
    return data ? Object.values(data) as T[] : [];
  }

  async getById(id: string): Promise<T | null> {
    const data = await JSONDatabase.load(this.COLLECTION);
    return data ? data[id] || null : null;
  }

  async get(id: string): Promise<T | null> { return this.getById(id); }

  async getByEmail(email: string): Promise<T | null> {
    const all = await this.getAll();
    return (all as any).find((u: any) => u.email === email) || null;
  }

  /**
   * findPendingForGuarantor (Task 3)
   * Logic: Filters the mesh for incidents specifically nominating this user.
   */
  async findPendingForGuarantor(userId: string): Promise<Incident[]> {
    const all = await this.getAll() as unknown as Incident[];
    return all.filter(inc => 
      inc.guaranteeId === userId && 
      (inc.status === IncidentStatus.OPEN || inc.status === IncidentStatus.PENDING_AUDIT)
    );
  }

  async saveAtomic(id: string, operation: (current: T | null, all: T[]) => (T | { error: string }) | Promise<T | { error: string }>): Promise<any> {
    let result: any = null;

    await JSONDatabase.update(this.COLLECTION, async (data: any = {}) => {
      const all = Object.values(data) as T[];
      const current = data[id] || null;
      const next = await operation(current, all);

      if (next && (next as any).error) {
        result = next;
        return data;
      }

      const entity = next as T;
      if (current && entity._version !== undefined && current._version > entity._version) {
         result = { error: MESH_ERROR_CODE.OPTIMISTIC_LOCK_FAIL };
         return data; 
      }

      entity._version = (current?._version || 0) + 1;
      data[id] = entity;
      result = entity;
      return data;
    });

    if (result && !result.error) {
      await CloudStorage.save(this.COLLECTION, id, result);
    }
    return result;
  }

  async save(arg1: string | T, arg2?: T): Promise<void> {
    const entity = (arg2 ? { ...arg2, id: arg1 } : arg1) as T;
    await JSONDatabase.update(this.COLLECTION, (data: any = {}) => {
      const current = data[entity.id];
      if (current && entity._version !== undefined && current._version > entity._version) {
        throw new Error(MESH_ERROR_CODE.OPTIMISTIC_LOCK_FAIL);
      }
      entity._version = (current?._version || 0) + 1;
      data[entity.id] = entity;
      return data;
    });
    await CloudStorage.save(this.COLLECTION, entity.id, entity);
  }

  async delete(id: string): Promise<void> {
    await JSONDatabase.update(this.COLLECTION, (data: any = {}) => {
      delete data[id];
      return data;
    });
    await CloudStorage.delete(this.COLLECTION, id);
  }
}

export const UserRepo = new Repository<CampusUser>('users');
export const IncidentRepo = new Repository<Incident>('incidents');
export const HandoverRepo = new Repository<any>('handovers');
export const ReputationRepo = new Repository<any>('reputation');
export const AssetRepo = new Repository<{ id: string, data: string }>('assets');
export const GlobalAnchorRepo = new Repository<{ id: string, hash: string, timestamp: number }>('anchors');
