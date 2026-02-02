import { describe, it, expect } from 'vitest'
import { geminiNodeImpl } from '../../services/ai/gemini_node_impl'

/**
 * SOVEREIGN_INTELLIGENCE_PROBE (V1.0)
 * Purpose: Verify Gemini 2.0 Flash Connectivity.
 */
describe('SOVEREIGN_INTELLIGENCE_PROBE', () => {
  it('should successfully establish a handshake with Gemini 2.0 Flash', async () => {
    console.log('[PROBE] Initiating Mesh Handshake...');
    
    const testData = {
      type: 'LOST',
      category: 'ELECTRONICS',
      description: 'Test signal for mesh diagnostic verification.',
      markerPublic: { value: 'DIAGNOSTIC_PROBE' }
    };

    try {
      const result = await geminiNodeImpl.auditBroadcast(testData);
      
      console.log('------------------------------------------------');
      console.log('GEMINI_STATUS: ONLINE');
      console.log('MODEL_VERSION:', result.modelVersion);
      console.log('INTEGRITY_SUMMARY:', result.summary);
      console.log('VISIBILITY_SCORE:', (result as any).visibilityScore);
      console.log('------------------------------------------------');

      expect(result.modelVersion).toBe('gemini-2.0-flash');
      
    } catch (e: any) {
      console.error('------------------------------------------------');
      console.error('GEMINI_STATUS: OFFLINE');
      console.error('ERROR_CODE:', e.message);
      if (e.message === 'GEMINI_API_KEY_MISSING') {
        console.error('REMEDY: Add GEMINI_API_KEY to your .env file.');
      }
      console.error('------------------------------------------------');
      throw e;
    }
  }, 15000); // 15s timeout for API latency
});
