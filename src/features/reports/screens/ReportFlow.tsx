import React, { useState, useEffect, useRef } from 'react'
import { YStack, XStack, Text, View, ScrollView } from 'tamagui'
import { X, ChevronLeft, MapPin, Clock } from 'lucide-react'
import { useLocation } from 'wouter'
import { StepIndicator } from '../../dashboard/components/DashboardShared'
import { ReportAction, ReportBackAction } from '../components/ReportAction'
import { TypeSelector } from '../components/TypeSelector'
import { ForensicGate } from '../components/ForensicGate'
import { AssetVault } from '../components/AssetVault'
import { CategorySchema } from '../components/CategorySchema'
import { useReporter } from '../hooks/useReporter'
import { IAMValidator } from '../../../logic/iam/validator'
import { ForensicSelect, DateTimePicker } from '../../../infra/shims/react-native'
import { AnimatePresence, MotiView } from 'moti'

// [MODULAR IMPORTS]
import { OrbitalUplink } from '../components/OrbitalUplink'
import { TemporalDecay } from '../components/TemporalDecay'
import { TrustAnchorStage } from '../components/TrustAnchorStage'
import { ManifestoStage } from '../components/ManifestoStage'

/**
 * REPORT_FLOW V25.0 (REACTIVE_UPLINK)
 * Upgrade:
 * 1. Broadcast Animation now waits for REAL network response.
 * 2. Pauses at 80% until data is committed.
 */

