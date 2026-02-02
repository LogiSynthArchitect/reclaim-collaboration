import admin from 'firebase-admin';
import * as dotenv from 'dotenv';
import path from 'path';

dotenv.config({ path: path.resolve(process.cwd(), '.env') });

const serviceAccountVar = process.env.FIREBASE_SERVICE_ACCOUNT;
const projectId = process.env.FIREBASE_PROJECT_ID;
const IS_NODE = typeof process !== 'undefined' && process.versions && process.versions.node;
const isMock = !serviceAccountVar || !projectId || !IS_NODE;

if (!isMock && IS_NODE) {
  try {
    let credential;
    if (serviceAccountVar && serviceAccountVar.startsWith('{')) {
       credential = admin.credential.cert(JSON.parse(serviceAccountVar));
    } else if (serviceAccountVar) {
       credential = admin.credential.cert(serviceAccountVar);
    }
    
    if (!admin.apps.length) {
      admin.initializeApp({ credential, projectId: projectId }); admin.firestore().settings({ ignoreUndefinedProperties: true });
      // FIX: Enable ignoreUndefinedProperties to prevent Firestore Save crashes
      admin.firestore().settings({ ignoreUndefinedProperties: true });
    }
    console.log("[CLOUD] Firebase Adapter: CONNECTED (NODE-ESM)");
  } catch (e) {
    console.error("[CLOUD] Firebase Init Failed:", e);
  }
}

export class CloudStorage {
  static get db() { 
    return (isMock || !admin.apps.length) ? null : admin.firestore(); 
  }

  static async save(collection: string, docId: string, data: any) {
    if (isMock || !this.db) return; 
    if (!docId || docId === 'undefined') return;
    try { 
      await this.db.collection(collection).doc(docId).set(data, { merge: true }); 
    } catch (e) { 
      console.error(`[CLOUD ERROR] Save ${collection}/${docId}:`, e); 
    }
  }

  static async load(collection: string, docId: string) {
    if (isMock || !this.db || !docId || docId === 'undefined') return null;
    try {
      const doc = await this.db.collection(collection).doc(docId).get();
      return doc.exists ? doc.data() : null;
    } catch (e) { return null; }
  }

  static async delete(collection: string, docId: string) {
    if (isMock || !this.db || !docId || docId === 'undefined') return;
    try { 
      await this.db.collection(collection).doc(docId).delete(); 
    } catch (e) { 
      console.error(`[CLOUD ERROR] Delete ${collection}/${docId}:`, e); 
    }
  }
}
