/**
 * RECLAIM CORE: FIREBASE (BRIDGE)
 * Implementation: ESM-Aware Cloud Logic (Sovereign Strike)
 */
const IS_NODE = typeof process !== 'undefined' && process.versions && process.versions.node;

export class CloudStorage {
  private static async getImpl() {
    if (IS_NODE) return (await import('./firebase_node_impl.ts')).CloudStorage;
    return (await import('./firebase_stub.ts')).CloudStorage;
  }

  static async save(collection: string, docId: string, data: any) {
    const impl = await this.getImpl();
    return await impl.save(collection, docId, data);
  }

  static async load(collection: string, docId: string) {
    const impl = await this.getImpl();
    return await impl.load(collection, docId);
  }

  static async delete(collection: string, docId: string) {
    const impl = await this.getImpl();
    return await impl.delete(collection, docId);
  }
}
