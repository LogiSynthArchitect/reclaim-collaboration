import { UserRepo, AssetRepo } from '../../infra/persistence/repository';
import { CampusUser, IdentityState } from '../../types/user';
import { JSONDatabase } from '../../infra/storage/json_db';
import { IAMValidator } from './validator';
import { SessionManager } from './session';
import CryptoJS from 'crypto-js';

/**
 * SOVEREIGN IAM: PROFILE MANAGER (V3.4_ASSET_HYDRATION)
 * Update: Added asset hydration to getProfile to resolve profile images.
 */
export class ProfileManager {
  private static FORBIDDEN_FIELDS = ['id', 'email', 'role', 'reputationScore', 'isVerified', 'joinedAt', 'identityState', 'profileAssetId'];

  /**
   * getProfile (SMA-17-HYDRATION-FIX)
   * Logic: Resolves a token to a profile object AND hydrates the profileImage if an asset ID exists.
   */
  static async getProfile(token: string): Promise<CampusUser | null> {
    const user = await SessionManager.validateToken(token);
    
    // [FIX] Hydrate Profile Image (The Asset-ID Dead End Resolution)
    // If the user has an asset ID but no image data, fetch it from the Vault.
    if (user && user.profileAssetId) {
        try {
            const asset = await AssetRepo.get(user.profileAssetId);
            if (asset && asset.data) {
                // Re-inject the binary/base64 data into the display field so the UI can render it
                user.profileImage = asset.data; 
            }
        } catch (e) {
            console.warn("FAILED_TO_HYDRATE_ASSET", e);
        }
    }
    
    return user;
  }

  static async updateProfile(userId: string, updates: Partial<CampusUser>) {
    const currentUser = await UserRepo.get(userId);
    if (!currentUser) return { error: "USER_NOT_FOUND" };
    if (currentUser.isPendingCorrection || currentUser.identityState === IdentityState.PENDING_REVIEW) return { error: "WRITE_LOCK_ACTIVE: PENDING_REVIEW" };

    const safeUpdates: any = {};
    for (const [key, value] of Object.entries(updates)) {
      if (!this.FORBIDDEN_FIELDS.includes(key)) {
        if (key === 'profileImage' && value) {
          if (currentUser.profileAssetId) await AssetRepo.delete(currentUser.profileAssetId);
          // Generate a Sovereign Asset ID
          const assetId = `ASSET_${CryptoJS.lib.WordArray.random(8).toString()}`;
          // Save the heavy data to the AssetRepo (Vault)
          await AssetRepo.save(assetId, { id: assetId, data: value as string });
          // Store ONLY the Reference ID in the User Profile
          safeUpdates.profileAssetId = assetId;
        } else if (key === 'phoneNumber') safeUpdates[key] = value;
      }
    }

    await UserRepo.save(userId, { ...currentUser, ...safeUpdates });
    await JSONDatabase.appendLog('security', { action: 'PROFILE_UPDATE', userId });
    return { success: true };
  }

  static async setIdentityState(userId: string, newState: IdentityState) {
    const user = await UserRepo.get(userId);
    if (!user) return { error: "USER_NOT_FOUND" };

    user.identityState = newState;
    await UserRepo.save(userId, user);

    if (newState === IdentityState.FLAGGED) {
      const { IncidentManager } = await import('../incident/manager');
      await IncidentManager.revokeGuarantorSignals(userId);
    }

    await JSONDatabase.appendLog('security', { action: 'IDENTITY_STATE_CHANGE', userId, newState });
    return { success: true };
  }

  static async requestCorrection(userId: string, newIndex: string) {
    const validation = IAMValidator.validate(`${newIndex}@gctu.edu.gh`);
    if (!validation.isValid) return { error: `IDENTITY_REJECTED: ${validation.error}` };

    const result = await UserRepo.saveAtomic(userId, (current, all) => {
      if (!current) return { error: "USER_NOT_FOUND" };
      const isConflict = all.some(u => u.indexNumber === newIndex && u.id !== userId);
      if (isConflict) return { error: "INDEX_ALREADY_IN_USE" };

      return {
        ...current,
        isPendingCorrection: true,
        pendingIndexNumber: newIndex,
        identityState: IdentityState.PENDING_REVIEW
      };
    });

    if (result?.error) return result;
    await JSONDatabase.appendLog('security', { action: 'ID_CORRECTION_REQ', userId, newIndex });
    return { success: true };
  }
}
