import { ReputationManager } from '../../logic/social/reputation';
import { JSONDatabase } from '../../infra/storage/json_db';
import { GeminiService } from '../../services/ai/gemini';
import { UserRepo } from '../../infra/persistence/repository';

export class AdminSurveillance {
  static async getWatchlist() {
    const users = await UserRepo.getAll();
    const allUserIds = users.map(u => u.id);
    const securityLogs = await JSONDatabase.load('security') || [];
    const aiFlaggedIds = await GeminiService.analyzeSecurityPatterns(securityLogs);
    const watchlist = await Promise.all(allUserIds.map(async (uid) => {
      const score = await ReputationManager.getReputation(uid);
      const isAIFlagged = aiFlaggedIds.includes(uid);
      return { 
        userId: uid, 
        reputation: score, 
        isAIFlagged,
        status: this.calculateRiskLevel(score, isAIFlagged) 
      };
    }));
    return watchlist.filter(u => u.reputation < 0 || u.isAIFlagged);
  }

  private static calculateRiskLevel(score: number, isAIFlagged: boolean): string {
    // FIX: Strict alignment with IncidentManager's inclusive boundaries (Task 4)
    if (isAIFlagged || score <= -50) return 'CRITICAL: AI_FLAGGED';
    if (score <= -20) return 'MEDIUM RISK';
    return 'LOW RISK';
  }
}
