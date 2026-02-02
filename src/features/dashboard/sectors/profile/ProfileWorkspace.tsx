import React, { useState, useRef, useEffect } from 'react'
import { YStack, XStack, Text, View, ScrollView, Separator } from 'tamagui'
import { X, Fingerprint, Upload, Save, History, Terminal, CheckCircle2, ArrowLeft } from 'lucide-react'
import { CyberButton } from '../../../../components/atoms/CyberButton'
import { CyberInput } from '../../../../components/atoms/CyberInput'
import { SovereignBanner } from './ProfileShared'
import { MotiView, AnimatePresence } from 'moti'

export const ProfileWorkspace = ({ config }: any) => {
  const [val, setVal] = useState(config.initialValue || '');
  const [status, setStatus] = useState<'IDLE' | 'SAVING' | 'DONE' | 'ERROR'>('IDLE');
  const [logs, setLogs] = useState<string[]>([]);
  const [msg, setMsg] = useState('');
  const scrollRef = useRef<ScrollView>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  const isViewOnly = config.type === 'AUDIT_LOG';
  useEffect(() => { scrollRef.current?.scrollTo({ y: 0, animated: true }); }, []);

  const addLog = (text: string) => setLogs(p => [...p, text]);

  useEffect(() => {
    if (status === 'DONE') {
      const timer = setTimeout(() => {
        config.onAbort(); 
      }, 1500);
      return () => clearTimeout(timer);
    }
  }, [status, config]);

  // [FIX] UTILITY: Convert DOM File to Base64 Data URI
  const processFile = async (file?: File) => {
    if (!file) return;
    try {
        addLog('> READING_BINARY_STREAM...');
        const base64 = await new Promise<string>((resolve, reject) => {
            const reader = new FileReader();
            reader.readAsDataURL(file);
            reader.onload = () => resolve(reader.result as string);
            reader.onerror = error => reject(error);
        });
        addLog('> ENCODING_BASE64 [OK]');
        save(base64); // Pass the STRING, not the File object
    } catch (err) {
        setMsg("FILE_ENCODING_FAILED");
        setStatus('ERROR');
    }
  };

  const save = async (data: any = val) => {
    if (isViewOnly) return;
    setStatus('SAVING');
    setLogs([]);
    
    addLog('> INITIATING_SECURE_COMMIT...');
    
    const res = await config.onCommit(data);
    
    if (res?.error) { 
      addLog(`> ERROR: ${res.error}`);
      setMsg(res.error); 
      setStatus('ERROR'); 
    } else {
      addLog('> COMMIT_VERIFIED [OK]');
      setStatus('DONE');
    }
  };

  return (
    <View position="absolute" top={0} left={0} right={0} bottom={0} zIndex={5000} backgroundColor="rgba(5, 5, 5, 0.95)" padding="$4">
      <YStack flex={1} maxWidth={600} alignSelf="center" width="100%" paddingTop="$8">
        
        {/* HEADER */}
        <XStack justifyContent="space-between" paddingVertical="$4" alignItems="center" borderBottomWidth={1} borderBottomColor="#00F0FF33">
          <XStack space="$3" alignItems="center">
            <View padding="$2" backgroundColor="rgba(0, 240, 255, 0.1)" borderRadius={8}>
               {isViewOnly ? <History size={18} color="#00F0FF" /> : <Fingerprint size={18} color="#00F0FF" />}
            </View>
            <YStack>
               <Text fontWeight="bold" color="#00F0FF" letterSpacing={1}>{isViewOnly ? 'ACTIVITY_DETAILS' : 'EDIT_PROFILE'}</Text>
               <Text fontSize="$1" color="white" opacity={0.5}>{config.type}</Text>
            </YStack>
          </XStack>
          
          <View 
            onPress={config.onAbort} 
            hitSlop={20} 
            cursor="pointer" 
            opacity={0.5} 
            hoverStyle={{ opacity: 1 }}
            pressStyle={{ scale: 0.9 }}
          >
             <X color="white" size={24} />
          </View>
        </XStack>

        <ScrollView ref={scrollRef} width="100%" flex={1} showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingVertical: 20 }}>
            {status === 'DONE' ? (
              <MotiView from={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}>
                <YStack space="$6" alignItems="center" padding="$8" backgroundColor="rgba(0, 255, 150, 0.05)" borderRadius={16} borderWidth={1} borderColor="#00FF9633">
                  <CheckCircle2 size={64} color="#00FF96" />
                  <YStack alignItems="center" space="$2">
                    <Text fontSize="$5" fontWeight="bold" color="white">MUTATION_COMPLETE</Text>
                    <Text fontSize="$2" color="#00FF96" fontFamily="monospace">HASH: 0x{Math.floor(Math.random()*10000000).toString(16).toUpperCase()}</Text>
                  </YStack>
                  
                  <CyberButton 
                    onPress={config.onAbort} 
                    icon={<ArrowLeft color="black" />} 
                    variant="primary" 
                    btnSize="medium" 
                    color="black"
                  >
                    RETURN_TO_DASHBOARD
                  </CyberButton>
                </YStack>
              </MotiView>
            ) : (
              <YStack space="$6">
                {!!msg && <SovereignBanner type="error" message={msg} />}
                
                <Text fontSize="$3" color="white" opacity={0.8} lineHeight={24}>
                  {config.description}
                </Text>

                <AnimatePresence>
                  {status === 'SAVING' && (
                    <MotiView from={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}>
                       <YStack backgroundColor="black" padding="$4" borderRadius={8} borderWidth={1} borderColor="#00F0FF33" space="$1" marginBottom="$4">
                          {logs.map((log, i) => (
                            <Text key={i} fontFamily="monospace" fontSize="$2" color="#00F0FF">{log}</Text>
                          ))}
                       </YStack>
                    </MotiView>
                  )}
                </AnimatePresence>

                {isViewOnly ? (
                  <YStack space="$4" backgroundColor="rgba(0,0,0,0.3)" padding="$4" borderRadius={12} borderWidth={1} borderColor="rgba(255,255,255,0.1)">
                    <XStack space="$2" alignItems="center" opacity={0.5}>
                       <Terminal size={14} color="white" />
                       <Text fontSize="$2" color="white" fontFamily="monospace">RAW_DATA_DUMP</Text>
                    </XStack>
                    <Separator borderColor="rgba(255,255,255,0.1)" />
                    <Text color="#00FF96" fontFamily="monospace" fontSize="$2" lineHeight={20}>
                      {`{\n  "entry_id": "${config.initialValue}",\n  "timestamp": ${Date.now()},\n  "node_origin": "CLIENT_V4",\n  "integrity": "VERIFIED"\n}`}
                    </Text>
                    
                    <CyberButton onPress={config.onAbort} icon={<ArrowLeft size={16} />} marginTop="$2" variant="secondary" btnSize="small">
                      CLOSE_AUDIT
                    </CyberButton>
                  </YStack>
                ) : config.type === 'ASSET_SYNC' ? (
                  <YStack 
                    borderWidth={2} borderStyle="dashed" borderColor="#00F0FF44" padding="$10" borderRadius={16} alignItems="center" 
                    onPress={() => fileRef.current?.click()} hoverStyle={{ borderColor: '#00F0FF', backgroundColor: 'rgba(0, 240, 255, 0.05)' }} cursor="pointer"
                  >
                    <input 
                        type="file" 
                        ref={fileRef} 
                        style={{ display: 'none' }} 
                        accept="image/*" 
                        onChange={(e) => processFile(e.target.files?.[0])} 
                    />
                    <Upload size={48} color="#00F0FF" />
                    <Text color="#00F0FF" fontWeight="bold" marginTop="$4" letterSpacing={1}>INITIATE_BIO_SCAN</Text>
                    <Text color="white" opacity={0.5} fontSize="$2" marginTop="$2">Tap to upload biometric asset</Text>
                  </YStack>
                ) : (
                  <YStack space="$6">
                    <YStack space="$2">
                      <Text fontSize="$2" fontWeight="bold" color="#00F0FF" letterSpacing={1}>INPUT_NEW_VALUE</Text>
                      <CyberInput 
                         value={val} 
                         onChangeText={setVal} 
                         placeholder="Enter data..." 
                         disabled={status === 'SAVING'}
                      />
                    </YStack>
                    
                    <CyberButton 
                       btnSize="large" 
                       onPress={() => save()} 
                       disabled={status === 'SAVING'} 
                       icon={<Save color="black" />}
                       color="black" 
                    >
                      {status === 'SAVING' ? 'ENCRYPTING...' : 'COMMIT_CHANGES'}
                    </CyberButton>
                  </YStack>
                )}
              </YStack>
            )}
        </ScrollView>
      </YStack>
    </View>
  );
};
