import { YStack, Text, XStack, H2, H4, Separator, AnimatePresence } from 'tamagui'
import { CyberButton } from '../../../components/atoms/CyberButton'
import { ShieldCheck, Cpu, Zap } from 'lucide-react'
import { useState } from 'react'

export const Onboarding = ({ onComplete }: { onComplete: () => void }) => {
  const [step, setStep] = useState(0)

  const slides = [
    {
      id: 'id-mesh',
      icon: <ShieldCheck size={64} color="#00F0FF" />,
      title: "SECURE_IDENTITY",
      desc: "Your GCTU credentials are your sovereign key to the recovery mesh."
    },
    {
      id: 'ai-triage',
      icon: <Cpu size={64} color="#00F0FF" />,
      title: "AI_TRIAGE",
      desc: "Gemini V3 analyzes reports in real-time to match lost property with accuracy."
    },
    {
      id: 'fast-rec',
      icon: <Zap size={64} color="#00F0FF" />,
      title: "FAST_RECOVERY",
      desc: "Instant notifications when a match is detected within the campus perimeter."
    }
  ]

  return (
    <YStack flex={1} backgroundColor="$background" padding="$6" justifyContent="center">
      
      {/* THE MUTATING BODY */}
      <XStack 
        space="$4" 
        justifyContent="center" 
        alignItems="stretch"
        flexWrap="nowrap"
        width="100%"
        maxWidth={1200}
        alignSelf="center"
      >
        <AnimatePresence>
          {slides.map((s, i) => {
            // LOGIC: On Mobile, only show the current 'step'. On Desktop, show ALL.
            const isVisible = i === step;

            return (
              <YStack 
                key={s.id}
                // ADAPTIVE VISIBILITY: Mutation logic
                display={isVisible ? 'flex' : 'none'} 
                $gtSm={{ display: 'flex' }} 
                
                // DIMENSIONS
                flex={1}
                minWidth={280}
                maxWidth={350}
                
                // STYLING
                padding="$8"
                backgroundColor="$backgroundStrong"
                borderWidth={1}
                borderColor={isVisible ? "$primary" : "$borderColor"}
                alignItems="center"
                
                // SMOOTH TRANSITION HINT
                animation="bouncy"
                enterStyle={{ opacity: 0, y: 10, scale: 0.95 }}
                exitStyle={{ opacity: 0, scale: 0.95 }}
              >
                <YStack animation="lazy" enterStyle={{ scale: 0 }}>
                  {s.icon}
                </YStack>
                
                <H4 letterSpacing={2} marginTop="$6" textAlign="center">{s.title}</H4>
                <Separator width={40} marginVertical="$4" borderColor="$primary" />
                <Text color="$borderColor" textAlign="center" fontSize="$4" opacity={0.8}>
                  {s.desc}
                </Text>

                {/* Mobile-Only Progress Bar (Inside the Card for better alignment) */}
                <XStack 
                  marginTop="$6" 
                  space="$2" 
                  $gtSm={{ display: 'none' }}
                >
                  {slides.map((_, idx) => (
                    <YStack 
                      key={idx} 
                      width={step === idx ? 20 : 6} 
                      height={4} 
                      backgroundColor={step === idx ? "$primary" : "$borderColor"} 
                    />
                  ))}
                </XStack>
              </YStack>
            )
          })}
        </AnimatePresence>
      </XStack>

      {/* ADAPTIVE ACTION ZONE */}
      <YStack marginTop="$10" maxWidth={400} width="100%" alignSelf="center">
        <CyberButton onPress={() => {
          if (step < slides.length - 1) setStep(step + 1)
          else onComplete()
        }}>
          {/* On Desktop, we don't need 'Next', we just 'Initialize' */}
          <Text $gtSm={{ display: 'none' }}>
            {step < slides.length - 1 ? 'NEXT_PROTOCOL' : 'INITIALIZE_INTERFACE'}
          </Text>
          <Text display="none" $gtSm={{ display: 'flex' }}>
            INITIALIZE_SYSTEM_INTERFACE
          </Text>
        </CyberButton>
      </YStack>

    </YStack>
  )
}
