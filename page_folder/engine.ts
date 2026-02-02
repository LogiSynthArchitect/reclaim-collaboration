import { GeminiService } from '../../services/ai/gemini';
import { IncidentRepo } from '../../infra/persistence/repository';
import { Incident, IncidentStatus } from '../../types/incident';

/**
 * RECLAIM CORE: MATCHING ENGINE (V14.7_ISOLATION)
 */
export class MatchingEngine {
  static async findMatches(lostId: string): Promise<Incident[]> {
    const lostItem = await IncidentRepo.get(lostId);
    if (!lostItem || lostItem.type !== 'LOST') return [];

    // Task 2: Signal Isolation Protocol (PENDING_AUDIT)
    // Filter out any signals awaiting verification to prevent discovery contamination.
    const allIncidents = await IncidentRepo.getAll();
    const candidates = allIncidents.filter(inc => 
      inc.type === 'FOUND' && 
      inc.category === lostItem.category &&
      inc.status === IncidentStatus.OPEN
    );

    if (candidates.length === 0) return [];

    const tokenize = (text: string) => text.toLowerCase().split(/[\s,.-]+/).filter(w => w.length > 2);
    const targetTokens = tokenize(lostItem.description);
    const highProbabilityCandidates = candidates.filter(candidate => {
      const candidateTokens = tokenize(candidate.description);
      return targetTokens.some(t => candidateTokens.includes(t));
    });

    const matches: Incident[] = [];
    const aiChecks = highProbabilityCandidates.slice(0, 5).map(async (candidate) => {
      try {
        const isMatch = await GeminiService.compareItems(lostItem.description, candidate.description);
        if (isMatch) return candidate;
      } catch (e) { return candidate; }
      return null;
    });

    const results = await Promise.all(aiChecks);
    results.forEach(res => { if (res) matches.push(res); });
    return matches;
  }
}
