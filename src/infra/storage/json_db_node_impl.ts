import fs from 'fs';
import path from 'path';
import crypto from 'crypto';

/**
 * SOVEREIGN PERSISTENCE: NODE_IMPL (V15.0_CHECKSUM)
 */
export class JSONDatabaseNodeImpl {
  private baseDir: string;

  constructor() {
    this.baseDir = path.join(process.cwd(), 'data');
    if (!fs.existsSync(this.baseDir)) fs.mkdirSync(this.baseDir, { recursive: true });
  }

  /**
   * load (Task 5: Checksum Verification)
   */
  async load(collection: string): Promise<any> {
    const filePath = path.join(this.baseDir, `${collection}.json`);
    const backupPath = path.join(this.baseDir, `${collection}.bak`);
    const checksumPath = path.join(this.baseDir, `${collection}.sum`);
    
    if (!fs.existsSync(filePath)) return null;
    
    try { return JSON.parse(fs.readFileSync(filePath, 'utf-8')); } 
    catch (e) {
      if (fs.existsSync(backupPath) && fs.existsSync(checksumPath)) {
        const bakData = fs.readFileSync(backupPath);
        const storedSum = fs.readFileSync(checksumPath, 'utf-8');
        const currentSum = crypto.createHash('sha256').update(bakData).digest('hex');
        
        if (currentSum !== storedSum) throw new Error("FATAL_DB_CORRUPTION: BACKUP_CHECKSUM_FAILURE");
        return JSON.parse(bakData.toString());
      }
      throw e;
    }
  }

  async save(collection: string, data: any): Promise<void> {
    const filePath = path.join(this.baseDir, `${collection}.json`);
    const backupPath = path.join(this.baseDir, `${collection}.bak`);
    const checksumPath = path.join(this.baseDir, `${collection}.sum`);
    const tempPath = path.join(this.baseDir, `${collection}.tmp`);

    if (fs.existsSync(filePath)) {
      const current = fs.readFileSync(filePath);
      fs.writeFileSync(backupPath, current);
      fs.writeFileSync(checksumPath, crypto.createHash('sha256').update(current).digest('hex'));
    }

    fs.writeFileSync(tempPath, JSON.stringify(data, null, 2));
    fs.renameSync(tempPath, filePath);
  }

  async update(collection: string, operation: (data: any) => any | Promise<any>): Promise<void> {
    const data = await this.load(collection) || {};
    const newData = await operation(data); 
    await this.save(collection, newData);
  }
}

export const JSONDatabase = new JSONDatabaseNodeImpl();