export const ReportFlow = () => {
  const [_, setLocation] = useLocation();
  const { state, actions } = useReporter();
  const [formData, setFormData] = useState<any>({ markerPrivate: '', markerPublic: '' });
  const scrollViewRef = useRef<any>(null);
  
  const [trustStep, setTrustStep] = useState<'IDLE' | 'SEARCHING' | 'VALIDATING' | 'VERIFIED' | 'ERROR'>('IDLE');
  const [isBroadcasting, setIsBroadcasting] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);

  useEffect(() => {
    scrollViewRef.current?.scrollTo({ y: 0, animated: true });
    if (state.step === 5) actions.analyzeSignal();
  }, [state.step]);

  const updateForm = (key: string, val: any) => setFormData((p: any) => ({ ...p, [key]: val }));

  const handleVerifyGuarantor = async () => {
    if (!state.guaranteeId || !state.guaranteeId.includes('@')) return;
    setTrustStep('SEARCHING');
    await new Promise(r => setTimeout(r, 800));
    setTrustStep('VALIDATING');
    await new Promise(r => setTimeout(r, 800));
    setTrustStep('VERIFIED');
  };

  const canProceed = () => {
    if (state.step === 0) return !!state.type && !!state.sector;
    if (state.step === 1) return state.description?.length > 10;
    if (state.step === 2) return IAMValidator.validateForensicEntropy(formData.markerPrivate) && formData.markerPublic?.length > 3;
    if (state.step === 3) return state.images.length >= (state.type === 'FOUND' ? 2 : 1);
    if (state.step === 4) return trustStep === 'VERIFIED';
    return true;
  };

  // [FIX] REACTIVE BROADCAST LOGIC
  const handleBroadcast = async () => {
    setIsBroadcasting(true);
    
    // 1. Kinetic Ramp-Up (Visual Feedback)
    for (let i = 0; i <= 80; i += 5) { 
        setUploadProgress(i); 
        await new Promise(r => setTimeout(r, 30));
    }

    // 2. The Real Network Wait (Pauses here until server responds)
    await actions.submit(formData);

    // 3. Completion Snap (Only runs if submit succeeds/returns)
    setUploadProgress(100);
  };

  const getButtonState = () => {
    if (state.step === 5) {
       if (state.aiStats && state.aiStats.integrity < 50) return { label: 'FORCE_UNSTABLE_BROADCAST', color: '#FF3C3C' };
       return { label: 'INITIALIZE_BROADCAST', color: '#00F0FF' };
    }
    return { label: 'PROCEED_PROTOCOL', color: '#00F0FF' };
  };
  const btnState = getButtonState();

  const renderStepContent = () => {
    switch (state.step) {
      case 0: return (
        <YStack space="$8">
          <TypeSelector selected={state.type} onSelect={actions.setType} />
          <YStack space="$4">
            <XStack space="$2" alignItems="center" opacity={0.6}><MapPin size={16} /><Text letterSpacing={1} fontWeight="bold">SPATIAL_LOCK</Text></XStack>
            <ForensicSelect label="CAMPUS_SECTOR" value={state.sector} onValueChange={actions.setSector} options={[{ label: 'ENGINEERING_BLOCK', value: 'ENGINEERING_BLOCK' }, { label: 'LIBRARY_SQUARE', value: 'LIBRARY' }]} />
          </YStack>
          <YStack space="$4">
            <XStack space="$2" alignItems="center" opacity={0.6}><Clock size={16} /><Text letterSpacing={1} fontWeight="bold">TEMPORAL_LOCK</Text></XStack>
            <DateTimePicker mode="time" value={new Date(state.type === 'FOUND' ? state.foundTimestamp : state.timeRange.fromTimestamp)} onChange={(_: any, date: Date) => state.type === 'FOUND' ? actions.setFoundTimestamp(date.getTime()) : actions.setTimeRange({ ...state.timeRange, fromTimestamp: date.getTime() })} />
            {state.type === 'LOST' && <TemporalDecay timestamp={state.timeRange.fromTimestamp} />}
          </YStack>
        </YStack>
      );
      case 1: return <CategorySchema type={state.type} state={state} actions={actions} />;
      case 2: return <ForensicGate data={formData} onChange={updateForm} />;
      case 3: return <AssetVault type={state.type} images={state.images} onAdd={(img: any) => actions.setImages([...state.images, img])} />;
      case 4: return (
        <TrustAnchorStage 
           guaranteeId={state.guaranteeId} 
           onGuaranteeIdChange={actions.setGuaranteeId}
           trustStep={trustStep}
           onVerify={handleVerifyGuarantor}
        />
      );
      case 5: return <ManifestoStage state={state} />;
      default: return null;
    }
  };

  const stepLabels = ["INITIALIZATION", "SCHEMA_DATA", "FORENSIC_ANCHOR", "ASSET_VAULT", "TRUST_ANCHOR", "CONFIRMATION"];

  return (
    <YStack flex={1} backgroundColor="#050505" padding="$6">
      {isBroadcasting && <OrbitalUplink progress={uploadProgress} />}
      <XStack justifyContent="space-between" alignItems="center">
        <View onPress={() => setLocation('/dashboard')} padding="$2" cursor="pointer"><X color="white" opacity={0.4} /></View>
        <StepIndicator current={state.step + 1} total={6} label={stepLabels[state.step]} />
      </XStack>
      <ScrollView ref={scrollViewRef} flex={1} marginTop="$8" showsVerticalScrollIndicator={false}>
        <YStack space="$8" maxWidth={600} alignSelf="center" width="100%" paddingBottom="$12">
          <AnimatePresence exitBeforeEnter>
            <MotiView key={state.step} from={{ opacity: 0, translateX: 20 }} animate={{ opacity: 1, translateX: 0 }} exit={{ opacity: 0, translateX: -20 }} transition={{ type: 'timing', duration: 300 }}>
              {renderStepContent()}
            </MotiView>
          </AnimatePresence>
          <XStack space="$4" width="100%" marginTop="$6">
            {state.step > 0 && <ReportBackAction flex={1} onPress={() => actions.setStep(state.step - 1)}><XStack space="$2" alignItems="center"><ChevronLeft size={16} /><Text>BACK</Text></XStack></ReportBackAction>}
            
            <ReportAction 
              flex={2} 
              disabled={!canProceed() || isBroadcasting} 
              onPress={() => state.step < 5 ? actions.setStep(state.step + 1) : handleBroadcast()}
              backgroundColor={btnState.color}
              hoverStyle={{ backgroundColor: btnState.color, opacity: 0.8 }}
            >
              {btnState.label}
            </ReportAction>
          </XStack>
        </YStack>
      </ScrollView>
    </YStack>
  )
}
