import { useState } from 'react';
import { ReclaimAPI } from '../../../api/gateway';
import { SovereignStorage } from '../../../infra/storage/sovereign_storage';
import { useLocation } from 'wouter';
import { MESH_ERROR_CODE, CustodyState } from '../../../types/incident';
import { GeminiService } from '../../../services/ai/gemini';
import CryptoJS from 'crypto-js';

/**
 * SOVEREIGN REPORTER HOOK V6.0 (CYNICAL_AI)
 * Upgrade:
 * 1. AI Fallback is now "Zero Trust" (0% Integrity) to force UI warnings.
 */
export const useReporter = () => {
  const [step, setStep] = useState(0);
  const [type, setType] = useState<'LOST' | 'FOUND' | null>(null);
  
  // Spatiotemporal State
  const [sector, setSector] = useState('');
  const [timeRange, setTimeRange] = useState({ fromTimestamp: Date.now(), toTimestamp: Date.now() });
  const [foundTimestamp, setFoundTimestamp] = useState(Date.now());

  // Incident Specifics
  const [description, setDescription] = useState('');
  const [locationText, setLocationText] = useState('');
  const [category, setCategory] = useState('ELECTRONICS');
  const [subcategory, setSubcategory] = useState('PHONE');
  
  // Schema Specifics
  const [brand, setBrand] = useState('');
  const [model, setModel] = useState('');
  const [keyCount, setKeyCount] = useState('');
  const [walletContents, setWalletContents] = useState('');
  
  const [custody, setCustody] = useState<CustodyState>(CustodyState.PERSONAL);
  const [availability, setAvailability] = useState('');

  // Trust Anchor State
  const [guaranteeId, setGuaranteeId] = useState('');

  // AI & Evidence State
  const [images, setImages] = useState<any[]>([]);
  const [aiStats, setAiStats] = useState<{ integrity: number; visibility: number; summary: string } | null>(null);
  
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [errorCode, setErrorCode] = useState<MESH_ERROR_CODE | null>(null);
  const [_, setLocation] = useLocation();

  // [REAL] Gemini Audit
  const analyzeSignal = async () => {
    if (aiStats) return; 

    // Construct the payload for Gemini
    const probeData = {
        type,
        category,
        description,
        markerPublic: { value: description }, // Use description as marker proxy
        images: { uris: images.map(i => i.uri) }
    };

    try {
        const result = await GeminiService.auditBroadcast(probeData);
        setAiStats({
            integrity: result.integrityScore,
            visibility: result.visibilityScore || 0,
            summary: result.summary
        });
    } catch (e) {
        // [FIX] CYNICAL FALLBACK: If AI fails, assume ZERO integrity to warn user.
        setAiStats({
            integrity: 0,
            visibility: 0,
            summary: "AI_UNREACHABLE: SIGNAL_INTEGRITY_UNKNOWN"
        });
    }
  };

  const submit = async (formData: any = {}) => {
    setIsLoading(true);
    setError(null);
    
    const token = SovereignStorage.getItem('RECLAIM_TOKEN');
    const user = await ReclaimAPI.Auth.verifySession(token || '');
    if (!user) return setLocation('/');

    const clientSubmissionId = CryptoJS.SHA256(`${user.id}-${Date.now()}-${description}`).toString();

    try {
      const payload: any = {
        type,
        clientSubmissionId,
        category,
        subcategory,
        title: formData.markerPublic || description.slice(0, 20),
        description,
        location: locationText,
        sector,
        images: images.map(img => img.uri),
        brand,
        model,
        keyCount: keyCount ? parseInt(keyCount) : undefined,
        walletContents,
        guaranteeId,
        aiEvidence: aiStats, 
        markerPublic: { value: formData.markerPublic, visibility: 'PUBLIC' },
        markerPrivate: { value: formData.markerPrivate, visibility: 'PRIVATE' },
        ...formData
      };

      if (type === 'LOST') {
        payload.timeRange = timeRange;
      } else {
        payload.foundTimestamp = foundTimestamp;
        payload.custody = custody;
        payload.availability = availability;
      }

      const res: any = await ReclaimAPI.Incident.report(payload);

      if (res.error) {
        setErrorCode(res.error);
        setError(res.message || "SYSTEM_ERROR");
      } else {
        setLocation('/dashboard');
      }
    } catch (e: any) {
      setErrorCode(MESH_ERROR_CODE.SYSTEM_OFFLINE);
      setError("SYSTEM_OFFLINE: Mesh gateway unreachable.");
    } finally {
      setIsLoading(false);
    }
  };

  return {
    state: { 
      step, type, sector, timeRange, foundTimestamp, description, 
      locationText, category, subcategory, custody, availability, images, 
      brand, model, keyCount, walletContents, guaranteeId, aiStats,
      isLoading, error, errorCode 
    },
    actions: { 
      setStep, setType, setSector, setTimeRange, setFoundTimestamp, 
      setDescription, setLocationText, setCategory, setSubcategory, 
      setBrand, setModel, setKeyCount, setWalletContents,
      setCustody, setAvailability, setImages, setGuaranteeId, analyzeSignal, submit 
    }
  };
};
