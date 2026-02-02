import { geminiNodeImpl } from './gemini_node_impl';

/**
 * GEMINI_SERVICE_ADAPTER (V16.3_SURVEILLANCE_PATCH)
 * Update: Added missing analyzeSecurityPatterns method.
 */
export interface AiAuditResult {
  summary: string;
  integrityScore: number;
  warnings: string[];
  visibilityScore?: number;
  proofEntropyScore?: number;
  modelHash?: string;
  modelVersion?: string;
  aiContext?: any;
}

export const GeminiService = {
  async auditBroadcast(data: any): Promise<AiAuditResult> {
    // [FIX] Direct call to implementation
    return geminiNodeImpl.auditBroadcast(data);
  },
  
  async identifyItem(imageUri: string): Promise<any> {
    // [FIX] Stub for now to prevent crashes
    return { label: "Identified Item (Simulated)", confidence: 0.95 };
  },

  // [FIX] Bridge the missing function call to the Node Implementation
  async analyzeSecurityPatterns(logs: any[]): Promise<string[]> {
    return geminiNodeImpl.analyzeSecurityPatterns(logs);
  }
};
