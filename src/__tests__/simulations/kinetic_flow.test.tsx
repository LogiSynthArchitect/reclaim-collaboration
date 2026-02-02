import React from 'react'
import { render, fireEvent, waitFor, act } from '@testing-library/react-native'
import { AppShell } from '../../providers/AppShell'
import { SignalInitiator } from '../../features/dashboard/sectors/hub/SignalInitiator'
import { ReportFlow } from '../../features/reports/screens/ReportFlow'
import { ReclaimAPI } from '../../api/gateway'
import * as Haptics from 'expo-haptics'

// --- [ SOVEREIGN MOCKING PROTOCOL ] ---

// 1. Mock the Physics Engine (Haptics & Animations)
jest.mock('expo-haptics', () => ({
  ImpactFeedbackStyle: { Heavy: 'Heavy' },
  impactAsync: jest.fn(),
}));
jest.mock('moti', () => ({
  MotiView: ({ children }: any) => children, // Bypass animation for test speed
}));

// 2. Mock the Backend Gateway
jest.mock('../../api/gateway', () => ({
  ReclaimAPI: {
    Incident: {
      checkEligibility: jest.fn().mockResolvedValue({ eligible: true }), // Always allow
      report: jest.fn().mockResolvedValue({ success: true, id: 'INC_123' }), // Always succeed
    }
  }
}));

// 3. Mock Navigation (Partial)
const mockSetLocation = jest.fn();
jest.mock('wouter', () => ({
  useLocation: () => ['/dashboard', mockSetLocation],
}));

// --- [ THE KINETIC SIMULATION ] ---

describe('KINETIC FLOW SIMULATION (Lost vs Found)', () => {
  const mockUser = { id: 'USER_001', role: 'STUDENT' };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('VECTOR_A: The "FOUND" Path (Physical Divergence Check)', async () => {
    console.log('[SIMULATION] INITIALIZING VECTOR A: FOUND_ITEM');

    // STEP 1: RENDER THE KINETIC TRIGGER
    const { getByText, getByPlaceholderText } = render(
      <AppShell>
        <SignalInitiator user={mockUser} />
        {/* We manually render ReportFlow to simulate the navigation transition */}
        <ReportFlow /> 
      </AppShell>
    );

    // Wait for Eligibility Check (The "Pulse" to start)
    await waitFor(() => expect(getByText('INITIATE_SIGNAL')).toBeTruthy());

    // STEP 2: ACTIVATE TRIGGER
    console.log('[ACTION] PRESSING KINETIC TRIGGER...');
    fireEvent.press(getByText('INITIATE_SIGNAL'));

    // VERIFY: Haptic Feedback Fired?
    expect(Haptics.impactAsync).toHaveBeenCalledWith('Heavy');
    console.log('[PHYSICS] HAPTIC IMPACT CONFIRMED');

    // STEP 3: SELECT "FOUND" (Reputation +10)
    console.log('[ACTION] SELECTING "I FOUND SOMETHING"...');
    const foundBtn = getByText('I FOUND SOMETHING');
    fireEvent.press(foundBtn);

    // STEP 4: VERIFY DIVERGENCE (Custody Check)
    // The "FOUND" path must show "CUSTODY_STATE"
    // We advance the stepper... (Simulating presses on "PROCEED")
    const nextBtn = getByText('PROCEED_PROTOCOL');
    fireEvent.press(nextBtn); // To Step 1 (Schema)

    // CHECK: Does "CUSTODY_STATE" exist? (Unique to FOUND)
    await waitFor(() => expect(getByText('CUSTODY_STATE')).toBeTruthy());
    console.log('[DIVERGENCE] FOUND PATH CONFIRMED (Custody Selector Visible)');

    // STEP 5: FILL & SUBMIT
    fireEvent.changeText(getByPlaceholderText('Provide context for matching...'), 'Found a Blue iPhone 13');
    fireEvent.press(nextBtn); // To Step 2
    fireEvent.press(nextBtn); // To Step 3
    fireEvent.press(nextBtn); // To Step 4
    
    const submitBtn = getByText('INITIALIZE_BROADCAST');
    fireEvent.press(submitBtn);

    // VERIFY: Payload "Goes Up" correctly
    await waitFor(() => {
      expect(ReclaimAPI.Incident.report).toHaveBeenCalledWith(
        expect.objectContaining({
          type: 'FOUND',
          custody: expect.anything(), // Found items MUST have custody
          description: 'Found a Blue iPhone 13'
        })
      );
    });
    console.log('[UPLOAD] FOUND PAYLOAD SENT SUCCESSFULLY');
  });

  test('VECTOR_B: The "LOST" Path (Temporal Divergence Check)', async () => {
    console.log('[SIMULATION] INITIALIZING VECTOR B: LOST_ITEM');

    // Re-render for fresh state
    const { getByText } = render(
      <AppShell>
        <ReportFlow /> 
      </AppShell>
    );

    // STEP 1: SELECT "LOST"
    console.log('[ACTION] SELECTING "I LOST SOMETHING"...');
    fireEvent.press(getByText('I LOST SOMETHING'));

    // STEP 2: VERIFY DIVERGENCE (Temporal Lock)
    // The "LOST" path must show "LAST_SEEN" immediately
    expect(getByText('LAST_SEEN')).toBeTruthy();
    console.log('[DIVERGENCE] LOST PATH CONFIRMED (Temporal Lock Visible)');

    // STEP 3: ATTEMPT SUBMIT
    // ... traverse steps ...
    const nextBtn = getByText('PROCEED_PROTOCOL');
    fireEvent.press(nextBtn); // To Step 1
    fireEvent.press(nextBtn); // To Step 2
    fireEvent.press(nextBtn); // To Step 3
    fireEvent.press(nextBtn); // To Step 4

    const submitBtn = getByText('INITIALIZE_BROADCAST');
    fireEvent.press(submitBtn);

    // VERIFY: Payload "Goes Up" correctly
    await waitFor(() => {
      expect(ReclaimAPI.Incident.report).toHaveBeenCalledWith(
        expect.objectContaining({
          type: 'LOST',
          timeRange: expect.anything(), // Lost items MUST have timeRange
        })
      );
    });
    console.log('[UPLOAD] LOST PAYLOAD SENT SUCCESSFULLY');
  });
});
