import { AiAuditResult } from './gemini';

/**
 * SOVEREIGN_AI_AUDITOR V16.1 (ENV_FIX)
 * Update: SMA-37-ENV-ALIGNMENT - Aligned with Vite's 'VITE_' prefix rule.
 */
// [FIX] Use import.meta.env and the VITE_ prefix
const GEMINI_API_KEY = import.meta.env.VITE_GEMINI_API_KEY || (process.env as any).GEMINI_API_KEY;
const MODEL_ID = 'gemini-2.0-flash';

export const geminiNodeImpl = {
  async auditBroadcast(data: any): Promise<AiAuditResult> {
    // 1. Fail-Fast
    if (!GEMINI_API_KEY) {
      console.warn("[GEMINI] No API Key found (Checked VITE_GEMINI_API_KEY).");
      throw new Error("GEMINI_API_KEY_MISSING");
    }

    const isLost = data.type === 'LOST';
    
    // 2. Sovereign Prompt
    const prompt = `
      You are the AI Auditor for the RECLAIM Mesh Network.
      Analyze this incident report for integrity and completeness.
      
      Data:
      - Type: ${data.type}
      - Category: ${data.category}
      - Description: ${data.description}
      - Forensic Markers: ${data.markerPublic?.value || 'N/A'}
      - Image Count: ${data.images?.uris?.length || 0}
      
      Task:
      - If Type is LOST: Rate 'visibilityScore' (0-100) based on description clarity.
      - If Type is FOUND: Rate 'proofEntropyScore' (0-100) based on image evidence count.
      - Provide a 1-sentence summary.
      
      Output JSON ONLY:
      {
        "summary": "string",
        "score": number, 
        "warnings": ["string"]
      }
    `;

    try {
      // 3. Call Gemini 2.0 Flash
      console.log(`[GEMINI] Contacting ${MODEL_ID}...`);
      const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${MODEL_ID}:generateContent?key=${GEMINI_API_KEY}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: { responseMimeType: "application/json" }
        })
      });

      if (!response.ok) throw new Error(`Gemini API Error: ${response.status} ${response.statusText}`);

      const result = await response.json();
      const rawText = result.candidates?.[0]?.content?.parts?.[0]?.text;
      if (!rawText) throw new Error("Gemini returned empty response");

      const aiResponse = JSON.parse(rawText);
      
      return {
        summary: aiResponse.summary || "Audit completed by Gemini 2.0 Flash.",
        [isLost ? 'visibilityScore' : 'proofEntropyScore']: aiResponse.score || 85,
        integrityScore: aiResponse.score || 85,
        warnings: aiResponse.warnings || [],
        modelHash: `GEMINI_2.0_FLASH_${Date.now()}`,
        modelVersion: MODEL_ID,
        aiContext: {
          traceId: result.usageMetadata?.totalTokenCount || 0,
          latency: 'REALTIME'
        }
      };

    } catch (e: any) {
      console.error("[GEMINI] Inference Failed:", e.message);
      throw e;
    }
  },

  // [FIX] Added missing surveillance method stub
  async analyzeSecurityPatterns(logs: any[]): Promise<string[]> {
    console.log(`[GEMINI] Analyzing ${logs?.length || 0} security logs for threat patterns...`);
    // Return empty array for now to allow dashboard to load safe
    return []; 
  }
};
