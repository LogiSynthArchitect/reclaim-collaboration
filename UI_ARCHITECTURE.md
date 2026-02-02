# RECLAIM UI: ARCHITECTURAL PHILOSOPHY & PROTOCOLS

## 1. The Isolation Mandate (Decoupling)
The UI is strictly a "consumer" of the Reclaim Core. It does not own data, manage persistence, or understand business rules. 

* **The Black Box Rule**: UI components are forbidden from importing any file from `src/logic` or `src/infra`. 
* **Single Point of Truth**: All interactions must flow through `src/api/gateway.ts` (The ReclaimAPI).
* **Ecosystem Preservation**: UI development must never require modifications to the logic core or infrastructure layer.

## 2. Platform Selection: Tamagui + Capacitor
We utilize **Tamagui** over Mantine or standard web libraries for specific architectural reasons:
* **Touch-First Optimization**: Designed specifically for the gesture-heavy environment of mobile devices.
* **Zero-Runtime Styling**: Tamagui's compiler optimizes CSS at build-time, ensuring the UI remains fluid (60fps) even on mid-range hardware.
* **Universal Readiness**: Styles are written once but are compatible with both Web (Capacitor) and potential future migrations to React Native.

## 3. Testability: Gateway Mocking
The UI must be as testable as the backend. We achieve this by mocking the `ReclaimAPI`:
* **Deterministic Testing**: Unit tests for screens use `vi.spyOn(ReclaimAPI...)` to simulate success and failure states without needing a running database or cloud connection.
* **State Verification**: Tests focus on whether the UI correctly displays errors (e.g., "ACCOUNT_RESTRICTED") returned by the core.

## 4. Performance & Diagnostic Transparency
Every UI component must report its own health:
* **Interaction Tracking**: Critical user actions (Login, Report, Search) are wrapped in `performance.now()` timers.
* **Diagnostic Logging**: UI performance data is logged to the console with the `[UI DIAGNOSTIC]` prefix to ensure the gateway responds within the <200ms logic threshold.

## 5. The Operational Protocols
To maintain surgical precision, every UI feature follows these steps:
1.  **Sketch-First**: An ASCII structure must be approved before code is written.
2.  **Atomic Delivery**: UI components are delivered as complete, fully-rewritten files via Git Bash heredocs.
3.  **Domain Challenge**: The UI state-flow is challenged to identify potential flaws before implementation begins.

## 6. Visual Consistency
The UI reflects the "Cyber-Sovereign" tone of the backend:
* **Clean Interfaces**: Minimalist, high-contrast designs.
* **Informative Error States**: Mapping technical core errors (e.g., `DESCRIPTION_TOO_VAGUE`) to helpful student suggestions.
EOFcat <<EOF > UI_ARCHITECTURE.md
# RECLAIM UI: ARCHITECTURAL PHILOSOPHY & PROTOCOLS

## 1. The Isolation Mandate (Decoupling)
The UI is strictly a "consumer" of the Reclaim Core. It does not own data, manage persistence, or understand business rules. 

* **The Black Box Rule**: UI components are forbidden from importing any file from `src/logic` or `src/infra`. 
* **Single Point of Truth**: All interactions must flow through `src/api/gateway.ts` (The ReclaimAPI).
* **Ecosystem Preservation**: UI development must never require modifications to the logic core or infrastructure layer.

## 2. Platform Selection: Tamagui + Capacitor
We utilize **Tamagui** over Mantine or standard web libraries for specific architectural reasons:
* **Touch-First Optimization**: Designed specifically for the gesture-heavy environment of mobile devices.
* **Zero-Runtime Styling**: Tamagui's compiler optimizes CSS at build-time, ensuring the UI remains fluid (60fps) even on mid-range hardware.
* **Universal Readiness**: Styles are written once but are compatible with both Web (Capacitor) and potential future migrations to React Native.

## 3. Testability: Gateway Mocking
The UI must be as testable as the backend. We achieve this by mocking the `ReclaimAPI`:
* **Deterministic Testing**: Unit tests for screens use `vi.spyOn(ReclaimAPI...)` to simulate success and failure states without needing a running database or cloud connection.
* **State Verification**: Tests focus on whether the UI correctly displays errors (e.g., "ACCOUNT_RESTRICTED") returned by the core.

## 4. Performance & Diagnostic Transparency
Every UI component must report its own health:
* **Interaction Tracking**: Critical user actions (Login, Report, Search) are wrapped in `performance.now()` timers.
* **Diagnostic Logging**: UI performance data is logged to the console with the `[UI DIAGNOSTIC]` prefix to ensure the gateway responds within the <200ms logic threshold.

## 5. The Operational Protocols
To maintain surgical precision, every UI feature follows these steps:
1.  **Sketch-First**: An ASCII structure must be approved before code is written.
2.  **Atomic Delivery**: UI components are delivered as complete, fully-rewritten files via Git Bash heredocs.
3.  **Domain Challenge**: The UI state-flow is challenged to identify potential flaws before implementation begins.

## 6. Visual Consistency
The UI reflects the "Cyber-Sovereign" tone of the backend:
* **Clean Interfaces**: Minimalist, high-contrast designs.
* **Informative Error States**: Mapping technical core errors (e.g., `DESCRIPTION_TOO_VAGUE`) to helpful student suggestions.
