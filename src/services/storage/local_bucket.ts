/**
 * SOVEREIGN STORAGE: LOCAL BUCKET (V2.2_PERSISTENT)
 * Fix: Replaced ephemeral ObjectURL with persistent Base64 string.
 * This ensures "Sovereign Persistence" across session refreshes.
 */
export const LocalBucket = {
  uploadImage: async (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      
      reader.onload = () => {
        if (typeof reader.result === 'string') {
          // [!] PERSISTENCE: Base64 data survives page refreshes in local repositories
          resolve(reader.result);
        } else {
          reject(new Error("FAILED_TO_CONVERT_ASSET_TO_BASE64"));
        }
      };

      reader.onerror = () => reject(new Error("FILE_READ_ERROR"));
      
      reader.readAsDataURL(file);
    });
  }
};
