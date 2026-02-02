import CryptoJS from 'crypto-js';
import { UserRepo } from '../../infra/persistence/repository';
import { CampusUser, UserRole, IdentityState } from '../../types/user'; 
import { JSONDatabase } from '../../infra/storage/json_db';

/**
 * SOVEREIGN IAM: SESSION MANAGER (V15.2_ROLE_COMPLIANCE)
 * Update: signUp now respects the 'role' parameter requested by the Gateway.
 */
export class SessionManager {
  private static hashPassword(password: string, salt: string): string {
    return CryptoJS.PBKDF2(String(password), String(salt), {
      keySize: 512 / 32,
      iterations: 1000
    }).toString();
  }

  static async checkVelocity(identifier: string): Promise<boolean> {
    const logs = await JSONDatabase.load('velocity_logs') || {};
    const now = Date.now();
    const entry = logs[identifier] || { count: 0, window: now };
    
    if (now - entry.window > 60000) { 
      entry.count = 1; entry.window = now;
    } else {
      entry.count++;
    }

    await JSONDatabase.save('velocity_logs', { ...logs, [identifier]: entry });
    return entry.count <= 10; 
  }

  // [FIX] Added 'requestedRole' parameter
  static async signUp(email: string, pass: string, indexNumber: string, requestedRole?: UserRole): Promise<any> {
    if (!await this.checkVelocity(email)) return { error: "VELOCITY_GATE_ACTIVE" };

    const existing = await UserRepo.getByEmail(email);
    if (existing) return { error: "IDENTITY_ALREADY_EXISTS" };

    const salt = CryptoJS.lib.WordArray.random(128 / 8).toString();
    const hash = this.hashPassword(pass, salt);
    
    // [FIX] Role Assignment Logic: Prefer requested role, fallback to inference
    let role = requestedRole;
    if (!role) {
        role = email.startsWith('admin') ? UserRole.SECURITY : UserRole.STUDENT_PROBATION;
    }

    const newUser: CampusUser = {
      id: CryptoJS.lib.WordArray.random(16).toString(),
      email, 
      role, 
      reputationScore: 100, 
      isVerified: false, 
      joinedAt: Date.now(),
      identityState: IdentityState.UNVERIFIED, 
      // @ts-ignore
      passwordHash: hash, 
      salt: salt,
      indexNumber: (role === UserRole.SECURITY || role === UserRole.ADMIN || role === UserRole.CONTRACTOR) ? 'admin' : indexNumber
    };

    await UserRepo.save(newUser.id, newUser);
    return this.signIn(email, pass);
  }

  static async signIn(email: string, pass: string, fingerprint?: string): Promise<any> {
    if (!await this.checkVelocity(fingerprint || email)) return { error: "VELOCITY_GATE_ACTIVE" };

    const user = await UserRepo.getByEmail(email);
    if (!user) return { error: "USER_NOT_FOUND" };

    const hash = this.hashPassword(pass, (user as any).salt || '');
    if (hash !== (user as any).passwordHash) return { error: "INVALID_CREDENTIALS" };

    const token = CryptoJS.lib.WordArray.random(32).toString();
    await JSONDatabase.update('sessions', (data: any = {}) => {
      data[token] = { userId: user.id, expires: Date.now() + 3600000 };
      return data;
    });
    
    return { token, role: user.role, user: { id: user.id, email: user.email, role: user.role, reputationScore: user.reputationScore } };
  }

  static async validateToken(token: string): Promise<CampusUser | null> {
    const sessions = await JSONDatabase.load('sessions') || {};
    const session = sessions[token];
    if (!session || session.expires < Date.now()) {
      if (session) await JSONDatabase.update('sessions', (data: any) => { delete data[token]; return data; });
      return null;
    }
    return await UserRepo.get(session.userId);
  }

  static async getCurrentUser(): Promise<CampusUser | null> {
    const token = (typeof localStorage !== 'undefined') ? localStorage.getItem('RECLAIM_TOKEN') : null;
    return token ? this.validateToken(token) : null;
  }
}
