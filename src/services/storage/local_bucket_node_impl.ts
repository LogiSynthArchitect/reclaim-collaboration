import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import sharp from 'sharp';

/**
 * RECLAIM CORE: STORAGE SERVICE (V15.3_PHASH)
 * Task 2: Perceptual Hashing (aHash) & Provenance.
 */
export class LocalBucket {
  /**
   * computePerceptualHash (aHash 8x8)
   */
  private static async computePerceptualHash(buffer: Buffer): Promise<string> {
    // Resize to 8x8, convert to grayscale, get raw pixel data
    const data = await sharp(buffer)
      .resize(8, 8, { fit: 'fill' })
      .grayscale()
      .raw()
      .toBuffer();

    // Calculate mean
    let sum = 0;
    for (let i = 0; i < data.length; i++) sum += data[i];
    const mean = sum / data.length;

    // Generate hash (1 if > mean, 0 if <= mean)
    let hash = '';
    for (let i = 0; i < data.length; i++) {
      hash += (data[i] > mean) ? '1' : '0';
    }
    
    // Convert binary string to hex for compact storage
    return parseInt(hash, 2).toString(16).padStart(16, '0');
  }

  static async uploadImage(fileBuffer: any, userId: string): Promise<{ uri: string, pHash: string }> {
    const UPLOAD_DIR = path.join(process.cwd(), 'data', 'uploads');
    if (!fs.existsSync(UPLOAD_DIR)) fs.mkdirSync(UPLOAD_DIR, { recursive: true });

    const magic = fileBuffer.slice(0, 4).toString('hex');
    const permitted = { 'ffd8ffe0': 'jpg', '89504e47': 'png', '52494646': 'webp' };
    if (!Object.keys(permitted).some(p => magic.startsWith(p))) {
      const err = new Error("MIME_TYPE_REJECTED: ILLEGAL_MAGIC_BYTES");
      (err as any).errorCode = 'MIME_TYPE_REJECTED'; throw err;
    }

    const processedBuffer = await sharp(fileBuffer).rotate().toBuffer();
    
    // SHA256 (Strict)
    const hash = crypto.createHash('sha256').update(processedBuffer).digest('hex');
    
    // Task 2: pHash (Perceptual)
    const pHash = await LocalBucket.computePerceptualHash(processedBuffer);

    const filename = `${userId}-${Date.now()}-${hash.substring(0, 16)}.jpg`;
    
    const provenanceEntry = {
      hash,
      pHash, // Stored in log
      userId,
      timestamp: Date.now(),
      filename,
      magicSignature: magic
    };
    await (await import('../../infra/storage/json_db')).JSONDatabase.appendLog('asset_provenance', provenanceEntry);

    fs.writeFileSync(path.join(UPLOAD_DIR, filename), processedBuffer);
    
    return { 
      uri: `https://cdn.reclaim.gctu.edu.gh/uploads/${filename}`,
      pHash 
    };
  }
}
